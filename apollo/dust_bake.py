"""Original repeating clod relief under the exhibit's low sun. Run in apollo/."""
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image

rng = np.random.default_rng(5903)
n = 1536
def noise(radius):
    a = gaussian_filter(rng.normal(size=(n,n)),radius,mode='wrap')
    return a / a.std()

# Heights in texels. Clumps collect in uneven patches of quieter powder.
density = np.clip(.53+.24*noise(41)+.16*noise(13),.08,1)
h = (.14*noise(.7)+.21*noise(2)+.36*noise(6)+.56*noise(15))*density
for count,rsize in [(8900,3),(1400,7),(170,15),(30,27)]:
    v,u=np.mgrid[-2*rsize:2*rsize+1,-2*rsize:2*rsize+1]
    for x,y in rng.integers(0,n,(count,2)):
        if rng.random()>density[y,x]: continue
        a=rng.uniform(0,6.28)
        r=rsize*rng.uniform(.47,1.15)
        s=(u*np.cos(a)+v*np.sin(a))/r
        t=(v*np.cos(a)-u*np.sin(a))/r*rng.uniform(.85,1.8)
        d=np.hypot(s,t)
        d*=1+.12*np.sin(4*s+2*t)*np.cos(5*t)
        if rng.random()<.35:
            bump=.085*np.exp(-((d-1)*5)**2)-.31*np.maximum(0,1-d*d)**1.5
        else:
            bump=rng.uniform(.23,.74)*np.maximum(0,1-d**1.5)**.8
        h[(v+y)%n,(u+x)%n]+=r*bump

# Trace toward negative X, positive Z. TextureLoader flips the image vertically.
clear=np.full_like(h,10)
for i in range(1,74):
    clear=np.minimum(clear,h+.252*i-np.roll(h,(round(i*.116),i),axis=(0,1)))
dx=(np.roll(h,-1,axis=1)-np.roll(h,1,axis=1))*.5
dz=(np.roll(h,1,axis=0)-np.roll(h,-1,axis=0))*.5
light=np.clip(.5+1.48*(dx-.116*dz),.08,1)*np.clip(.7+clear*2,.1,1)
tile=np.stack((light,.5+dx*.75,.5+dz*.75),axis=-1)
Image.fromarray(np.uint8(np.clip(tile*255,0,255))).save('assets/clods.jpg',quality=91,subsampling=0)
