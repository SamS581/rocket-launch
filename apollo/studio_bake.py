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
values=bytearray()
for i in range(count):
 p,n=points[i],normals[i]
 origin=p+.001*n
 loss=total=0
 for d in samples:
  w=n.dot(d)
  if w<=0:continue
  total+=w
  dist=tree.ray_cast(origin,d,.52)[3]
  if dist!=None:loss+=w*(1-dist/.52)**2
 sky=1-.88*loss/max(.001,total)
 indirect=(.34+.09*n.y-.058*n.x*p.x)*sky+.026
 direct=0
 for lamp in lights:
  ray=lamp-origin
  length=ray.length
  ray.normalize()
  w=n.dot(ray)
  if w<=0:continue
  if tree.ray_cast(origin,ray,length)[3] is None:
   direct+=w*2.23/(1.3+length*length)/6
 values.append(round(min(1,((indirect+direct)*.91)**.5)*255))
out.write_text('export default "'+base64.b64encode(values).decode()+'"\n')
