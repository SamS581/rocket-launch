"""Ground-only daylight visibility on the exhibit's actual nonuniform mesh."""
from mathutils.bvhtree import BVHTree
from mathutils import Vector
import numpy as np
from pathlib import Path
import sys
d=Path(sys.argv[-1])
v=np.fromfile(d/'field.bin',dtype='<f4').reshape(-1,3)
n=257
assert len(v)==n*n
faces=[]
for i in range(n*(n-1)):
    if i%n<n-1:
        faces.extend(((i,i+n,i+1),(i+n,i+n+1,i+1)))
tree=BVHTree.FromPolygons(v,faces,all_triangles=True)
sun=Vector((-31,7.8,3.6)).normalized()
down=Vector((0,-1,0))
size=1536
far='--outer' in sys.argv
span=288 if far else 96
axis=(np.arange(size)+.5)*span/size-span/2
heights=np.empty((size,size),np.float32)
for j,z in enumerate(axis):
    for i,x in enumerate(axis):
        heights[j,i]=tree.ray_cast((x,10,z),down)[0].y
# Sub-grid regolith breaks the geometric terminator. Use irregular,
# clustered clods with a longer axis and taper their density near the visitor.
rng=np.random.default_rng(5875 if far else 5952)
def field(n):
    u=np.arange(size)*n/size
    i=u.astype(int)
    t=u-i
    r=rng.normal(size=(n+1,n+1))
    r=r[:,i]*(1-t)+r[:,i+1]*t
    return r[i]*(1-t[:,None])+r[i+1]*t[:,None]
outer=np.clip((np.hypot(axis[:,None],axis)-9)/10,0,1)
patches=np.clip(.53+.28*field(28)+.22*field(61),.08,1)
heights+=(.003+.013*outer)*patches*(field(390)+.52*field(730))
# Pitted, discontinuous strips of small-scale relief below mesh spacing.
# Explicitly bake sun-facing rims and dark floors into the same field.
for i in range(5200):
    x,z=rng.integers(19,size-19,2)
    if rng.random()>outer[z,x]*(1.1-patches[z,x]):continue
    r=1.1+10*rng.random()**3
    u,w=np.mgrid[-18:19,-18:19]/r
    a=rng.uniform(0,6.283)
    radius=np.hypot(u*np.cos(a)+w*np.sin(a),1.21*(w*np.cos(a)-u*np.sin(a)))
    lip=np.exp(-21*(radius-1)**2)*np.clip(.59+.32*u-.17*w,0,1)
    heights[z-18:z+19,x-18:x+19]+=r*(.004*lip-.012*np.maximum(0,1-radius*radius)**1.5)
for i in range(17500):
    x,z=rng.integers(12,size-12,2)
    if rng.random()>patches[z,x]*outer[z,x]:continue
    r=.8+3.6*rng.random()**3
    a=rng.uniform(0,6.283)
    u,w=np.mgrid[-7:8,-7:8]/r
    radius2=(u*np.cos(a)+w*np.sin(a))**2+1.9*(w*np.cos(a)-u*np.sin(a))**2
    heights[z-7:z+8,x-7:x+8]+=np.maximum(0,1-radius2)**.66*r*rng.uniform(.017,.054)
if far:
    # Coalescing depressions and debris on the outer plain. Offset their
    # broken lips so the shading never repeats in neighboring sectors.
    heights+=patches*(.063*field(165)+.032*field(495)+.016*field(1100))
    for _ in range(2350):
        x,z=rng.integers(43,size-43,2)
        if rng.random()>patches[z,x]+.12: continue
        r=3+22*rng.random()**3
        v,u=np.mgrid[-42:43,-42:43]/r
        q=np.hypot(u+v*rng.uniform(-.45,.45),v*rng.uniform(.8,1.3))
        rim=np.exp(-16*(q-1)**2)*np.clip(.64+u*rng.uniform(-.7,.7)+.25*v,0,1)
        heights[z-42:z+43,x-42:x+43]+=r*span/size*(.035*rim-.15*np.maximum(0,1-q*q)**1.6)
# Sweep the highest sunward obstruction along the oblique light vector.
# The fine surface exists in the bake only. Live geometry stays unchanged.
horizon=np.full_like(heights,-100)
for i in range(size):
    row=np.arange(size+200)-round(i*sun.z/abs(sun.x))
    col=np.arange(size+200)
    valid=(row>=0)&(row<size)
    row=row[valid]
    col=col[valid]
    if i==0: high=np.full(size+200,-100.)
    high[col]=np.maximum(heights[row,i],high[col]-span/size*sun.y/abs(sun.x))
    horizon[row,i]=high[col]
light=np.clip(1-(horizon-heights)/.029,0,1)
tone=np.clip(.91+.78*np.gradient(heights,axis=1)+.09*patches,0,1)
# Store directional relief and visibility together outside the walking core.
dz,dx=np.gradient(heights,span/size)
slope=np.clip(.70+.91*dx-.106*dz+.067*(patches-.5),.26,1.)
weight=np.clip((np.maximum(abs(axis[:,None]),abs(axis))-9)/6,0,1)
tone=tone*(1-weight)+weight*slope
if far:
    tone=np.clip(.68+1.47*dx-.17*dz+.14*(patches-.5),.18,1.)
    light=.16+.84*light
pixels=np.rint(255*light*tone).astype(np.uint8)
pixels.tofile(d/'sun.raw')
