"""Blender 4.3.2. See ATTENDANT.md for the CC0 mesh credit and source."""
import bmesh,random,math,hashlib,struct,base64,sys
from mathutils import Vector as V,Matrix
from mathutils.bvhtree import BVHTree
from math import sin,cos,pi,exp
from pathlib import Path
src=Path(sys.argv[-1])
assert hashlib.sha256(src.read_bytes()).hexdigest()=='8e761e6624b8f54536409135d1636da63b32486a90d4897f84e121d144f6fb4c'
def point(pos,c,f=1):
    v=bm.verts.new(pos)
    colors[v]=[int(c[i:i+2],16)*f for i in (0,2,4)]
    return v
def face(*pts):bm.faces.new(pts)
def sat(x):return min(1,max(0,x))
rng=random.Random(716)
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
def interp(rows,t):
    x=t*(len(rows)-1)
    i=min(int(x),len(rows)-2)
    return [a+(b-a)*(x-i) for a,b in zip(rows[i],rows[i+1])]
# Separate patterns for three anonymous figures, using Y up and +Z forward.
def tube(path,radii,c,n=12,fold=0):
    pts=[V(p) for p in path]
    prev=None
    for i,p in enumerate(pts):
        d=(pts[min(i+1,len(pts)-1)]-pts[max(0,i-1)]).normalized()
        if prev is None:x=d.orthogonal().normalized()
        else:x=(x-d*x.dot(d)).normalized()
        z=x.cross(d)
        row=[]
        for k in range(n):
            a=2*pi*k/n
            f=fold*(sin(5*a+.54*i)+.76*cos(3*a-1.8*i)+.41*sin(7*a+3*i))
            r=radii[i]*(1+f)
            row.append(point(p+(x*cos(a)+z*sin(a))*r,c,1+f*.85))
        if prev:
            for j in range(n):face(prev[j-1],row[j-1],row[j],prev[j])
        prev=row

def cord(path,c,r=.005):tube(path,[r]*len(path),c,8)

def panel(a,b,c,d,color):
    vs=[point(p,color) for p in (a,b,c,d)]
    if (V(b)-V(a)).cross(V(c)-V(a)).z<0:vs.reverse()
    face(*vs)

def box(x,y,z,w,h,d,c):
    for v in bmesh.ops.create_cube(bm,size=1)['verts']:
        v.co=V((x+w*v.co.x,y+h*v.co.y,z+d*v.co.z))
        colors[v]=[int(c[i:i+2],16) for i in (0,2,4)]

def anatomy(role,head,wrists,skin,hair):
    def transform(i):
        x,y,z=verts[i]
        if y>5.55 and abs(x)<.93:
            jaw=sat((6.95-y)*2)
            breadth=[1.05,.94,1.02][role]+jaw*[.09,-.035,.04][role]
            dye=skin
            if y>7.86 or (y>6.8 and z<-.03) or (abs(x)>.68 and z<.84 and y>7.07):dye=hair
            if 6.61<y<6.74 and z>1.54 and abs(x)<.19:dye=['764537','864634','a56556'][role]
            return point(head((x*.108*breadth,(y-7.284)*[.102,.108,.099][role],(z-.55)*.103)),dye,1.09-.18*jaw)
        if abs(x)>3.54 and z>1.36 and y<2.83:
            s=1 if x>0 else -1
            pos,aim=wrists[s]
            rot=V((s*.44,-1.11,1.16)).rotation_difference(V(aim))
            return point(V(pos)+rot@V((x-s*4.312,y-2.452,z-1.757))*.094,skin)
    cache={}
    for ids in polys:
        for i in ids:
            if i not in cache:cache[i]=transform(i)
        if all(cache[i] is not None for i in ids):face(*(cache[i] for i in ids))
    for s in (-1,1):
        ball((s*.034,0,.075),(.013,.012,.013),'cfbda7',head)
        ball((s*.034,0,.087),(.005,.005,.002),'352820',head)
        ball((s*.036,.019,.089),(.021,.004,.009),hair,head)
    # Swept hairline and side part.
    def crown(t,a):
        base=-.018+.087*max(0,sin(a))+.013*cos(3*a+role)
        b=base+t*(pi/2-base)
        r=cos(b)*(1+.035*sin(15*a+3*t)+.08*cos(a+role))
        return point(head((.092*r*cos(a),base*(1-sin(t*pi/2))+(.111+.002*role)*sin(t*pi/2),-.012+.107*r*sin(a))),hair,.9+.16*sin(11*a+5*t))
    shell(32,12,crown)
    if role==0:
        for s in (-1,1):
            ball((s*.041,0,.099),(.041,.024,.008),'202024',head)
            cord([head((s*.083,0,z)) for z in [.101,.066,.008]],'342625',.003)
        cord([head((s*.014,0,.104)) for s in [-1,1]],'392820',.004)

