#import <Foundation/Foundation.h>
#import <Vision/Vision.h>
#import <CoreImage/CoreImage.h>
int main(int c,const char**a){@autoreleasepool{NSError*e=nil;
CIImage*s=[CIImage imageWithContentsOfURL:[NSURL fileURLWithPath:@(a[1])] options:@{kCIImageApplyOrientationProperty:@YES}];
VNImageRequestHandler*h=[[VNImageRequestHandler alloc]initWithCIImage:s options:@{}];
VNGenerateForegroundInstanceMaskRequest*r=[VNGenerateForegroundInstanceMaskRequest new];[h performRequests:@[r] error:&e];
VNInstanceMaskObservation*o=r.results.firstObject;if(!o){printf("none %s %s\n",a[1],e.description.UTF8String);return 1;}
CVPixelBufferRef b=[o generateMaskedImageOfInstances:o.allInstances fromRequestHandler:h croppedToInstancesExtent:NO error:&e];
CIImage*i=[CIImage imageWithCVPixelBuffer:b];CGColorSpaceRef cs=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
[[CIContext context]writePNGRepresentationOfImage:i toURL:[NSURL fileURLWithPath:@(a[2])] format:kCIFormatRGBA8 colorSpace:cs options:@{} error:&e];
printf("%s %.0fx%.0f n=%lu\n",a[2],i.extent.size.width,i.extent.size.height,(unsigned long)o.allInstances.count);}}
