"""Original upholstery relief and soft shadow study, rendered into a Blender image."""
import numpy as np,bpy
from pathlib import Path
rng=np.random.default_rng(365)
N=512
atlas=np.ones((N*2,N*2,4),dtype='f')
y,x=np.mgrid[-1:1:512j,-1:1:512j]
for k in range(4):
    h=np.zeros_like(x)
    for side in [-1,1]:
        for j in range(14):
            start=rng.uniform(-.94,.94)
            d=1-side*x
            reach=rng.uniform(.2,.72)
            width=rng.uniform(.013,.044)
            bend=rng.uniform(-.31,.31)
            a=(y-start*(1-.78*d)+bend*d+.019*np.sin(10*d+j))/(width*(1+.97*d))
            h+=.018*rng.uniform(.33,1)*np.exp(-d/reach*2.3)*(.38*np.exp(-((a-1.5)**2)/2)-np.exp(-a*a))
        for j in range(9):
            d=1-side*y
            a=(x-rng.uniform(-.95,.95)*(1-.35*d)+.028*np.sin(4*d+j))/.023
            h-=.008*np.exp(-a*a-6*d)
    edge=np.minimum(1-abs(x),1-abs(y))
    h-=.011*np.exp(-((edge-.101)/.026)**2)
    h+=.005*np.sin(11*y+2*x+k)*np.exp(-abs(x)*-2-2)
    h+=rng.normal(0,.00021,h.shape)
    dy,dx=np.gradient(h*256)
    shade=np.zeros_like(h)
    for j in (2,5,11,16,25,38):
        shade+=np.maximum(0,np.roll(h,-j,0)-h-.00021*j)
    light=np.clip(.68-.4*dy+.18*dx-7*shade,.11,.98)
    tile=atlas[(k//2)*N:(k//2+1)*N,(k%2)*N:(k%2+1)*N]
    tile[:,:,:3]=light[:,:,None]
im=bpy.data.images.new('Gathers',width=1024,height=1024,alpha=False)
im.pixels.foreach_set(atlas.ravel())
im.filepath_raw=str(Path('assets/gathers.jpg').resolve())
im.file_format='JPEG'
im.save()
