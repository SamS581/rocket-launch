"""Blender 4.3.2. Bake a scenic wall bay in local coordinates, no plans."""
import bpy,bmesh,math,random,numpy as np
from mathutils import Vector,noise
from mathutils.bvhtree import BVHTree
from pathlib import Path
bm=bmesh.new()
def block(x,y,z,w,h,d):
    for v in bmesh.ops.create_cube(bm,size=1)['verts']:
        v.co=Vector((x+w*v.co.x,y+h*v.co.y,z+d*v.co.z))
# Relief of a single painted backdrop. The deeper returns shade the panels.
for x in [-2.26,2.26]:
    block(x,4,.22,.44,10,.51)
for i in range(-2,3):
    block(i*.819+.41,5.765,.075,.031,1.074,.15)
block(0,5.21,.12,4.18,.10,.24)
block(0,6.33,.1,4.18,.08,.12)
block(0,5.92,.065,4.12,.052,.13)
block(0,3.45,.28,4.52,.095,.56)
for y,h in [(4.35,1.70),(7.93,3.08)]:
    for x in (-.018,.018):block(x,y,.009,.018,h,.018)
block(0,9.48,.12,4.52,.2,.24)
tree=BVHTree.FromBMesh(bm)
r=random.Random(558)
rays=[Vector((r.uniform(-1,1),r.uniform(-.45,1),r.uniform(.06,.76))).normalized() for i in range(28)]
w,h=192,320
ao=np.empty((h,w))
for j,i in np.ndindex(h,w):
    p=Vector(((i+.5)/w*4.52-2.26,(j+.5)/h*9.6,.002))
    hits=sum(tree.ray_cast(p,d,1.05)[0] is not None for d in rays)
    ao[j,i]=1-.82*hits/len(rays)
bm.free()
def enlarge(a,scale):
    def stretch(b):
        x=np.arange(len(b))
        return np.interp((np.arange(len(b)*scale)+.5)/scale-.5,x,b)
    return np.apply_along_axis(stretch,0,np.apply_along_axis(stretch,1,a))
ao=enlarge(ao,4)
h,w=ao.shape
rng=np.random.default_rng(558)
def grain(k):return enlarge(rng.standard_normal((h//k,w//k)),k)
pore=grain(1)
aggregate=.56+.075*pore+.049*grain(2)+.042*grain(8)+.024*grain(32)-.22*(pore< -1.74)
wash=enlarge(np.array([[noise.noise(Vector((i*.073,j*.024,9.5))) for i in range(w//4)] for j in range(h//4)]),4)
streak=.52+.43*wash+.11*enlarge(rng.normal(size=(10,w//4)),4).repeat(32,axis=0)
image=bpy.data.images.new('Portico',width=w,height=h)
image.colorspace_settings.name='Non-Color'
image.pixels.foreach_set(np.clip(np.stack([aggregate,ao,streak,np.ones_like(ao)],axis=2),0,1).astype('f').ravel())
image.filepath_raw=str(Path('assets/portico.jpg').resolve())
image.file_format='JPEG'
image.save()
