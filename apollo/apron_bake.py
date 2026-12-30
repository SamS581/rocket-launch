"""Original visual relief. Run from apollo with Blender 4.3."""
import numpy as np
from mathutils.bvhtree import BVHTree
from mathutils import Vector
import base64
from pathlib import Path
rng=np.random.default_rng(5953)
n=257
u=np.linspace(-1,1,n)
axis=19*u+28*u**3+97*u**15
x,z=np.meshgrid(axis,axis)
distance=np.hypot(x,z)
def fade(a,b):
    t=np.clip((distance-a)/(b-a),0,1)
    return t*t*(3-2*t)
def band(scale):
    a=axis/scale
    i=np.floor(a).astype(int)
    w=a-i
    w=w*w*(3-2*w)
    i-=i.min()
    r=rng.normal(size=(i.max()+2,)*2)
    r=r[:,i]*(1-w)+r[:,i+1]*w
    return r[i]*(1-w[:,None])+r[i+1]*w[:,None]
sweep=band(9)
chips=band(.54)
deposits=band(2.6)
h=.18*sweep+.07*deposits+.029*chips+.32*band(21)
tint=.85+.075*deposits+.063*chips+.05*sweep
# Broad, interrupted rims. Reduce the relief in sectors of each lip.
for cx,cz,r in [(-23,11,6),(-17,18,3.6),(-42,-13,9),(24,-12,7),
                (7,28,5),(-6,-28,6),(32,21,8)]+list(rng.uniform([-54,-54,.4],[54,54,3.9],(185,3))):
    a=np.arctan2(z-cz,x-cx)
    d=np.hypot(x-cx,z-cz)/r
    d*=1+.064*np.sin(3*a+cz)+.04*np.cos(5*a+cx)+.024*chips
    lip=np.exp(-26*(d-1)**2)*np.clip(.68+.36*np.sin(a*3+cx)+.18*chips,0,1)
    floor=np.maximum(0,1-d*d)**1.55
    h+=r*(.071*lip-.155*floor)
    tint+=.15*lip-.16*floor
# Low overlapping shelves and broken lips beyond the walking patch.
# Broad features read through the grazing projection at standing height.
for cx,cz,r in [(-37,6,13),(-22,-31,11),(19,-32,9),(29,23,11),(-8,42,14)]:
    a=np.arctan2(z-cz,x-cx)
    d=np.hypot(x-cx,z-cz)/r+.038*deposits+.045*np.cos(4*a)
    lip=np.exp(-17*(d-1)**2)*np.clip(.54+.28*np.cos(3*a+cz)+.12*sweep,0,1)
    h+=r*(.049*lip-.071*np.maximum(0,1-d*d)**2)
    tint+=.135*lip-.09*np.maximum(0,1-d)
mask=fade(10.8,16)*(1-fade(72,115))
# Uneven dust infill. Let a few broken rim arcs emerge through
# broad low sheets instead of stacking every depression at full depth.
sky_state=rng.bit_generator.state
fill=np.clip(.61+.28*band(6)+.11*band(2.1),.08,.96)
h*=mask*(.39-.26*fill)
tint=1+(tint-1)*(.93-.53*fill)
# Sinuous ledges follow the edge of each sheet.
edge=np.exp(-((fill-.38)/.13)**2)
h+=mask*edge*(.069+.024*deposits)
tint+=.075*edge
rng.bit_generator.state=sky_state
# Staggered, partly buried arcs on the distant plain. Preserve the
# walking patch and let gaps expose a second, more subdued bank.
outer=fade(21,26)*(1-fade(83,121))
far=fade(33,62)*(1-fade(87,125))
h+=far*(.55*band(19)+.18*band(8)+.05*band(3)+.22)
shelf=np.zeros_like(h)
for cx,cz,r,aspect in [(-42,13,15,.91),(-20,-40,12,1.24),(30,-31,14,.84),
                       (41,12,13,1.1),(4,41,11,.82),(-33,46,18,1.12),
                       (-74,-17,22,.89),(25,-67,21,1.18),(51,56,23,.93)]:
    a=np.arctan2(z-cz,(x-cx)*aspect)
    d=np.hypot((x-cx)*aspect,z-cz)/r+.022*deposits+.061*np.sin(3*a+cz)
    crest=np.clip(.76+.32*np.sin(4*a+cx)+.17*sweep,.16,1.18)
    ridge=np.exp(-np.square((d-1)/np.where(d<1,.19,.34)))
    shelf+=r*(.024*crest*ridge-.041*np.maximum(0,1-d*d)**2)
    tint+=outer*(.12*ridge*crest-.16*np.clip(1-d,0,1))
# Broken patches of small raised margins in the middle ground.
for i in range(68):
    ang=rng.uniform(-np.pi,np.pi)
    radius=rng.uniform(24,43)
    size=rng.uniform(1.3,4.6)
    d=np.hypot(x-radius*np.cos(ang),z-radius*np.sin(ang))/size+.082*chips
    shelf+=size*(.042*np.exp(-15*(d-1)**2)-.099*np.maximum(0,1-d*d))
h+=outer*(shelf+.043*deposits+.015*chips)
# Interlocking shallow hollows between the close field and far banks.
# Break their outlines with the same deposition field as the older rims.
# Heights are original scenic estimates, independent of geographic location.
zone=fade(11,16)*(1-fade(42,58))
plain=band(5.7)
h*=1-zone*np.clip(.42+.21*plain,.07,.76)
for cx,cz,r,angle in [(-21,8,5.9,.37),(-28,-4,8,-.47),(-19,22,4.7,1.1),
                       (6,22,6.7,-.2),(18,7,6.3,.6),(21,-12,8.7,1.7),
                       (2,-22,9,.7),(-13,-17,5,.12),(-34,18,8.2,-.8)]:
    u,v=(x-cx)/r,(z-cz)/r
    a,b=u*np.cos(angle)+v*np.sin(angle),v*np.cos(angle)-u*np.sin(angle)
    d=np.hypot(a,1.23*b)+.032*deposits+.011*chips
    wall=np.exp(-((d-1)/np.where(d<1,.19,.44))**2)
    crest=np.clip(.62+.46*a-.29*b+.26*plain+.16*deposits,.07,1.15)
    bowl=np.maximum(0,1-d*d)**1.55
    h+=zone*r*(.029*wall*crest-.065*bowl)
    tint+=zone*(.14*crest*wall-.13*bowl)
# Preserve directional contrast beyond the high resolution light map.
dz,dx=np.gradient(h,axis,axis)
tint*=1+outer*np.clip(2.6*dx-.31*dz,-.53,.24)
vertices=np.stack([x,h,z],axis=-1).reshape(-1,3)
faces=[(i,i+n,i+n+1,i+1) for i in range(n*(n-1)) if i%n<n-1]
tree=BVHTree.FromPolygons(vertices,faces)
sun=Vector((-31,7.8,3.6)).normalized()
shadow=np.ones(n*n)
for i,p in enumerate(vertices):
    if not mask.flat[i]:continue
    if tree.ray_cast(Vector(p)+Vector((0,.012,0)),sun,14)[0] is not None:
        shadow[i]=.58
tone=1+mask*(np.clip(tint,.46,1.22)*shadow.reshape(n,n)-1)
data=np.stack([np.round(h*1000),np.round(tone*1000)],axis=-1).astype('<i2')
Path('apron_data.js').write_text('// Generated by apron_bake.py\nexport const layers="'+base64.b64encode(data).decode()+'"\n')
