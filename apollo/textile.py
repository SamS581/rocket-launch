"""blender -b -t 4 -P textile.py -- /tmp/study"""
import bpy as b, sys, struct, base64
from pathlib import Path
from math import sin,cos,pi,exp
from mathutils import Vector
out=Path(sys.argv[-1])
out.mkdir(exist_ok=True)
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=12
s.cycles.use_denoising=False
s.cycles.max_bounces=3
s.world=b.data.worlds.new('fill')
s.world.color=(.045,.05,.06)
s.render.image_settings.file_format='JPEG'
s.render.image_settings.quality=94
def material(name,color,metal=0):
 m=b.data.materials.new(name)
 m.use_nodes=True
 tree=m.node_tree
 shader=tree.nodes.get('Principled BSDF')
 shader.inputs['Base Color'].default_value=(*color,1)
 shader.inputs['Metallic'].default_value=metal
 shader.inputs['Roughness'].default_value=.32 if metal else .76
 if not metal:
  noise=tree.nodes.new('ShaderNodeTexNoise')
  noise.inputs['Scale'].default_value=620
  bump=tree.nodes.new('ShaderNodeBump')
  bump.inputs['Distance'].default_value=.00055
  tree.links.new(noise.outputs[0],bump.inputs['Height'])
  tree.links.new(bump.outputs[0],shader.inputs['Normal'])
 return m
cotton=material('duck',(.72,.676,.56))
trim=material('twill',(.44,.405,.32))
edge=material('anodized',(.48,.48,.46),.74)
rubber=material('binding',(.045,.041,.038))
verts=[];idx=[]
def point(a,t):
 c,d=cos(a),sin(a)
 far=1.173/(c**8+d**8)**.125
 r=.887+t*(far-.887)
 # tension at sewn channels, diagonal creases across the corners
 u=a+.019*sin(11*a)+.026*cos(7*a)+.04*t*sin(5*a)+.023*t
 h=.073*sin(pi*t)**.52
 h+=sin(pi*t)*(.032*sin(16*u+3*t)+.014*cos(8*a-4*t)+.012*sin(38*u+5*t))
 h+=.026*sin(pi*t)**.6*sin(76*u+4*cos(14*a)-5*t)
 for k in (.096,.892):
  h-=.024*exp(-((t-k)/.018)**2)
  h+=.007*exp(-((t-k-.029)/.012)**2)
 h-=.021*sin(pi*t)*exp(-(sin(4*a+.03)/.048)**2)
 return (c*r,2.782-h,1.46+d*r)
def surface(rows,mat,N=288,step=2):
 v=[];f=[]
 for j,row in enumerate(rows):
  for i in range(N):
   k=len(v)
   v.append(row(i*2*pi/N))
   if j:
    l=k+1 if i<N-1 else k-i
    f.append((k-N,l-N,l,k))
 mesh=b.data.meshes.new('cloth')
 mesh.from_pydata(v,[],f)
 obj=b.data.objects.new('panel',mesh)
 s.collection.objects.link(obj)
 for p in mesh.polygons:
  p.use_smooth=True
  p.material_index=mat(p.index//N)
 for m in (cotton,trim,edge,rubber):mesh.materials.append(m)

 for j in range(0,len(rows),step):
  for i in range(N):
   k=len(verts)
   verts.append(v[j*N+i])
   if j:
    l=k+1 if i<N-1 else k-i
    idx.extend((k-N,l-N,l,k-N,l,k))
surface([lambda a,t=j/96:point(a,t) for j in range(97)],
 lambda j:1 if j<9 or j>=86 else 0)
for r,w,p,m in [(.88,.012,2,3),(.902,.006,2,2),(1.19,.021,8,2),(1.215,.007,8,3)]:
 def rail(a,t):
  rad=(r+w*sin(t))/(cos(a)**p+sin(a)**p)**(1/p)
  return rad*cos(a),2.766-w*cos(t),1.46+rad*sin(a)
 surface([lambda a,t=pi*(j/8-.5):rail(a,t) for j in range(9)],lambda j:m,128)
# Raised cord and interrupted seam thread, baked into the surface.
for t in (.119,.865):
 for offset,width,mat in [(0,.004,trim),(.024,.0017,cotton)]:
  curve=b.data.curves.new('welt','CURVE')
  curve.dimensions='3D'
  curve.bevel_depth=width
  curve.bevel_resolution=1
  n=320 if offset else 1
  for i in range(n):
   path=curve.splines.new('POLY')
   steps=3 if offset else 1440
   path.points.add(steps)
   for j,p in enumerate(path.points):
    x,y,z=point(2*pi*(i+j/steps*(.68 if offset else 1))/n,t+offset)
    p.co=(x,y-.001,z,1)
  obj=b.data.objects.new('welt',curve)
  s.collection.objects.link(obj)
  curve.materials.append(mat)
for j in range(32):
 a=2*pi*(j+.5)/32
 x,y,z=point(a,.949)
 b.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=.012,location=(x,y-.003,z))
 b.context.object.data.materials.append(edge)
def aim(o,pos):
 o.rotation_euler=(Vector(pos)-o.location).to_track_quat('-Z','Y').to_euler()
for pos,w,col in [((-.38,2,3.05),65,(1,.87,.7)),((1.6,1.6,1.8),13,(.8,.91,1)),((-1.4,1.4,1),6,(1,.72,.54))]:
 b.ops.object.light_add(type='AREA',location=pos)
 o=b.context.object
 aim(o,(0,2.7,1.46))
 o.data.energy=w
 o.data.color=col
 o.data.shape='RECTANGLE'
 o.data.size=1.55
 o.data.size_y=.46
b.ops.object.camera_add(location=(0,-.13,1.59))
cam=s.camera=b.context.object
cam.data.lens=21
def render(name,x,y):
 s.render.resolution_x=x
 s.render.resolution_y=y
 s.render.filepath=str(out/(name+'.jpg'))
 b.ops.render.render(write_still=True)
aim(cam,(0,2.8,1.37))
render('study',880,608)
cam.location=(0,-1,1.46)
aim(cam,(0,2,1.46))
cam.data.type='ORTHO'
cam.data.ortho_scale=2.5
render('light',1280,1280)
data=b''.join(struct.pack('<hhh',round(x*10000),round(z*10000),round(-y*10000)) for x,y,z in verts)
data+=struct.pack('<%dH'%len(idx),*idx)
def enc(raw):return base64.b64encode(raw).decode()
(out/'textile.js').write_text(f'export const count={len(verts)},packed="{enc(data)}",light="data:image/jpeg;base64,{enc((out/"light.jpg").read_bytes())}"\n')
