"""Anonymous seated adult. MakeHuman HM08 CC0, source in ATTENDANT.md."""
import bmesh,sys,hashlib,struct,base64
from pathlib import Path
from math import exp
src=Path(sys.argv[-1])
assert hashlib.sha256(src.read_bytes()).hexdigest()=='8e761e6624b8f54536409135d1636da63b32486a90d4897f84e121d144f6fb4c'
mesh=bmesh.new()
vertices=[]
pigment={}
for line in src.read_text().splitlines():
    row=line.split()
    if not row:continue
    if row[0]=='g' and row[1]!='body':break
    if row[0]=='v':
        x,y,z=map(float,row[1:])
        if y<5.58 or abs(x)>.94:
            vertices.append(None)
            continue
        side=abs(x)
        jaw=exp(-((y-6.52)/.43)**2)
        # Broader jaw and slightly asymmetric brow. No photographic sampling.
        v=mesh.verts.new((.111*x*(1+.12*jaw),.11*(y-7.28)+.001*x,.109*(z-.55)+.014+.006*jaw))
        vertices.append(v)
        lip=exp(-((y-6.665)/.072)**2-(side/.22)**4) if z>1.49 else 0
        cheek=exp(-((y-7.02)/.21)**2-((side-.43)/.22)**2)
        orbit=exp(-((y-7.307)/.109)**2-((side-.31)/.24)**2)
        shade=1-.15*jaw-.22*orbit-.17*max(0,min(1,(6.48-y)*2))
        pigment[v]=((196+13*cheek-20*lip)*shade,(136-43*lip)*shade,(102-26*lip)*shade)
    if row[0]=='f':
        face=[vertices[int(p.split('/')[0])-1] for p in row[1:]]
        if None not in face:mesh.faces.new(face)
bmesh.ops.triangulate(mesh,faces=list(mesh.faces))
mesh.verts.index_update()
raw=bytearray()
for v in mesh.verts:
    raw.extend(struct.pack('<hhhBBB',*(round(x*16000) for x in v.co),*(round(c) for c in pigment[v])))
for f in mesh.faces:
    raw.extend(struct.pack('<HHH',*(v.index for v in f.verts)))
Path('sitter_skin.js').write_text('// MakeHuman HM08 CC0 derivative, see ATTENDANT.md\nexport const skin=['+str(len(mesh.verts))+',"'+base64.b64encode(raw).decode()+'"]\n')
