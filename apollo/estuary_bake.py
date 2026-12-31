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
# A broad inland sound with projecting marsh fingers, a narrower
# barrier strip and a gently bowed Atlantic beach. Interpretive scale.
coast=117+8*np.sin(z*.023)+.28*large+.19*mid+.06*fine
dune=coast-x
creek=abs(x-84-8*np.sin(z*.038)-warp*.56)-18+3*np.cos(.032*z)
inland=-x-74-9*np.sin(.046*z)+warp*.65
west=np.maximum(-inland,-x-185+warp+21*np.cos(.024*z))
creek=np.maximum(creek,10+.45*mid-dune)
west=np.maximum(west,abs(z)-197+.9*warp)
margin=np.minimum(np.minimum(creek,west),dune)
# Low vegetated spits and narrow cuts. Original scenery, no map registration.
shoal=np.full_like(margin,-50.)
for cx,cz,a,b,tilt in [(81,-23,5,18,.29),(87,-5,3.6,8,.37),(99,21,5,13,.12),
                        (74,-54,6,14,-.28),(-96,-15,7,19,-.43),(-111,22,6,14,-.14),
                        (-137,14,4,29,.42),(-129,27,6,9,-.19),(-140,0,4,9,.17),(-146,-24,4,15,.32),(-114,-45,7,24,-.63),(-101,8,2.8,8,.32),(-88,-43,5,11,.36),(-114,55,8,16,.31)]:
    u=x-cx+tilt*(z-cz)
    shore=a*(1-np.hypot(u/a,(z-cz)/b))+1.19*mid+.78*fine+.42*grain
    np.maximum(shoal,shore,out=shoal)
margin=np.maximum(margin,shoal)
water=(dune<0)|(margin<0)|((dune>10)&((margin<13)&(shoal<.4)&(mid+.38*fine+.21*grain>1.38)))
beach=sat((8+.68*large+.38*mid-dune)/2)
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
canopy*=(1-beach)*sat(margin*.5)*(.94+.08*grain+.06*micro)
bush=sat(.33*bush+.75*canopy)
height=.18*dry+.15*grass+canopy+.22*bush+.032*grain+.017*micro
# Parallel hummocks and their lee shadows on the strand.
height=height*(1-beach)+beach*(.04+.045*sat(dune)+.43*np.exp(-((dune-5.6-.6*mid)/1.26)**2)+.028*fine)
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
    col=col*(1-beach)+beach*sand*(.68+.46*sat(dune*.39)+.05*grain)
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