verts=[];polys=[]
for line in src.read_text().splitlines():
    a=line.split()
    if not a:continue
    if a[0]=='v':verts.append(list(map(float,a[1:4])))
    if a[0]=='g' and a[1]!='body':break
    if a[0]=='f':polys.append([int(f.split('/')[0])-1 for f in a[1:]])

def spectator(role):
    suit,photo=role==0,role==1
    skin=['a06b4d','b87c55','c48b69'][role]
    hair=['51463c','2b241d','593e32'][role]
    shirt=['66584d','b79667','c0ced0'][role]
    pants=['4a423c','39393c','393334'][role]
    shift=[-.036,.032,.05][role]
    width=[1.06,.96,1][role]
    def head(p):
        turn=Matrix.Rotation([-.34,.01,.24][role],3,'Y')
        return turn@Matrix.Rotation([.06,-.035,-.08][role],3,'X')@V(p)+V((shift,1.632,.052 if photo else .016))
    wrists={}
    for s in [-1,1]:
        if suit:wrists[s]=((s*.066,1.006+s*.036,.199),(-s,-.5,.14))
        elif photo:wrists[s]=((shift+.111*s,1.531,.20),(-s*.44,1,.18))
        else:wrists[s]=((-.106*s,1.221+.046*s,.185),(-s,.12,-.51))
    anatomy(role,head,wrists,skin,hair)
    for s in [-1,1]:
        foot=s*[.117,.198,.135][role]
        step=s*[.058,-.091,.078][role]
        ball((foot,.027,step+.046),(.065,.027,.15),'1d1916')
        ball((foot,.066,step+.048),(.063,.042,.136),'352c23')
        def leg(t,a):
            y,w,d=interp([(.072,.081,.105),(.132,.085,.104),(.21,.08,.086),(.398,.079,.09),(.486,.084,.094),(.548,.083,.092),(.78,.105,.12),(.975,.106,.126)],t)
            f=sin(5*a+3*t)*.003+.005*sin(78*y+3*cos(a)+role)*(exp(-((y-.47)/.08)**2)+exp(-((y-.146)/.081)**2))
            return point((foot*(1-t)+(.092*s+shift*.39)*t+(w+f)*cos(a),y,step*(1-t)+.049*sin(pi*t)+(d+f)*sin(a)),pants,.95+f*9)
        shell(20,30,leg)
    def cloth(t,a):
        y,w,d=interp([(.78 if suit else .94,.209,.155),(.94,.201,.141),(.999,.191,.129),(1.05,.20,.143),(1.18,.189,.137),(1.34,.21,.154),(1.418,.207,.13),(1.46,.162,.091),(1.485,.067,.063)],t)
        f=.004*cos(7*a+t*4)+.004*sin(85*y+4*sin(a)+role)*exp(-((y-1.04)/.096)**2)
        # Bias creases from raised arms and compressed shirttails.
        pull=sin(47*y+7*cos(a)+role)+.54*sin(94*y+9*cos(a))
        f+=.005*pull*exp(-((y-1.135)/.138)**2)+.003*cos(13*a+9*t)
        return V((shift*(.39+.61*t)+(w+f)*width*cos(a),y,(d+f)*sin(a))),f
    def jacket(t,a):
        p,f=cloth(t,a)
        return point(p,shirt,.96+f*13)
    shell(48,41,jacket)
    if not suit:
        def seam(a,lo,hi,c,r):
            cord([cloth(lo+(hi-lo)*j/24,a)[0]+V((0,0,.003)) for j in range(25)],c,r)
        if not photo:
            for k in range(-8,9):
                seam(pi/2+.153*k,.092,.86,'495e68',.0024)
        for s in [-1,1]:
            seam(pi/2+s*.081,.1,.837,'816748' if photo else '899ca0',.0022)
        # A folded pocket lip follows the curved front.
        cord([cloth(.613,.82+j*.05)[0]+V((0,0,.006)) for j in range(11)],shirt,.006)
        for a in [.82,1.32]:
            seam(a,.456,.611,shirt,.003)
    shell(24,4,lambda t,a:point((shift+.084*cos(a),1.445+.056*t,.079*sin(a)),shirt))
    if not suit:
        shell(28,4,lambda t,a:point((shift*.4+.204*cos(a),.92+.047*t,.146*sin(a)),'332823'))
        box(shift*.4,.946,.148,.052,.034,.008,'9f9379')
    for s in [-1,1]:
        neck=shift+s*.071
        panel((neck,1.491,.06),(shift,1.454,.105),(neck,1.373,.153),(neck+s*.032,1.439,.101),'ded6c6' if suit else shirt)
        if suit:
            panel((shift,1.146,.152),(neck,1.4,.162),(neck,1.47,.111),(shift,1.466,.115),'e3dac5')
            panel((shift,1.146,.165),(shift+s*.137,1.384,.15),(neck+s*.028,1.447,.125),(shift+s*.046,1.395,.163),'77685b')
        shoulder=V((shift+s*.174*width,1.394,.008))
        elbow=V((s*.25+shift,1.118,.064) if suit else (s*.281+shift,1.324,.247) if photo else (s*.25+shift,1.105,.105))
        wrist=V(wrists[s][0])
        path=[];rads=[]
        for j in range(18):
            t=j/17
            p=shoulder.lerp(elbow,t)
            if j<3:p.y+=.041*(1-j/3)
            path.append(p)
            rads.append(.083-.018*t-.043*exp(-(j/1.3)**2))
        if not suit:
            tube(path[:12],rads[:12],shirt,18,.035)
            tube(path[10:13],[.078,.08,.076],shirt,18,.01)
            path=path[10:];rads=[.056]*len(path)
        # Continuous rounded bend, with forearm muscle tapering into wrist.
        start=path[-7]
        end=elbow.lerp(wrist,.33)
        path=path[:-7]
        rads=rads[:-7]
        for j in range(12):
            t=j/11
            path.append(start.lerp(elbow,t).lerp(elbow.lerp(end,t),t))
            rads.append(.066 if suit else .052+.004*cos(pi*t))
        for j in range(1,15):
            t=j/14
            path.append(end.lerp(wrist,t))
            rads.append(.066-.018*t if suit else .048+.006*sin(pi*t)-.018*t)
        tube(path,rads,shirt if suit else skin,20,.052 if suit else .002)
        if suit:tube([wrist,wrist.lerp(elbow,.07)],[.047,.048],'dcd6c9')
        if photo:
            cord([(neck,1.47,.071),(shift+.171*s,1.28,.132),(shift+.139*s,1.246,.198),(shift+.109*s,1.47,.194),(shift+.097*s,1.629,.226)],'493e31',.009)
    if suit:
        cord([(shift,1.45,.129),(shift,1.385,.175),(shift,1.19,.166)],'252632',.021)
        for y in [1.05,1.148]:ball((shift*.75,y,.146),(.011,.011,.007),'26201c')
    else:
        for t in [.25,.39,.53,.67,.76]:
            p=V(jacket(t,pi/2).co)
            ball(p,(.005,.005,.009),'d7cdaf',n=7)
    if photo:
        box(shift,1.625,.212,.179,.105,.075,'272321')
        box(shift,1.666,.214,.18,.019,.079,'9d9993')
        box(shift+.025,1.684,.198,.053,.024,.043,'302e2a')
        box(shift,1.576,.216,.175,.009,.077,'aca596')
        for s in [-1,1]:
            ball((shift+s*.063,1.678,.212),(.016,.009,.017),'98958b')
        # Stepped profile, inset blue glass and two reflected light spots.
        for z,end,c,r in [(.247,.265,'988f7e',.048),(.263,.302,'232222',.045),
                          (.300,.309,'a8a69e',.046),(.307,.342,'15171c',.042)]:
            tube([(shift,1.617,z),(shift,1.617,end),(shift,1.617,end+.001)],[r,r,r-.007],c,24)
        ball((shift,1.617,.333),(.036,.036,.009),'344b60')
        ball((shift-.009,1.626,.341),(.017,.014,.002),'101726')
        ball((shift-.014,1.633,.344),(.008,.004,.001),'c8d8d8',n=9)
        ball((shift+.014,1.609,.344),(.004,.003,.001),'669198',n=8)

