"""Blender 4.3.2. Cosmetic foil tile and diffuse visibility for the gallery."""
import bpy, numpy as np, struct,json,base64
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from math import cos,sin,sqrt
n=1024
u,v=np.meshgrid(np.arange(n)/n,np.arange(n)/n)
random=np.random.default_rng(1107)
# Wrap the noise at every scale. Fold along irregular boundaries,
# alternating sharp valley creases and eased shoulders.
def folds(x,y,k):
 sites=random.random((k,k,2))
 i=np.floor(x*k).astype(int)
 j=np.floor(y*k).astype(int)
 near=np.full_like(x,99.)
 second=near.copy()
 for a in (-1,0,1):
  for b in (-1,0,1):
   offset=sites[(i+a)%k,(j+b)%k]
   d=(x*k-i-a-offset[:,:,0])**2+(y*k-j-b-offset[:,:,1])**2
   second=np.minimum(second,np.maximum(near,d))
   near=np.minimum(near,d)
 gap=np.sqrt(second)-np.sqrt(near)
 return (np.sqrt(.004+gap)-.48-.23*np.exp(-gap*25))/k
x=u+.016*np.sin(12*np.pi*v+np.cos(8*np.pi*u))
y=v+.009*np.cos(14*np.pi*u+np.sin(12*np.pi*v))
h=sum(folds(x,y,k)*a for k,a in [(6,.16),(14,-.124),(32,.095),(75,-.068)])
def slope(axis):
 return (np.roll(h,-1,axis)-np.roll(h,1,axis))*n*.5
def save(name,values):
 img=bpy.data.images.new(name,width=n,height=n,alpha=False)
 img.colorspace_settings.name='Non-Color'
 rgba=np.ones((n,n,4),np.float32)
 rgba[:,:,:3]=np.clip(values,0,1)
 img.pixels.foreach_set(rgba.ravel())
 img.filepath_raw=str(Path('assets/'+name+'.jpg').resolve())
 img.file_format='JPEG'
 img.save()
# Cycles study of a thin pleated sheet in a dark/bright split environment.
# Store luminance in B alongside the two slope channels for the live shader.
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='CYCLES'
s.cycles.samples=6
s.cycles.use_denoising=False
s.cycles.max_bounces=2
s.world=bpy.data.worlds.new('Split horizon')
s.world.use_nodes=True
nodes=s.world.node_tree.nodes
link=s.world.node_tree.links.new
direction=nodes.new('ShaderNodeTexCoord')
xyz=nodes.new('ShaderNodeSeparateXYZ')
link(direction.outputs['Generated'],xyz.inputs[0])
ramp=nodes.new('ShaderNodeValToRGB')
ramp.color_ramp.elements[0].position=.02
ramp.color_ramp.elements[0].color=(.028,.028,.028,1)
ramp.color_ramp.elements[1].position=.54
link(xyz.outputs['Y'],ramp.inputs[0])
link(ramp.outputs[0],nodes['Background'].inputs[0])
bpy.ops.mesh.primitive_grid_add(x_subdivisions=512,y_subdivisions=512,size=1)
sheet=bpy.context.object
for vert in sheet.data.vertices:
 a,b=vert.co.x,vert.co.y
 vert.co.z=h[round((b+.5)*n)%n,round((a+.5)*n)%n]*.58
metal=bpy.data.materials.new('Satin')
metal.use_nodes=True
shader=metal.node_tree.nodes.get('Principled BSDF')
shader.inputs['Metallic'].default_value=.88
shader.inputs['Roughness'].default_value=.28
sheet.data.materials.append(metal)
bpy.ops.object.light_add(type='SUN',location=(-1,.22,.21))
sun=bpy.context.object
sun.rotation_euler=(-sun.location).to_track_quat('-Z','Y').to_euler()
sun.data.energy=3
bpy.ops.object.camera_add(location=(0,0,2))
s.camera=bpy.context.object
s.camera.data.type='ORTHO'
s.camera.data.ortho_scale=1
s.render.resolution_x=s.render.resolution_y=512
s.render.filepath=str(Path('foil_sample.png').resolve())
bpy.ops.render.render(write_still=True)
im=bpy.data.images.load(s.render.filepath)
lum=np.array(im.pixels[:]).reshape(512,512,4)[:,:,0]
lum=np.sqrt(lum).repeat(2,axis=0).repeat(2,axis=1)
print('luminance',lum.mean(),lum.std())
save('creases',np.stack((.5+slope(1)*.56,.5+slope(0)*.56,.52+(lum-lum.mean())*.84),axis=-1))
# Read vertex buffers in source order so a single byte of visibility
# can follow each vertex without distributing a second model.
raw=Path('assets/eagle.glb').read_bytes()
length=struct.unpack_from('<I',raw,12)[0]
doc=json.loads(raw[20:20+length])
def array(index):
 a=doc['accessors'][index]
 view=doc['bufferViews'][a['bufferView']]
 dim=3 if a['type']=='VEC3' else 1
 dtype={5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'}[a['componentType']]
 return np.ndarray((a['count'],dim),dtype,raw,28+length+view.get('byteOffset',0)+a.get('byteOffset',0),strides=(view.get('byteStride',dim*np.dtype(dtype).itemsize),np.dtype(dtype).itemsize))
ranges={}
points=[];normals=[];faces=[]
for mesh in doc['meshes']:
 for prim in mesh['primitives']:
  i=prim['attributes']['POSITION']
  if i not in ranges:
   ranges[i]=len(points)
   points.extend(array(i))
   normals.extend(array(prim['attributes']['NORMAL']))
  faces.extend(array(prim['indices']).reshape(-1,3).astype(int)+ranges[i])
points=np.array(points)
low=points.min(axis=0)
high=points.max(axis=0)
center=(low+high)*.5
center[1]=low[1]
points=(points-center)*6.8/(high[1]-low[1])
tree=BVHTree.FromPolygons(points.tolist(),np.array(faces).tolist(),all_triangles=True)
rays=[]
for j in range(48):
 y=(j+.5)/24-1
 r=sqrt(1-y*y)
 rays.append(Vector((r*cos(2.4*j),y,r*sin(2.4*j))))
values=bytearray()
for p,normal in zip(points,normals):
 nrm=Vector(normal)
 start=Vector(p)+nrm*.004
 loss=weight=0
 for d in rays:
  w=nrm.dot(d)
  if w<=0:continue
  weight+=w
  t=tree.ray_cast(start,d,1.35)[3]
  if t!=None:loss+=w*(1-t/1.35)**2
 values.append(round(255*(1-.79*loss/max(.001,weight))))
Path('occlusion.js').write_text('export const offsets='+json.dumps(ranges)+',tone="'+base64.b64encode(values).decode()+'"\n')
# Overhead visibility against the ground plane, in viewer coordinates.
n=192
shade=np.ones((n,n,1))
for j in range(n):
 for i in range(n):
  x,z=((i+.5)/n-.5)*12,((j+.5)/n-.5)*12
  p=(cos(.61)*x-sin(.61)*z,.034,sin(.61)*x+cos(.61)*z)
  for d in rays[24:]:
   t=tree.ray_cast(p,d,4)[3]
   if t!=None:shade[j,i,0]-=.069*d.y*(1-t/4)**1.5
save('underfoot',shade)
