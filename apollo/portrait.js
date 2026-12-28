import * as T from 'three'

// Anonymous exhibit faces. A single continuous surface carries the eyelids,
// lip line and skin tones, so features follow the contour in profile.
export function portrait(side){
 const vs=[],rgb=[],indices=[],uv=[]
 const n=80,m=68
 const base=new T.Color(side>0?0xb57a62:0x985e48)
 const sq=x=>x*x,gauss=(x,y)=>Math.exp(-sq(x)-sq(y))
 for(let j=0;j<=m;j++){
  // Spend more rows on the eyes and mouth than the covered crown.
  const t=j/m,b=t<.14?-1+t*2.8:t<.85?-.608+(t-.14)*1.37:.3647+(t-.85)*4.23533
  const radius=Math.sqrt(Math.max(0,1-b*b))
  for(let i=0;i<n;i++){
   const u=i/n
   const a=u<.8?(u-.4)*3.3:1.32+(u-.8)*(Math.PI*2-2.64)*5
   const x=radius*Math.sin(a),z=radius*Math.cos(a)
   const X=Math.abs(x),front=T.MathUtils.smoothstep(z,.03,.53)
   const eye=(X-.365-side*.018)/.215
   const lid=.06+.019*eye+.012*side
   const socket=gauss(eye*.77,(b-lid)/.136)
   const brow=gauss(eye*.67,(b-.228+.039*eye*eye)/.049)
   const bridge=gauss(x/.131,(b+.018)/.325)
   const tip=gauss(x/.162,(b+.134)/.092)
   const nostril=gauss((X-.118)/.047,(b+.19)/.025)
   const cheek=gauss((X-.52)/.31,(b+.109)/.204)
   const mouth=b+.413-(.032+.018*side)*sq(x/.301)+.012*Math.cos(20*x)
   const lips=gauss(x/.278,mouth/.063)
   const line=gauss(x/.28,mouth/.017)
   const chin=gauss(x/.39,(b+.674)/.214)
   const jaw=.71+.29*T.MathUtils.smoothstep(b,-.91,-.19)
   const depth=.014*bridge+.015*tip+.009*gauss((X-.135)/.082,(b+.149)/.067)
    +.006*cheek+.003*brow-.006*socket+.005*gauss(eye,(b-lid)/.074)
    +.009*lips-.002*line+.024*chin+.015*gauss(x/.44,(b+.332)/.18)
   vs.push(x*jaw*(.103+side*.003),.137*b,.125*z+front*depth)
   const tone=1-.49*socket-.48*nostril-.33*gauss(x/.23,(b+.211)/.044)
    -.28*T.MathUtils.smoothstep(b,.23,.65)-.32*X**3-.16*chin
   const c=base.clone().multiplyScalar(tone)
   c.g*=1-.22*cheek-.43*lips;c.b*=1-.16*cheek
   c.lerp(new T.Color(0x502d26),Math.min(1,.94*line+.94*brow+.41*nostril))
   const opening=(1-eye*eye)*.034
   if(opening>0&&Math.abs(b-lid)<opening){
    c.setHex(sq(eye+.072*side)+sq((b-lid)/.143)<.172?0x30211d:0x896654)
   }
   c.multiplyScalar(1-.78*gauss(eye*.84,(b-lid-opening)/.022))
   rgb.push(c.r,c.g,c.b);uv.push(u,t)
   const k=j*n+i,l=j*n+(i+1)%n
   if(j)indices.push(k-n,l-n,k,k,l-n,l)
  }
 }
 const g=new T.BufferGeometry()
 for(const [name,data,size] of [['position',vs,3],['color',rgb,3],['uv',uv,2]])
  g.setAttribute(name,new T.Float32BufferAttribute(data,size))
 g.setIndex(indices)
 return g
}
