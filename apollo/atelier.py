"""Blender 4.3.2, run with -- path/to/69pc-365.jpg output-directory"""
import bpy as b, sys, base64, hashlib
from mathutils import Vector
from pathlib import Path
source,out=map(Path,sys.argv[-2:])
assert hashlib.sha256(source.read_bytes()).hexdigest()=='da8b01b486c80f2d71da45a21e9ef4477effdc9d6140ef903ee4c9d578961fd4'
out.mkdir(exist_ok=True)
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=12
s.cycles.max_bounces=3
s.cycles.use_denoising=False
s.render.image_settings.file_format='JPEG'
s.render.image_settings.quality=91
s.world=b.data.worlds.new('window')
s.world.color=(.35,.41,.5)
def mat(name,color,rough=.66):
 m=b.data.materials.new(name)
 m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*color,1)
 p.inputs['Roughness'].default_value=rough
 return m
paint=mat('enamel',(.7,.66,.59))
steel=mat('steel',(.22,.21,.19),.34)
dark=mat('rubber',(.046,.039,.035))
linen=mat('vinyl',(.54,.48,.38))
panel=mat('NASA KSC 69PC-365 pale wall',(.6,)*3)
# Only the blank field above the dark wall fitting, in the original NASA JPEG.
tree=panel.node_tree
n=tree.nodes.new
link=tree.links.new
tex=n('ShaderNodeTexImage')
tex.image=b.data.images.load(str(source))
tex.extension='MIRROR'
coord=n('ShaderNodeTexCoord')
v=n('ShaderNodeSeparateXYZ')
link(coord.outputs['Generated'],v.inputs[0])
uv=n('ShaderNodeCombineXYZ')
for axis,scale,offset in [(0,.178,.63),(1,.114,.868)]:
 a=n('ShaderNodeMath')
 a.operation='MULTIPLY_ADD'
 link(v.outputs[axis+1],a.inputs[0])
 a.inputs[1].default_value=scale
 a.inputs[2].default_value=offset
 link(a.outputs[0],uv.inputs[axis])
link(uv.outputs[0],tex.inputs[0])
link(tex.outputs[0],tree.nodes.get('Principled BSDF').inputs['Base Color'])
def box(layer,m,x,y,z,w,h,d,r=0):
 b.ops.mesh.primitive_cube_add(size=1,location=(x,-z,y))
 o=b.context.object
 o.name=layer
 o.dimensions=(w,d,h)
 b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.data.materials.append(m)
 if r:
  mod=o.modifiers.new('rolled edge','BEVEL')
  mod.width=r
  mod.segments=3
 return o
box('shade',paint,0,3.6,11.3,6,.1,7)
box('shade',paint,0,2,14.84,6,3,.1)
box('floor',dark,0,.52,11.3,6,.05,7)
tiles=[mat('wax',(.122+i*.005,.091+i*.004,.075+i*.003),.38) for i in range(3)]
for j in range(12):
 for k in range(10):
  box('floor',tiles[(j*7+k*5+j*k)%3],(k-4.5)*.58,.543,7.99+.58*j,.578,.026,.578,.002)
for side in (-1,1):
 x=side*1.56
 box('shade',paint,side*1.86,2,7.9,1.14,3,.12)
 box('shade',dark,side*2.39,2,11.3,.1,3,7)
 for i in range(7):
  z=8.39+.985*i
  box('wall',panel,2.329*side,1.913,z,.068,2.328,.972,.013)
  box('shade',steel,2.275*side,1.38,z,.065,.076,.981,.009)
 box('shade',steel,side*2.305,.65,11.36,.115,.18,6.86)
 for z in (10,12.7):
  box('shade',dark,x,.68,z,.69,.24,.73,.045)
  box('shade',linen,x,1,z,.91,.56,.9,.08)
  box('shade',linen,x,1.62,z-.47,.85,1.2,.24,.055).rotation_euler.x=.24
 x=side*1.61
 box('shade',steel,x,1.429,11.57,.66,.05,.694)
 box('shade',linen,x,.99,11.57,.59,.37,.59,.07)
 for dx in (-.29,.29):
  for dz in (-.3,.3):
   box('shade',dark,x+dx,1.02,11.57+dz,.05,.79,.055)
def light(pos,target,w,h,power,rgb):
 b.ops.object.light_add(type='AREA',location=pos)
 o=b.context.object
 o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
 o.data.shape='RECTANGLE'
 o.data.size=w
 o.data.size_y=h
 o.data.energy=power
 o.data.color=rgb
for z in (9.2,12.75):
 light((0,-z,3.39),(0,-z,0),1.24,1.8,175,(1,.89,.73))
light((0,-7.7,2),(0,-12,.63),2.3,2.4,210,(.74,.86,1))
b.ops.object.camera_add()
cam=s.camera=b.context.object
cam.data.type='ORTHO'
with (out/'atelier_maps.js').open('w') as f:
 for layer,pos,rot,width,height,span in [
  ('wall',(0,-11.345,1.913),(1.570796,0,1.570796),1344,454,6.895),
  ('floor',(0,-11.3,4),(0,0,0),840,1200,7)]:
  for o in s.objects:
   if o.type=='MESH':o.visible_camera=o.name.startswith(layer)
  cam.location=pos
  cam.rotation_euler=rot
  cam.data.ortho_scale=span
  s.render.resolution_x=width
  s.render.resolution_y=height
  file=out/(layer+'.jpg')
  s.render.filepath=str(file)
  b.ops.render.render(write_still=True)
  f.write(f'export const {layer}="data:image/jpeg;base64,'+base64.b64encode(file.read_bytes()).decode()+'"\n')