# Bake separately so each figure has an independent local shadow direction.
import bpy
parts=[]
for role in range(3):
    bm=bmesh.new()
    colors={}
    spectator(role)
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
    mod.ratio=[.39,.39,.39][role]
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
        lamp=V([(-.14,4.14,.96),(-.88,4.14,1.37),(-.77,4.14,1.51)][role])-v.co
        if lamp.dot(n)>0:
            dist=tree.ray_cast(v.co+n*.002,lamp.normalized(),.44)[3]
            if dist is not None:shade*=.69
        # Soften shadows from the fixed scenic lamp over clothing folds.
        if v.co.y>1.5:
            shade*=.93 if v.co.z>.042 and v.co.y<1.674 else 1
        if v.co.y<.13: shade*=.88
        rgb=[max(0,min(255,round(c*shade**.52))) for c in colors[v]]
        raw.extend(struct.pack('<hhhBBB',*(round(f*16000) for f in v.co),*rgb))
    for f in bm.faces:raw.extend(struct.pack('<HHH',*(v.index for v in f.verts)))
    print(len(bm.verts),len(bm.faces))
    parts.append([len(bm.verts),base64.b64encode(raw).decode()])
    bm.free()
    bpy.data.objects.remove(obj,do_unlink=True)
import json
Path('crowd_data.js').write_text('// Derived from MakeHuman HM08 (CC0), see GROUP.md.\nexport const figures='+json.dumps(parts)+'\n')
