"""Blender 4.3.2. See ATTENDANT.md for the CC0 mesh credit and source."""
import bmesh,random,math,hashlib,struct,base64,sys
from mathutils import Vector as V,Matrix
from mathutils.bvhtree import BVHTree
from math import sin,cos,pi,exp
from pathlib import Path
src=Path(sys.argv[-1])
assert hashlib.sha256(src.read_bytes()).hexdigest()=='8e761e6624b8f54536409135d1636da63b32486a90d4897f84e121d144f6fb4c'
bm=bmesh.new()
colors={}
def point(pos,c,f=1):
    v=bm.verts.new(pos)
    colors[v]=[int(c[i:i+2],16)*f for i in (0,2,4)]
    return v
def face(*pts):bm.faces.new(pts)
def sat(x):return min(1,max(0,x))
rng=random.Random(716)
cloth='d8d9d3'
tape='b1b3ac'
ink='292622'
skin='ad7657'
# Head turns back towards the steps. Both arms are lowered.
def head(p):
    return Matrix.Rotation(-.28*sat((p[1]+.158)/.065),3,'Y')@Matrix.Rotation(.042,3,'X')@V(p)+V((.021,1.635,.009))
def joint(s):
    return V((.251,.843,.125)) if s>0 else V((-.232,.81,.062))
def transform(i):
    x,y,z=verts[i]
    if y>5.53 and abs(x)<.94:
        side=abs(x)
        c=skin
        if y>7.75 or (y>6.79 and z<-.02) or (side>.68 and z<.85 and y>7.12):c=ink
        if 6.609<y<6.73 and z>1.54 and side<.197:c='97543d'
        if z>.45 and side>.60 and 6.93<y<7.31 and z<.82:c='47332a'
        if side<.25 and z>1.45 and 6.51<y<6.64:c='865442'
        tone=1.04+.07*exp(-((y-7.04)**2/.09))-.23*sat((6.55-y)*2)-.17*sat((y-7.1)*3)
        # Tuck the source mesh's cut shoulder edge under the collar.
        neck=.70+.30*sat((y-5.72)/.36)
        return point(head((x*.111*neck,(y-7.284)*.104,(z-.55)*.105*neck)),c,tone)
    if abs(x)>3.54 and z>1.36 and y<2.83:
        s=1 if x>0 else -1
        off=V((x-s*4.312,y-2.452,z-1.757))
        rot=V((s*.44,-1.11,1.16)).rotation_difference(V((-.035,-1,.17)) if s>0 else V((.18,-1,-.10)))
        # Relax the finger fan, bending the tips toward the palm.
        hand=rot@off*.101
        curl=sat((-hand.y-.044)/.104)
        hand.z*=1-.52*sat((-hand.y-.005)/.072)
        hand.x-=s*.016*curl**2
        return point(joint(s)+hand,skin,.96-.12*curl)
verts=[]
cache={}
for line in src.read_text().splitlines():
    a=line.split()
    if not a:continue
    if a[0]=='v':verts.append(list(map(float,a[1:4])))
    if a[0]=='g' and a[1]!='body':break
    if a[0]=='f':
        ids=[int(f.split('/')[0])-1 for f in a[1:]]
        for i in ids:
            if i not in cache:cache[i]=transform(i)
        if all(cache[i] is not None for i in ids):face(*(cache[i] for i in ids))
# Curved sections of sewn cloth and footwear. Each ring follows the stance.
def shell(n,m,fn):
    last=None
    for j in range(m+1):
        row=[fn(j/m,k*2*pi/n) for k in range(n)]
        if last:
            for k in range(n):face(last[k-1],row[k-1],row[k],last[k])
        last=row
def ball(loc,size,c,frame=V,n=14):
    def ring(t,a):
        b=(t-.5)*3.14
        p=V((cos(a)*cos(b),sin(b),sin(a)*cos(b)))
        return point(frame([loc[i]+size[i]*p[i] for i in range(3)]),c)
    shell(n,7,ring)
for s in [-1,1]:
    ball((s*.034,0,.075),(.013,.012,.013),'dfc9ad',head)
    ball((s*.034,0,.087),(.005,.005,.0019),'302724',head)
    ball((s*.036,.018,.089),(.021,.004,.009),'3b3027',head)
def cap(t,a):
    r=(1-t**2.45)**.45*(1+.015*cos(7*a)*sin(pi*t))
    return point(head((.102*r*cos(a),.041+.094*t-.003*cos(2*a),.001+.127*r*sin(a))),cloth,.81+.14*t-.17*exp(-54*(1-cos(6*a))))
shell(40,16,cap)
# Slightly dropped peak with a rolled edge and shaded underside.
def brim(t,a):
    forward=max(0,sin(a))
    r=.56+.44*sin(t*pi)
    return point(head((.116*r*cos(a),.036-.004*cos(pi*t)-.016*forward**3-.008*cos(a)**2,.026+.154*r*sin(a))),cloth,.71 if t<.45 else 1)
