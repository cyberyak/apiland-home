import os,glob,json
import numpy as np
from PIL import Image,ImageOps
D=os.path.expanduser('~/Downloads/apiland/');M=os.path.expanduser('~/Projects/matmol-site/');H=os.path.expanduser('~/Projects/apiland-home/')
L=dict(l.split(' ',1) for l in open('ph/list2.txt').read().split('\n'))
dan=lambda n:glob.glob(D+f'*_{n}.jpg')[0]
O=H+'handoff/covers/';os.makedirs(O,exist_ok=True);[os.remove(f) for f in glob.glob(O+'*.jpg')]
# no, slug, source, focus x,y, zoom(1=max crop), tint
J=[
(6,'pamyat-perga',L['39'],.5,.35,1,None),
(9,'lifting-kozhi',L['101'],.5,.5,1,'#f2dcd5'),
(14,'propolis-gorlo',L['103'],.5,.45,1,None),
(19,'ognevka-kashel',M+'source-old/img/works/works_31@2x.jpg',('box',0,60,900,735),0,1,None),
(20,'perga-gastrit',M+'source-old/img/works/works_2@2x.jpg',.5,.5,1,None),
(21,'perga-serdtse',M+'source-old/img/works/works_1@2x.jpg',.5,.5,1,None),
(26,'sostav-molochka',dan(50),.35,.5,1,None),
(32,'kak-sohranit',H+'img/soft-jelly.webp','cut',0,0,'#dde6ea'),
(35,'novosti',dan(122),.5,.5,1,None),
(36,'gomogenat',dan(118),.6,.5,1,None),
(38,'bee-honey','blog/c37.jpg','padtop',.5,1,'#ffd888'),
(41,'lekarstvo-ot-prirody',dan(53),.5,.5,1,None),
(44,'istoriya','blog/c62.jpeg',.5,.5,1,None),
(45,'korolevskoe-zhele','blog/c55.jpeg',.5,.5,1,None),
(56,'molochko-s-myodom',L['5'],.5,.72,1,None),
(63,'psoriaz',dan(54),.5,.5,1,None),
(48,'propolis',L['75'],.35,.5,1,'#dde4d2'),
(51,'eliksir',M+'source-apiland/img/phacelia-field.jpg',.5,.5,1,None),
(55,'sinergeticheskiy',L['104'],.5,.5,1,None),
(58,'pokupka',dan(48),('box',760,180,2400,1410),0,1,None),
(65,'metabolizm',L['80'],.5,.5,1,None),
(70,'detyam',L['105'],.5,.5,1,None),
(71,'amg',M+'source-apiland/img/river-forest.jpg',.5,.5,1,None)]
rgb=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)])
for n,s,src,x,y,z,t in J:
    if x=='cut':
        c=Image.open(src).convert('RGBA');bg=Image.new('RGBA',(1200,900),t);w=1060;c=c.resize((w,c.height*w//c.width),3);bg.alpha_composite(c,(70,(900-c.height)//2));im=bg.convert('RGB')
    else:
        im=ImageOps.exif_transpose(Image.open(src));
        if im.mode in('RGBA','LA','P'):
            im=im.convert('RGBA');b=Image.new('RGBA',im.size,'white');b.alpha_composite(im);im=b
        im=im.convert('RGB')
        if isinstance(x,tuple): im=im.crop(x[1:]);x=y=.5
        if x=='padtop':
            x=.5;p=240;b=Image.new('RGB',(im.width,im.height+p));b.paste(im.crop((0,0,im.width,12)).resize((im.width,p)),(0,0));b.paste(im,(0,p));im=b
        w,h=im.size;cw=min(w,h*4/3);ch=cw*3/4;l=(w-cw)*x;tt=(h-ch)*y;im=im.crop((round(l),round(tt),round(l+cw),round(tt+ch)))
        if t:
            a=np.asarray(im).astype(float);lo=a.min(2);sat=a.max(2)-lo
            bgl=np.percentile(lo,85);k=np.clip((lo-bgl*.55)/(bgl*.33),0,1)*np.clip((60-sat)/40,0,1);k=k[...,None]
            im=Image.fromarray(np.clip(a*(1-k)+np.clip(a/bgl,0,1)*rgb(t)*k,0,255).astype('uint8'))
        if im.width>1200: im=im.resize((1200,900),3)
    im.save(O+f'{n:02d}-{s}.jpg',quality=88,optimize=True);print(n,s,im.size)
fs=sorted(glob.glob(O+'*.jpg'));S=Image.new('RGB',(5*340,-(-len(fs)//5)*262),'white')
for i,f in enumerate(fs):
    im=Image.open(f);im.thumbnail((334,256));S.paste(im,((i%5)*340,(i//5)*262))
S.save('cov.jpg',quality=85)
