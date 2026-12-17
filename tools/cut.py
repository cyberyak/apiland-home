# How img/soft-*.webp and handoff/img/soft-*.png were cut. Not needed to build the site.
# Needs: numpy scipy pillow opencv-python-headless. Put the originals from the apiland.ru product pages into orig/
# (jelly-0, drone-1, honey-0, pollen-0, perga-0, pergahoney-0, mix-1: product name and place in its gallery),
# and their masks into full/ with mask.m (macOS Vision). Output: new/.
# Cut goods out of their original photos: soft edge, see-through glass, baked contact shadow. Nothing is drawn or generated.
import sys,os,numpy as np,cv2
from PIL import Image
from scipy.ndimage import gaussian_filter as G, distance_transform_edt as D
def load(n,f,box):
    x0,y0,x1,y1=box;a=np.array(Image.open('orig/'+f).convert('RGB'))[y0:y1,x0:x1].astype('float32');m=np.array(Image.open(f'full/{n}.png'))[...,3][y0:y1,x0:x1].astype('float32')/255
    return a,m
def up(a,k): return np.clip(cv2.resize(a,None,fx=k,fy=k,interpolation=cv2.INTER_LANCZOS4),0,255 if a.ndim==3 else 1)
def smooth(x,a,b): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def poly(sh,pts,spline=False,soft=1.2):
    p=np.array(pts,'float64')
    if spline:
        q=[];n=len(p)
        for i in range(n):
            a,b,c,d=p[i-1],p[i],p[(i+1)%n],p[(i+2)%n]
            for t in np.linspace(0,1,24,endpoint=False): q.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
        p=np.array(q)
    z=np.zeros(sh[:2],'uint8');cv2.fillPoly(z,[np.round(p*16).astype('int32')],255,cv2.LINE_AA,4);return G(z.astype('float32')/255,soft)
def sdf(m): b=m>.5;return D(b)-D(~b)                      # + inside, - outside, px
def contour(m,s,inset):                                     # smooth a ragged mask and move its edge inside
    d=G(sdf(m),s);return np.clip((d-inset)/2+.5,0,1)
def c2a(a,B,cut=.03):                                       # how much the pixel differs from the white ground
    return np.clip((((B-a)/B).max(-1)-cut)/(1-cut),0,1)
def unmix(a,al,B): al3=np.maximum(al,.02)[...,None];return np.clip((a-(1-al3)*B)/al3,0,255)
def bleed(a,al,depth):                                      # edge pixels take the colour from inside: no light rim
    d=D(al>.5);core=d>depth;i=D(~core,return_distances=False,return_indices=True);f=a[tuple(i)];f=G(f,(1.2,1.2,0));w=smooth(d,depth*.6,depth*1.3)[...,None];return a*w+f*(1-w)
def finish(n,rgb,al,w,shadow,rx=.40):
    H,W=al.shape
    ys,xs=np.where(al>.06);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    rgb=rgb[y0:y1,x0:x1];al=al[y0:y1,x0:x1];H,W=al.shape
    px=int(W*.035);pt=4;pb=int(W*(.035 if shadow=='stand' else .05))
    al=np.pad(al,((pt,pb),(px,px)));rgb=np.pad(rgb,((pt,pb),(px,px),(0,0)),'edge');hh,ww=al.shape
    if shadow=='stand':
        yy,xx=np.mgrid[0:hh,0:ww].astype('float32');cy=pt+H-W*.020;e=((xx-ww/2)/(W*rx))**2+((yy-cy)/(W*.026))**2
        e2=((xx-ww/2)/(W*(rx-.07)))**2+((yy-cy-W*.004)/(W*.018))**2
        sh=.26*G((e<1).astype('float32'),W*.020)+.30*G((e2<1).astype('float32'),W*.007)
    else:
        k=W*.012;M=np.float32([[1,0,W*.006],[0,1,W*.018]]);s1=cv2.warpAffine(al,M,(ww,hh));sh=.34*G(s1,k)+.16*G(s1,k*.35)
    edge=smooth(np.minimum.reduce([np.arange(hh)[::-1][:,None]*np.ones((1,ww)),np.arange(ww)*np.ones((hh,1)),np.arange(ww)[::-1]*np.ones((hh,1))]),0,W*.02);sh=sh*edge*(1-np.maximum(al,0))
    A=al+sh;ink=np.array([46,34,20],'float32');C=(rgb*al[...,None]+ink*sh[...,None])/np.maximum(A,1e-4)[...,None]
    P=np.dstack([C*A[...,None],A*255]);h=round(w*hh/ww);P=cv2.resize(P.astype('float32'),(w,h),interpolation=cv2.INTER_AREA if w<ww else cv2.INTER_CUBIC)
    A=np.clip(P[...,3:],0,255);C=np.where(A>.5,P[...,:3]/np.maximum(A/255,1e-3),255)
    Image.fromarray(np.dstack([np.clip(C,0,255),A]).round().astype('uint8')).save(f'new/cut-{n}.png');print(n,w,h)
os.makedirs('new',exist_ok=True)
def sat(a): return (a.max(-1)-a.min(-1))/np.maximum(a.max(-1),1)
W=np.array([255,255,255],'float32')
def bag(n,f,box,w):
    a,m=load(n,f,box);a=up(a,2);m=up(m,2);al=contour(m,2.2,2.6);finish(n,bleed(a,al,3.5),al,w,'lie')
