"""Blender 4.3.2. Run from apollo with blender -b -t 4 -P mare_bake.py."""
import json, bpy, numpy as np, base64, math
from mathutils.bvhtree import BVHTree
from pathlib import Path
rng=np.random.default_rng(19690721)
n=1536
step=48/n
axis=np.arange(n+1)*step-24
x,z=axis[None,:],axis[:,None]
def noise(m):
 a=np.arange(n+1)*m/n
 i=np.floor(a).astype(int)
 t=a-i
 t=t*t*(3-2*t)
 v=rng.normal(size=(m+2,m+2))
 q=v[:,i]*(1-t)+v[:,i+1]*t
 return q[i]*(1-t[:,None])+q[i+1]*t[:,None]
# Uneven deposition, then overlapping bowls with eroded arcs.
rough=np.clip(.6+.36*noise(11)+.19*noise(32),.09,1.)
height=.027*noise(13)+.014*noise(35)+.008*noise(88)
micro=np.zeros_like(height)
stone=[]
for j in range(4400):
 cx,cz=rng.uniform(-23,23,2)
 r=(.46+1.35*rng.random()**2) if j<72 else .064+.42*rng.random()**5
 a,b=round((cx+24)/step),round((cz+24)/step)
 if j>=72 and rough[b,a]<rng.random()*.89:continue
 if j<72 and math.hypot(cx,cz)<4:continue
 k=int(2*r/step)+2
 I=slice(max(0,b-k),b+k+1)
 J=slice(max(0,a-k),a+k+1)
 u=(x[:,J]-cx)/r
 v=(z[I]-cz)/r
 phase=rng.random()*6.28
 angle=np.arctan2(v,u)
 d=np.hypot(u+v*rng.uniform(-.27,.27),v*rng.uniform(.81,1.18))
 d*=1+.055*np.sin(angle*3+phase)+.041*np.sin(angle*7+phase*4)
 lip=(1+.59*np.cos(angle+phase)+.3*np.sin(angle*5-phase))*np.exp(-((d-.94)*4.8)**2)
 shape=r*(.052*lip-rng.uniform(.105,.21)*np.maximum(1-d*d,0)**2)
 target=height if r>.33 else micro
 target[I,J]+=shape
 if r>.26 and j%3==0:
  for i in range(8):
   f=phase+rng.normal()*.62
   l=r*rng.uniform(.78,1.86)
   stone.append([round(q,3) for q in (cx+l*math.cos(f),cz+l*math.sin(f),.016+r*.104*rng.random()**3)])
# Asymmetric hollow and adjacent subdued rim inspired by JSC2008E040725.
# Its size and location are invented for this compressed gallery.
u=(x+14.4)/5.35
v=(z-12.15)/4.22
a=np.arctan2(v,u)
d=np.hypot(u+.17*v,v)*(1+.046*np.sin(3*a)+.027*np.cos(9*a))
height+=.265*np.exp(-((d-1)*4.4)**2)*(1+.53*np.sin(4*a))-1.46*np.maximum(1-d*d,0)**1.48
for j in range(105):
 a=rng.uniform(-3.14,3.14)
 r=rng.uniform(.78,1.39)
 stone.append([round(float(q),3) for q in (-14.4+5.35*r*math.cos(a),12.15+4.22*r*math.sin(a),.023+.186*rng.random()**4)])
# Keep the exhibition footings and edge of the displacement continuous.
fade=np.clip((23-np.maximum(abs(x),abs(z)))/4,0,1)
for a,b in [(-5.54,.56),(-10.86,-.38),(-9.98,-5.8),(-4.51,-4.82),(1.27,.54),(-3.3,6.6),(-6,5.7)]:
 fade*=np.clip((np.hypot(x-a,z-b)-.68)/.84,0,1)
height*=fade
micro+=rough*(.005*noise(182)+.003*noise(410)+.0018*noise(850))
h=height+micro
# Cast toward the same low sun as the interactive scene. Coordinates
# stay in the viewer's Y-up frame throughout the Blender BVH calculation.
m=513
verts=[(axis[i],h[j,i],axis[j]) for j in range(0,n+1,3) for i in range(0,n+1,3)]
faces=[]
for j in range(m-1):
 for i in range(m-1):
  k=j*m+i
  faces.extend([(k,k+m,k+1),(k+1,k+m,k+m+1)])
tree=BVHTree.FromPolygons(verts,faces,all_triangles=True)
vis=np.ones((m,m))
for k,(a,b,c) in enumerate(verts):
 if tree.ray_cast((a,b+.003,c),(-31,7.8,3.6),6)[3]!=None:vis[k//m,k%m]=.21
def enlarge(grid):
 return np.array([np.interp(axis,axis[::3],row) for row in grid])
vis=enlarge(enlarge(vis).T).T
# Remove the broad slopes from the normal response because the runtime
# already lights the displaced mesh. Retain cast shadow and small relief.
dz,dx=np.gradient(micro,step)
sun=np.maximum(.045,1+3.97*dx-.46*dz)
light=np.clip((sun**.83)*vis*(1+.083*noise(29)+.07*noise(92)),.035,2.45)
im=bpy.data.images.new('Tranquility',width=n,height=n,alpha=False)
im.colorspace_settings.name='Non-Color'
rgba=np.ones((n,n,4),np.float32)
# Store illumination, fine-grained cover and irregular local tone
# together so the scene can vary relief without another sampler.
beds=.44*noise(7)+.28*noise(18)+.16*noise(54)+.09*noise(142)
exposed=np.clip(.35+.44*rough+.84*beds,0,1)
rgba[:,:,0]=np.sqrt(light[:n,:n]/2.45)
rgba[:,:,1]=.25+.52*exposed[:n,:n]
rgba[:,:,2]=np.clip(.51+.07*noise(23)+.044*noise(85)+.038*noise(400),.26,.72)[:n,:n]
im.pixels.foreach_set(rgba.ravel())
im.filepath_raw=str(Path('assets/mare.jpg').resolve())
im.file_format='JPEG'
im.save()
data=np.clip(np.rint(height[::6,::6]*10000),-32767,32767).astype('<i2')
Path('mare_data.js').write_text('export const offsets="'+base64.b64encode(data.tobytes()).decode()+'",stones='+json.dumps(stone,separators=(',',':'))+'\n')
print(len(stone),data.min(),data.max())
