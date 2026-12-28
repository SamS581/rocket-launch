"""Blender BVH diffuse visibility. Input and output paths after --."""
import sys,json,base64
from math import pi,sin,cos,sqrt
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from pathlib import Path
src,out=map(Path,sys.argv[-2:])
verts=[];normals=[];faces=[]
def triples(values):
 return zip(*[iter(values)]*3)
for p,n,idx in json.loads(src.read_text()):
 offset=len(verts)
 verts.extend(map(Vector,triples(p)))
 normals.extend(map(Vector,triples(n)))
 faces.extend(triples(i+offset for i in idx))
tree=BVHTree.FromPolygons(verts,faces,all_triangles=True)
rays=[]
for j in range(48):
 y=(j+.5)/24-1
 r=sqrt(1-y*y)
 rays.append(Vector((r*cos(j*2.4),y,r*sin(j*2.4))))
bake=bytearray()
for p,n in zip(verts,normals):
 loss=total=0
 for d in rays:
  w=n.dot(d)
  if w<=0:continue
  total+=w
  distance=tree.ray_cast(p+n*.001,d,.14)[3]
  if distance is not None:loss+=w*(1-distance/.14)**2
 bake.append(round(255*(1-.81*loss/max(total,.001))))
out.write_text('export default "'+base64.b64encode(bake).decode()+'"\n')
