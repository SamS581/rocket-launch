"""Blender diffuse visibility and three soft light sources in Three.js space."""
import sys,struct,base64
from math import sin,cos,sqrt,pi
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from pathlib import Path
src,out=map(Path,sys.argv[-2:])
points=[];normals=[];faces=[]
with src.open('rb') as f:
 for part in range(4):
  n,m=struct.unpack('<II',f.read(8))
  offset=len(points)
  points.extend(map(Vector,struct.iter_unpack('<fff',f.read(12*n))))
  normals.extend(map(Vector,struct.iter_unpack('<fff',f.read(12*n))))
  faces.extend((i+offset,j+offset,k+offset) for i,j,k in struct.iter_unpack('<III',f.read(4*m)))
  if part==1:count=len(points)
tree=BVHTree.FromPolygons(points,faces,all_triangles=True)
samples=[]
for j in range(36):
 y=(j+.5)/18-1
 r=sqrt(1-y*y)
 samples.append(Vector((r*cos(j*2.4),y,r*sin(j*2.4))))
lights=[]
for z in (9.2,12.75,14.54):
 for x in (-.39,.39):
  for v in (-.59,0,.59):
   lights.append(Vector((x,3.37,z+v)))
for x in (-.85,0,.85):
 for y in (1.24,2.54):
  lights.append(Vector((x,y,7.9)))
# Diffuse return from a pale enclosure, interrupted by the actual furniture.
# Cache the plane intercept coefficients for the shared hemisphere directions.
planes=[]
for d in samples:
 planes.append(tuple(((hi if v>0 else lo),1/v if v else -1e8)
                     for v,lo,hi in zip(d,(-2.29,.56,7.9),(2.29,3.4,14.8))))
values=bytearray()
for i in range(count):
 p,n=points[i],normals[i]
 origin=p+.001*n
 loss=total=bounce=0
 for d,((x,a),(y,b),(z,c)) in zip(samples,planes):
  w=n.dot(d)
  if w<=0:continue
  total+=w
  tx,ty,tz=(x-p.x)*a,(y-p.y)*b,(z-p.z)*c
  reach=min(tx,ty,tz)
  dist=tree.ray_cast(origin,d,max(.52,reach))[3]
  if dist is not None and dist<reach:
   loss+=w*max(0,1-dist/.52)**2
   bounce+=w*.18*min(1,dist*3)
  elif reach==ty:
   bounce+=w*(.54 if d.y>0 else .105)
  elif reach==tx:
   height=p.y+reach*d.y
   depth=p.z+reach*d.z
   strip=min(abs(depth-9.2),abs(depth-12.75))
   bounce+=w*(.18+.093*height+.13/(1+strip*strip))
  else:
   bounce+=w*(.46 if d.z<0 else .29)
 sky=1-.88*loss/max(.001,total)
 indirect=(.19+.045*n.y)*sky+.023+.92*bounce/max(.001,total)
 direct=0
 for lamp in lights:
  ray=lamp-origin
  length=ray.length
  ray.normalize()
  w=n.dot(ray)
  if w<=0:continue
  if tree.ray_cast(origin,ray,length)[3] is None:
   direct+=w*2.65/(1.3+length*length)/6
 values.append(round(min(1,((indirect+direct)*.93)**.5)*255))
out.write_text('export default "'+base64.b64encode(values).decode()+'"\n')

# Texture-space contact light on the actual room shell. Three horizontal bands
# in a single linear atlas, sampled at texel centers in atelier.js.
atlas=bytearray()
for side in (0,-1,1):
 for j in range(144):
  z=14.8-7*(j+.5)/144
  for k in range(96):
   t=(k+.5)/96
   p=Vector((2.289*side,.749+2.328*t,z)) if side else Vector((4.9*t-2.45,.559,z))
   n=Vector((-side,0,0)) if side else Vector((0,1,0))
   occlusion=0
   for ray in samples:
    if ray.dot(n)<0:continue
    hit=tree.ray_cast(p,ray,1.1)[3]
    if hit!=None:occlusion+=ray.dot(n)*(1-hit/1.1)
   visible=energy=0
   for lamp in lights:
    ray=lamp-p
    length=ray.length
    ray.normalize()
    w=max(0,n.dot(ray))/(1+length*length)
    energy+=w
    if tree.ray_cast(p,ray,length)[3] is None:visible+=w
   gain=(.47+.53*visible/energy)*(1-.67*occlusion/9)
   atlas.append(round(255*max(.16,min(1,gain))))
out.with_name('bay_contact.js').write_text('export default "'+base64.b64encode(atlas).decode()+'"\n')
