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
# Low vegetated spits and narrow cuts. Original scenery, no map registration.
shoal=np.full_like(margin,-50.)
for cx,cz,a,b,tilt in [(81,-23,5,18,.29),(87,-5,3.6,8,.37),(99,21,5,13,.12),
                        (74,-54,6,14,-.28),(-96,-15,7,19,-.43),(-111,22,6,14,-.14),
                        (-101,8,2.8,8,.32),(-88,-43,5,11,.36),(-114,55,8,16,.31)]:
    u=x-cx+tilt*(z-cz)
    shore=a*(1-np.hypot(u/a,(z-cz)/b))+1.19*mid+.78*fine+.42*grain
    np.maximum(shoal,shore,out=shoal)
margin=np.maximum(margin,shoal)
water=(margin<0)|((margin<13)&(shoal<.4)&(mid+.38*fine+.21*grain>1.38))
dry=sat(.56+large*.25+mid*.11+fine*.08+grain*.06)
grass=sat((margin-1)*.19)*sat(.64+.4*mid+.31*fine+.22*grain)
bush=sat(.32+fine*.44+grain*.43+micro*.27)*grass
# Irregular groups of overlapping crowns separated by grassy clearings.
canopy=np.zeros_like(grass)
v,u=np.mgrid[-17:18,-17:18].astype('f')
for row,col in rng.integers(18,n-18,(41000,2)):
    if water[row,col] or mid[row,col]+.62*fine[row,col]<-.24:continue
    r=rng.uniform(3,12)
    dome=np.sqrt(sat(1-(u*u+rng.uniform(.6,2)*v*v)/(r*r)))
    patch=canopy[row-17:row+18,col-17:col+18]
    np.maximum(patch,dome*r*rng.uniform(.12,.32),out=patch)
canopy*=sat(margin*.5)*(.94+.08*grain+.06*micro)
bush=sat(.33*bush+.75*canopy)
height=.18*dry+.15*grass+canopy+.22*bush+.032*grain+.017*micro
height[water]=0
# Low sun from image right and slightly above. Trace occlusion on the relief.
shade=height.copy()
for step in range(1,58):
    shade=np.maximum(shade,np.roll(height,(round(step*.26),-step),axis=(0,1))-.048*step)
gain=(1-.56*sat((shade-height)*2.6))*(.73+.58*sat(.43+np.gradient(height,axis=1)*-1.9))
gain*=1+.067*micro
rgba=np.ones((n,n,4),dtype='f')
for i,(sand,olive,deep) in enumerate(zip((183,166,133),(125,128,81),(42,68,43))):
    col=sand+(olive-sand)*sat(.48+.44*dry+.5*grass)
    col+=(deep-col)*sat(.18*grass+.84*bush)
    col=np.where(margin<1.1,sand*.85,col)
    rgba[:,:,i]=np.where(water,[9,25,225][i],np.clip(col*gain,8,235))/255
image=bpy.data.images.new('Wetland',width=n,height=n,alpha=False)
image.pixels.foreach_set(rgba[::-1].flatten())
image.filepath_raw=str(Path('assets/estuary.jpg').resolve())
image.file_format='JPEG'
image.save()

# Near-bank falloff, wind lanes and shelter from the rising sun.
# The channel data share the same orientation as the land painting.
distance=water.astype('f')
for _ in range(42):
    distance=np.minimum(distance+1,np.minimum.reduce([
        np.roll(distance,k,axis=i)+1 for i in (0,1) for k in (-1,1)]))
    distance[~water]=0
rgba[:,:,0]=sat(distance/38)
rgba[:,:,1]=sat(.53+.16*large+.13*mid+.07*fine+.07*grain)
rgba[:,:,2]=sat(.18+.82*sat(distance/10)-.55*sat(shade*2))
rgba[~water,:3]=0
atlas=bpy.data.images.new('Inlets',width=1024,height=1024,alpha=False)
atlas.pixels.foreach_set(rgba.reshape(1024,2,1024,2,4).mean(axis=(1,3))[::-1].flatten())
atlas.filepath_raw=str(Path('assets/inlets.jpg').resolve())
atlas.file_format='JPEG'
atlas.save()
