"""Bake a repeating patch of worn scenic metal in Blender."""
import bmesh,base64,random,math
from mathutils import Matrix,Vector
from mathutils.bvhtree import BVHTree
from pathlib import Path
random.seed(19690716)
bm=bmesh.new()
def bar(center,size,r):
    vs=bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Translation(center)@Matrix.Diagonal((*size,1)))['verts']
    edges={e for v in vs for e in v.link_edges}
    bmesh.ops.bevel(bm,geom=list(edges),offset=r,segments=3,affect='EDGES')
for i in range(-2,10):
    bar(((i+.5)/8,.5,-.035),(.029,2,.07),.008)
for i in range(-1,5):
    bar((.5,(i+.5)/4,-.024),(2,.034,.035),.009)
bar((.5,.5,-.106),(2,2,.024),.001)
bm.normal_update()
tree=BVHTree.FromBMesh(bm)
directions=[Vector((math.cos(i*2.4),math.sin(i*2.4),.24+i/12)).normalized() for i in range(16)]
pixels=bytearray()
for j in range(256):
    for i in range(256):
        p,n,*_=tree.ray_cast(((i+.5)/256,(j+.5)/256,1),(0,0,-1))
        visible=sum(max(0,n.dot(d)) for d in directions if tree.ray_cast(p+n*.0001,d,.21)[0] is None)
        light=max(0,n.dot(Vector((.82,.22,.55))))
        v=(28+visible*14+light*63)*(1+random.gauss(0,.083))
        if p.z<-.08:v*=.45
        pixels.append(min(255,round(v)))
Path('deck_data.js').write_text("export default '"+base64.b64encode(pixels).decode()+"'\n")