shell(56,10,brim)
def band(t,a):
    return point(head((.097*cos(a),.033+.018*t-.003*cos(2*a),.118*sin(a))),tape if t==0 else cloth)
shell(40,4,band)
def interp(rows,t):
    x=t*(len(rows)-1)
    i=min(int(x),len(rows)-2)
    return [a+(b-a)*(x-i) for a,b in zip(rows[i],rows[i+1])]
def gather(a,t,phase):
    return sin(6*a+t*5+phase)+.55*sin(11*a-t*10)+.4*cos(4*a+t*22)
for s in [-1,1]:
    x,z=s*.148,-s*.048
    ball((x,.029,z+.043),(.064,.029,.145),'272625')
    ball((x,.062,z+.049),(.062,.039,.135),'453d37')
    ball((x,.091,z-.003),(.061,.063,.082),'39322d')
    def leg(t,a):
        y,w,d=interp([(.098,.086,.102),(.14,.09,.098),(.21,.078,.086),(.42,.079,.091),(.485,.088,.097),(.55,.083,.092),(.78,.105,.119),(.92,.096,.108),(.99,.076,.078)],t)
        flex=exp(-((y-.47)/.091)**2)+exp(-((y-.164)/.063)**2)
        wave=sin(89*y+2*cos(a+4*y)+s)+.5*cos(136*y-3*sin(a))
        f=.0035*gather(a,t,s)+flex*.006*wave
        return point(((.148-.055*t)*s+.019*t+(w+f)*cos(a),y,z*(1-t)+.043*sin(t*pi)+(d+f)*sin(a)),cloth,.93+.055*wave*flex-.14*exp(-((y-.113)/.009)**2))
    shell(28,43,leg)
    def arm(t,a):
        p=joint(s)
        x,y,z,r=interp([(p.x,p.y-.018,p.z,.044),(p.x,p.y+.029,p.z,.048),
            (p.x,p.y+.041,p.z,.061),(.263*s+.011,.99,.046,.066),
            (.272*s+.011,1.118,-.015,.062),(.244*s+.022,1.242,-.013,.073),
            (.208*s+.02,1.345,.005,.089),(.178*s+.02,1.401,0,.069),
            (.143*s+.02,1.442,0,.049),(.119*s+.02,1.452,0,.01)],t)
        # Bias folds out of the elbow and bunch fabric over the cuff.
        elbow=exp(-((y-1.112)/.084)**2)
        wrist=exp(-((t-.258)/.082)**2)
        seam=exp(-55*(1-s*cos(a+.18)))
        wrinkle=sin(99*y+3*cos(a)+s)+.52*cos(152*y-4*sin(a))
        gatherWeight=elbow*(.65+.35*sin(a))+wrist
        r+=.0024*gather(a,t,s)+.0045*gatherWeight*wrinkle+.0017*seam
        cuff=exp(-((t-.204)/.015)**2)
        return point((x+cos(a)*r,y-.006*cos(a),z+sin(a)*r*1.13),
                     tape if t<.208 else cloth,.89+.058*gatherWeight*wrinkle-.127*seam-.21*cuff)
    shell(30,64,arm)
    p=joint(s)
    ball((p.x+.046*s,p.y+.011,p.z),(.003,.006,.006),'786959',n=8)
def torso(t,a):
    y,w,d=interp([(.893,.209,.157),(.906,.216,.164),(.947,.209,.155),(1.,.205,.154),(1.04,.201,.151),(1.11,.193,.142),(1.26,.199,.153),(1.36,.214,.139),(1.414,.183,.12),(1.457,.137,.099),(1.474,.085,.082),(1.478,.061,.059)],t)
    crease=sin(y*96+2*sin(3*a)+8*cos(a))+sin(y*56-3*cos(a))
    fold=exp(-((y-1.042)/.092)**2)
    # Radiating tension folds between armhole and tucked waist.
    pull=sin(87*y+9*cos(a))+.55*cos(127*y-13*cos(a))
    drag=exp(-((y-1.215)/.163)**2)*sin(2*a)**2
    f=.006*drag*pull+.003*gather(a,t,0)+.0045*fold*crease
    # Long vertical breaks in the hanging front panels.
    fall=sin(14*a+5*y+sin(7*y))+.45*sin(23*a-3*y)
    f+=.005*fall*sat((1.36-y)*5)
    x=(w+f)*cos(a)
    z=(d+f)*sin(a)
    front=z>0 and abs(x)<.018
    return (.02*t+x,y+.014*cos(a)*sin(t*pi),z+.009*(1-t)+(.005 if front else 0)),tape if front else cloth,.95+.095*drag*pull+.056*crease*fold-.17*exp(-((y-.91)/.007)**2)
shell(48,54,lambda t,a:point(*torso(t,a)))
for j in range(6):
    x,y,z=torso(.16+.145*j,pi/2)[0]
    ball((x,y,z+.002),(.005,.005,.003),'524d45',n=8)
