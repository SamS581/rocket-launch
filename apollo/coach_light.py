"""Blender background bake. Two bands of diffuse light in exhibit coordinates."""
import bmesh, base64
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from pathlib import Path

mesh=bmesh.new()
def shape(center,size,soft=False):
    m=Matrix.Translation(center) @ Matrix.Diagonal((*size,1))
    if soft:
        bmesh.ops.create_uvsphere(mesh,u_segments=16,v_segments=10,radius=.5,matrix=m)
    else:
        bmesh.ops.create_cube(mesh,size=1,matrix=m)
lights=[]
for s in (-1,1):
    shape((s*.81,.91,-2.05),(.48,.52,4.35))
    shape((s*1.04,1.38,-2.05),(.11,.57,4.35))
    z=-3.52 if s>0 else -2.79
    shape((s*.76,1.59,z),(.44,.85,.63),True)
    shape((s*.69,2.01,z),(.34,.39,.34),True)
    shape((s*.47,1.28,z+.12),(.61,.31,.56),True)
    shape((s*.29,.97,z+.21),(.23,.58,.53),True)
    for i in range(3):
        mid=-.49-i*1.43
        for k in (-1,1):
            shape((s*.982,2,mid+k*.53),(.085,.76,.17))
        for j in range(5):
            for h in (1.79,2.14):
                lights.append(Vector((s*1.07,h,mid+(j-2)*.202)))
shape((.77,1.34,-.58),(.43,.24,.56))
scene=BVHTree.FromBMesh(mesh)
lamps=[Vector((x,2.48,z+j*.22)) for z in (-.41,-1.91,-3.41)
       for j in range(-2,3) for x in (-.083,.083)]
def irradiance(p,sources,axis):
    total=0
    for q in sources:
        v=q-p
        d=v.length
        if d<.005 or (axis==0 and d>2.6):continue
        if scene.ray_cast(p,v,d)[0] is None:
            total+=abs(v[axis])/(d*(.25+d*d))
    return total
raw=bytearray()
for z in range(48):
    for y in range(20):
        for x in range(24):
            p=Vector(((x-11.5)*.1,.65+.1*y,-4.45+.1*z))
            for value in (irradiance(p,lamps,1)/18,irradiance(p,lights,0)/23):
                raw.append(round(255*min(1,value)))
Path(__file__).with_name('coach_field.js').write_text("export default '"+base64.b64encode(raw).decode()+"'\n")
