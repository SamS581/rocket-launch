"""Bake an original compressed wetland backdrop with Blender's image API."""
import bpy, numpy as np
from pathlib import Path
rng=np.random.default_rng(39961)
n=2048
def noise(k):
    # Smooth value field, independent sampling on either axis.
    u=np.arange(n,dtype=np.float32)*k/n
    a=u.astype(np.int32)
    t=(u-a).astype(np.float32)
    t=t*t*(3-2*t)
    values=rng.standard_normal((k+1,k+1),dtype=np.float32)
    lines=values[a]*(1-t[:,None])+values[a+1]*t[:,None]
    return lines[:,a]*(1-t)+lines[:,a+1]*t
def sat(x):return np.clip(x,0,1)
z,x=np.ogrid[-256:256:2048j,-256:256:2048j]
x=x.astype('f');z=z.astype('f')
large=noise(13)
mid=noise(47)
fine=noise(152)
grain=noise(640)
micro=noise(1410)
warp=large*5+mid*2.1+fine*.73+grain*.25
# Three scenic strips with tidal pools along their margins.
east=abs(x-87-14*np.sin(z*.033)-warp)-16
west=abs(x+105+19*np.sin(z*.037)+warp)-23
margin=np.minimum(np.minimum(east,west),159-x+warp)
water=(margin<0)|((margin<13)&(mid+.38*fine+.21*grain>1.38))
dry=sat(.56+large*.25+mid*.11+fine*.08+grain*.06)
grass=sat((margin-1)*.19)*sat(.64+.4*mid+.31*fine+.22*grain)
bush=sat(.32+fine*.44+grain*.43+micro*.27)*grass
height=.2*dry+.23*grass+1.56*bush+.08*grain+.035*micro
height[water]=0
# Low sun from image right and slightly above. Trace occlusion on the relief.
shade=height.copy()
for step in range(1,35):
    shade=np.maximum(shade,np.roll(height,(round(step*.26),-step),axis=(0,1))-.048*step)
gain=(1-.56*sat((shade-height)*2.6))*(.73+.58*sat(.43+np.gradient(height,axis=1)*-1.9))
gain*=1+.067*micro
rgba=np.ones((n,n,4),dtype='f')
for i,(sand,olive,deep) in enumerate(zip((183,166,133),(101,109,74),(35,59,49))):
    col=sand+(olive-sand)*sat(.34+.7*dry+.54*grass)
    col+=(deep-col)*sat(.55*grass+.76*bush)
    col=np.where(margin<1.1,sand*.85,col)
    rgba[:,:,i]=np.where(water,[9,25,225][i],np.clip(col*gain,8,235))/255
image=bpy.data.images.new('Wetland',width=n,height=n,alpha=False)
image.pixels.foreach_set(rgba[::-1].flatten())
image.filepath_raw=str(Path('assets/estuary.jpg').resolve())
image.file_format='JPEG'
image.save()