# A flat folded seam through the body of the jacket.
shell(16,28,lambda t,a:point((.02*(.13+.76*t)+.009*cos(a),torso(.13+.76*t,pi/2)[0][1],torso(.13+.76*t,pi/2)[0][2]+.003*sin(a)),tape))
ball((.117,1.35,.137),(.023,.023,.004),'394960')
ball((.117,1.35,.14),(.017,.017,.003),'566678')
# Sew the panels along the same sampled curves as the underlying jacket.
for side in (-1,1):
    for row in range(11):
        new=[]
        for col in range(10):
            t=.492+.104*row/10
            a=pi/2+side*(.175+.515*col/9)
            (x,y,z),_,_=torso(t,a)
            edge=col in (0,9) or row==0
            flap=row>=8
            v=point((x,y,z+(.012 if flap else .007)+.003*sin(col*pi/9)),cloth,.76 if edge or row==7 else 1)
            new.append(v)
            if row and col:
                quad=[prev[-1+col],prev[col],v,new[-2]]
                face(*(quad[::-1] if side>0 else quad))
        prev=new
def neckline(t,a):
    r=.086+.016*(1-t)
    return point((.021+r*cos(a),1.445+.064*t-.012*sin(a),-.006+r*sin(a)),cloth,.84+.13*t)
shell(32,6,neckline)
# Cut-away points and a folded outer edge over each shoulder.
for side in (-1,1):
    def collar(t,a):
        u=.5+.5*cos(a)
        x=.02+side*((.021+.07*u)*(1-t)+(.082+.012*u)*t)
        y=1.496-.009*u-t*(.105-.02*u)
        z=.088-.041*u+.044*t-.008*side*sin(a)+.018*sin(pi*t)
        return point((x,y,z),cloth,.89-.11*side*sin(a)+.05*cos(6*pi*t))
    shell(26,14,collar)
# Shift the pelvis over the weight-bearing leg and counter-tilt the shoulders.
for v in bm.verts:
    x,y,z=v.co
    v.co.x+=.042*sin(pi*sat((y-.13)/1.51))
    v.co.y-=.082*x*sat((y-.76)/.56)
    v.co.z+=.063*sat((y-1.13)/.58)**2
bm.verts.index_update()
bmesh.ops.triangulate(bm,faces=list(bm.faces))
# Reduce unseen topology and flat patches before the shadow bake.
import bpy
swatches=[colors[v] for v in bm.verts]
layer=bm.verts.layers.float_color.new('Dye')
for v in bm.verts:v[layer]=tuple(k/255 for k in swatches[v.index])+(1.,)
mesh=bpy.data.meshes.new('Canvas')
bm.to_mesh(mesh)
bm.free()
obj=bpy.data.objects.new('Attendant',mesh)
bpy.context.collection.objects.link(obj)
mod=obj.modifiers.new('Reduce','DECIMATE')
mod.ratio=.68
bpy.context.view_layer.update()
bm=bmesh.new()
bm.from_object(obj,bpy.context.evaluated_depsgraph_get())
bm.verts.index_update()
layer=bm.verts.layers.float_color['Dye']
colors={v:[k*255 for k in v[layer][:3]] for v in bm.verts}
bm.normal_update()
tree=BVHTree.FromBMesh(bm)
rays=[V([rng.uniform(-1,1) for _ in range(3)]).normalized() for i in range(40)]
raw=bytearray()
for v in bm.verts:
    n=v.normal
    occlusion=0
    for d in rays:
        r=d if d.dot(n)>0 else -d
        dist=tree.ray_cast(v.co+n*.001,r,.19)[3]
        if dist is not None:occlusion+=(1-dist/.19)
    shade=(1-.87*occlusion/len(rays))*(.81+.19*sat(v.co.y*4))
    # Bake partial cover from the overhead light without runtime shadow acne.
    lamp=V((-.151,4.134,1.435))-v.co
    if lamp.dot(n)>0:
        dist=tree.ray_cast(v.co+n*.002,lamp.normalized(),.44)[3]
        if dist is not None:shade*=.79
    # Soften shadows from the fixed scenic lamp over the cap and pockets.
    if v.co.y>1.5:
        shade*=.93 if v.co.z>.042 and v.co.y<1.674 else 1
    if v.co.y<.13: shade*=.88
    rgb=[max(0,min(255,round(c*shade**.52))) for c in colors[v]]
    raw.extend(struct.pack('<hhhBBB',*(round(f*16000) for f in v.co),*rgb))
for f in bm.faces:raw.extend(struct.pack('<HHH',*(v.index for v in f.verts)))
print(len(bm.verts),len(bm.faces))
Path('attendant_data.js').write_text('// Generated with MakeHuman HM08 (CC0). See ATTENDANT.md.\nexport const count='+str(len(bm.verts))+',packed="'+base64.b64encode(raw).decode()+'"\n')
