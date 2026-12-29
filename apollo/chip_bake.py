"""Run after chip_profiles.py in apollo. Bake a single untiled 24-unit field."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
rng=np.random.default_rng(5952)
n=2560
profiles=np.load('/tmp/apollo_chip_profiles.npy')
# Density follows local contrast of the same undisturbed JSC patch as grains.js.
with Image.open('archive/AS11-40-5878.jpg') as source:
    crop=source.crop((235,2100,1895,3760)).convert('L')
    photo=np.asarray(crop.resize((n,n)),dtype='f')
grain=photo-gaussian_filter(photo,4)
contrast=gaussian_filter(abs(grain[::8,::8]),4)
density=np.clip((contrast-np.median(contrast))/contrast.std()*.25+.45,.05,1)
height=np.zeros_like(photo)
# Broken fans with small satellites, quiet interstices and occasional larger chips.
for _ in range(5750):
    x,y=rng.integers(0,n,2)
    strength=.13+.83*density[y//8,x//8]
    if rng.random()>strength:continue
    a=rng.uniform(0,6.283)
    c,s=np.cos(a),np.sin(a)
    for j in range(rng.integers(12,67)):
        u,v=rng.normal(size=2)*[48,18]
        i,k=int(x+c*u-s*v),int(y+s*u+c*v)
        r=int(2.2+rng.random()**4*7)
        if not r<=min(i,k)<max(i,k)<n-r:continue
        patch=height[k-r:k+r,i-r:i+r]
        chip=np.asarray(Image.fromarray(profiles[rng.integers(48)]).resize((2*r,2*r)))
        np.maximum(patch,chip*r*rng.uniform(.28,.95),out=patch)
# A bed of soft dust partly buries the chip edges. Small depressions
# take their distribution from the same photographic contrast field.
for _ in range(8500):
    x,y=rng.integers(19,n-19,2)
    if rng.random()>.18+.69*density[y//8,x//8]:continue
    r=rng.uniform(2.3,12)
    u,v=np.mgrid[-18:19,-18:19]/r
    a=rng.uniform(-.5,.5)
    d=np.hypot(u+a*v,v*(1.1+a*.52))
    bowl=np.maximum(0,1-d*d)**1.6
    rim=np.exp(-21*(d-1)**2)*np.maximum(0,.36+u*.4)
    height[y-18:y+19,x-18:x+19]+=r*(.061*rim-.149*bowl)
h=gaussian_filter(height,.63)
dy,dx=np.gradient(h)
# Increasing image row corresponds to increasing scene Z before vertical flip.
block=np.zeros_like(h)
for d in range(1,26):
    np.maximum(block,np.roll(h,(-round(d*.116),d),(0,1))-d*.252-h,out=block)
shade=np.clip((dx-.116*dy)*1.7,-.75,1.1)-.84*np.minimum(block*2,1)
shade+=np.clip(grain*.006,-.15,.15)
shade-=np.clip(gaussian_filter(height,2)*.21,-.06,.24)
Image.fromarray(np.clip(128+shade[::-1]*111,0,255).astype('uint8')).save('assets/chips.jpg',quality=91)