def mix():
    a,m=load('mix','mix-1.jpg',(284,1239,1487,2626))
    P=[(70,165),(76,145),(110,121),(200,101),(330,85),(480,76),(640,74),(800,79),(900,87),(1000,100),(1060,111),(1105,126),(1128,142),(1135,158),(1135,250),(1133,360),(1130,520),(1123,700),(1115,850),(1108,960),(1103,1025),(1092,1075),(1060,1142),(1010,1190),(950,1227),(850,1272),(750,1298),(650,1311),(600,1311),(500,1303),(400,1285),(300,1251),(250,1228),(200,1198),(150,1150),(118,1095),(103,1045),(96,980),(90,900),(84,800),(80,600),(77,450),(74,330),(71,230)]
    al=poly(a.shape,P,True,1.1);finish('mix',bleed(a,al,4),al,800,'stand',0.34)
def pollen():
    x0,y0=315,120;a,m=load('pollen','pollen-0.jpeg',(x0,y0,855,575));a=up(a,2);k=2/2.963
    pt=lambda L:[(x*k,y*k) for x,y in L]
    shape=poly(a.shape,pt([(104,180),(140,160),(230,127),(400,106),(600,97),(800,95),(1000,98),(1200,108),(1380,128),(1470,156),(1494,185),(1494,300),(1480,322),(1400,336),(1392,430),(1440,478),(1482,540),(1494,640),(1494,960),(1470,1040),(1400,1100),(1280,1170),(1130,1222),(960,1248),(800,1252),(640,1248),(470,1225),(320,1185),(200,1130),(125,1050),(104,980),(106,640),(122,560),(165,490),(212,440),(205,342),(125,324),(104,300)]),False,2)
    lid=poly(a.shape,pt([(104,180),(140,160),(230,127),(400,106),(600,97),(800,95),(1000,98),(1200,108),(1380,128),(1470,156),(1494,185),(1494,300),(1480,318),(1300,328),(800,333),(300,328),(125,320),(104,300)]),False,1.6)
    lab=poly(a.shape,pt([(681,95),(886,95),(884,400),(874,738),(776,792),(673,738),(678,400)]),False,.9)
    core=np.maximum.reduce([lid,lab,smooth(G(sat(a),1.2),.22,.5)]);al=shape*np.maximum.reduce([core,c2a(a,W,.02),np.full(core.shape,.20,'float32')])
    finish('pollen',unmix(a,np.maximum(al/np.maximum(shape,.02),.02),W),al,720,'stand',0.34)
def perga():
    x0,y0=39,101;a,m=load('perga','perga-0.jpg',(x0,y0,424,587));k0=3;a=up(a,k0);m=up(m,k0);k=k0*385/1600
    pt=lambda L:[(x*k,y*k) for x,y in L]
    shape=contour(m,3,2.0);B=np.array([246,246,246],'float32')
    lab=np.maximum(poly(a.shape,pt([(150,636),(1456,636),(1458,1700),(1180,1762),(440,1762),(146,1695)]),False,1.2),poly(a.shape,pt([(750,135),(908,135),(912,640),(750,640)]),False,1))
    core=np.maximum(lab,smooth(G(sat(a),1.5),.3,.6));al=shape*np.maximum.reduce([core,c2a(a,B,.02)**.7,np.full(core.shape,.28,'float32')])
    finish('perga',unmix(a,np.maximum(al/np.maximum(shape,.02),.02),B),al,700,'stand',0.36)
def pergahoney():
    a,m=load('pergahoney','pergahoney-0.jpg',(359,437,1307,1731))
    lp=[(80,160),(92,140),(150,108),(250,83),(380,71),(500,68),(620,72),(740,88),(830,115),(872,142),(881,170),(880,230),(874,290),(850,318),(760,338),(620,354),(480,360),(340,354),(200,338),(120,318),(88,296),(80,240)]
    lid=poly(a.shape,lp,True,1.3)
    body=poly(a.shape,[(150,330),(150,352),(118,382),(86,415),(72,460),(72,600),(76,800),(76,1000),(88,1070),(115,1125),(170,1165),(260,1197),(370,1218),(480,1226),(600,1218),(710,1197),(790,1165),(840,1118),(862,1060),(866,900),(872,700),(880,500),(876,440),(850,405),(812,370),(806,350),(812,325)],False,2.2)
    shape=np.maximum(lid,body);core=np.maximum(lid,smooth(G(sat(a),2),.25,.5));al=shape*np.maximum.reduce([core,c2a(a,W,.02),np.full(core.shape,.22,'float32')])
    finish('pergahoney',unmix(a,np.maximum(al/np.maximum(shape,.02),.02),W),al,700,'stand',0.36)
def honey():
    a,m=load('honey','honey-0.jpg',(363,398,1287,1916));H,WW=m.shape;yy,xx=np.mgrid[0:H,0:WW]
    d=G(sdf(m),5);reach=np.where(yy<320,26,np.where(yy<540,14,1));reach=G(reach.astype('float32'),8);env=smooth(d,-reach-3,-reach+3)
    S=G(sat(a),2.5);inner=smooth(d,3,12);cloth=smooth(d,2,7)*smooth(-yy.astype('float32'),-560,-480)
    core=np.maximum(inner*smooth(S,.12,.34),cloth*smooth(G(sat(a),1.5),.05,.14))
    B=np.array([254,253,252],'float32');al=env*np.maximum(core,c2a(a,B,.035))
    # glass foot is clear: let the card show
    finish('honey',unmix(a,np.maximum(al/np.maximum(env,.02),.02),B),al,760,'stand',0.38)
J={'jelly':lambda:bag('jelly','jelly-0.jpg',(68,25,958,660),1200),'drone':lambda:bag('drone','drone-1.jpg',(84,16,979,687),1200),'mix':mix,'pollen':pollen,'perga':perga,'pergahoney':pergahoney,'honey':honey}
for k in (sys.argv[1:] or J): J[k]()
