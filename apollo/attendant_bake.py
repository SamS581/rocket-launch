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
cloth='ceccb9'
tape='9d9989'
ink='292622'
skin='ad7657'
# Head turns back towards the steps. Both arms are lowered.
def head(p):
    return Matrix.Rotation(-.315,3,'Y')@Matrix.Rotation(-.073,3,'X')@V(p)+V((.021,1.635,.009))
def joint(s):
    return V((.231,1.006,.126)) if s>0 else V((-.232,.81,.062))
def transform(i):
    x,y,z=verts[i]
    if y>5.53 and abs(x)<.94:
        side=abs(x)
        c=skin
        if y>7.75 or (y>6.79 and z<-.02) or (side>.68 and z<.85 and y>7.12):c=ink
        if 6.609<y<6.73 and z>1.54 and side<.197:c='97543d'
        tone=1.11+.07*exp(-((y-7.04)**2/.09))-.23*sat((6.55-y)*2)
        return point(head((x*.111,(y-7.284)*.104,(z-.55)*.105)),c,tone)
    if abs(x)>3.54 and z>1.36 and y<2.83:
        s=1 if x>0 else -1
        off=V((x-s*4.312,y-2.452,z-1.757))
        rot=V((s*.44,-1.11,1.16)).rotation_difference(V((-.21,-1,-.26)) if s>0 else V((.18,-1,-.10)))
        return point(joint(s)+rot@off*.096,skin)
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
    r=(1-t**4)**.45*(1+.015*cos(7*a)*sin(pi*t))
    return point(head((.096*r*cos(a),.041+.081*t-.003*cos(2*a),.001+.117*r*sin(a))),cloth,.86+.12*t)
shell(40,16,cap)
ball((0,.046,.105),(.093,.007,.083),'bcbba9',head,32)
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
        y,w,d=interp([(.098,.086,.102),(.14,.09,.098),(.21,.078,.086),(.42,.079,.091),(.485,.088,.097),(.55,.083,.092),(.78,.105,.119),(.92,.109,.136),(1.,.092,.11)],t)
        flex=exp(-((y-.47)/.091)**2)+exp(-((y-.164)/.063)**2)
        wave=sin(89*y+2*cos(a+4*y)+s)+.5*cos(136*y-3*sin(a))
        f=.0035*gather(a,t,s)+flex*.006*wave
        return point(((.148-.055*t)*s+.019*t+(w+f)*cos(a),y,z*(1-t)+.043*sin(t*pi)+(d+f)*sin(a)),cloth,.93+.055*wave*flex-.14*exp(-((y-.113)/.009)**2))
    shell(28,43,leg)
    def arm(t,a):
        p=joint(s)
        x,y,z,r=interp([(p.x,p.y-.012,p.z,.048),(p.x,p.y+.039,p.z,.056),(.295 if s>0 else -.259,1.078 if s>0 else .969,.086 if s>0 else .029,.069),(.353 if s>0 else -.259,1.144,.018,.068),(.298 if s>0 else -.234,1.22,-.018,.079),(.205*s+.019,1.366,.004,.085),(.184*s+.021,1.422,0,.073),(.14*s+.021,1.455,0,.01)],t)
        pinch=exp(-((t-.406)/.14)**2)+.8*exp(-((t-.16)/.073)**2)
        crease=sin(72*t+2*sin(a+11*t))+cos(48*t+2*cos(a))
        r+=.003*gather(a,t,s)+.004*pinch*crease
        tilt=.82*(1-sat((t-.29)*5)) if s>0 else 0
        return point((x+cos(a)*r*cos(tilt),y-cos(a)*r*sin(tilt),z+sin(a)*r*1.08),tape if t<.12 else cloth,.94+.062*pinch*crease)
    shell(24,38,arm)
def torso(t,a):
    y,w,d=interp([(.858,.123,.098),(.942,.195,.136),(.97,.181,.128),(1.,.183,.133),(1.04,.196,.141),(1.11,.177,.131),(1.26,.199,.153),(1.36,.214,.139),(1.414,.213,.123),(1.457,.174,.09),(1.474,.085,.082),(1.478,.061,.059)],t)
    crease=sin(y*96+2*sin(3*a)+8*cos(a))+sin(y*56-3*cos(a))
    fold=exp(-((y-1.042)/.092)**2)
    f=.003*gather(a,t,0)+.0045*fold*crease
    x=(w+f)*cos(a)
    z=(d+f)*sin(a)
    front=z>0 and abs(x)<.018
    return (.02*t+x,y+.014*cos(a)*sin(t*pi),z+.009*(1-t)+(.005 if front else 0)),tape if front else cloth,.95+.056*crease*fold-.19*exp(-((y-.966)/.018)**2)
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
    r=.078+.014*(1-t)
    return point((.021+r*cos(a),1.453+.046*t-.012*sin(a),.012+r*sin(a)),cloth,.84+.13*t)
shell(32,6,neckline)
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
mod.ratio=.59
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
    lamp=V((-1.14,4.14,.88))-v.co
    if lamp.dot(n)>0:
        dist=tree.ray_cast(v.co+n*.002,lamp.normalized(),.44)[3]
        if dist is not None:shade*=.69
    # Soften shadows from the fixed scenic lamp over the cap and pockets.
    if v.co.y>1.5:
        shade*=.93 if v.co.z>.042 and v.co.y<1.674 else 1
    if v.co.y<.13: shade*=.88
    rgb=[max(0,min(255,round(c*shade**.52))) for c in colors[v]]
    raw.extend(struct.pack('<hhhBBB',*(round(f*16000) for f in v.co),*rgb))
for f in bm.faces:raw.extend(struct.pack('<HHH',*(v.index for v in f.verts)))
print(len(bm.verts),len(bm.faces))
Path('attendant_data.js').write_text('// Generated with MakeHuman HM08 (CC0). See ATTENDANT.md.\nexport const count='+str(len(bm.verts))+',packed="'+base64.b64encode(raw).decode()+'"\n')
