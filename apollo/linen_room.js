import * as T from 'three'

// Original interpretation of the unseen end of the room. Leave the
// centre open to the existing camera limits. All furnishings are static.
export function linenRoom({box,solid,rod}){
 const trim=0x979fa2,shadow=0x3d4548,paint=0xb6c2bb,linen=0xeee9db
 function pull(x,y,z,vertical=false){
  const points=[[-.068,0],[-.067,-.021],[-.055,-.033],[.055,-.033],[.067,-.021],[.068,0]]
  const path=new T.CatmullRomCurve3(points.map(([a,b])=>new T.Vector3(x+(vertical?0:a),y+(vertical?a:0),z+b)))
  solid(new T.TubeGeometry(path,14,.006,7),trim,0,0,0)
 }
 for(const s of [-1,1]){
  const x=1.594*s
  box(shadow,x,.624,14.366,1.17,.136,.437)
  box(0x63716e,x,1.053,14.35,1.21,.75,.521,.008)
  box(0xfff9e6,x,1.453,14.313,1.247,.05,.614,.014)
  box(trim,x,1.449,14.003,1.22,.021,.008,.004)
  box(0xede8da,x,1.525,14.591,1.244,.11,.041,.008)
  for(const sign of [-1,1]){
   const u=x+sign*.301
   const count=s===sign?3:1
   for(let i=0;i<count;i++){
    const y=.686+.543*(i+.5)/count
    box(paint,u,y,14.078,.594,.543/count-.008,.042,.006)
    pull(u,y+(count===1?.163:.02),14.057)
   }
   box(0xc7cfc6,u,1.327,14.078,.594,.178,.042,.006)
   pull(u,1.33,14.057)
  }
  // Enamel overhead case with a recessed shelf and a rolled lower edge.
  box(shadow,x,2.574,14.572,1.204,.881,.067)
  for(const h of [2.14,2.507,3.01])
   box(paint,x,h,14.438,1.236,.032,.344,.005)
  for(const sign of [-1,1]){
   box(paint,x+sign*.604,2.575,14.435,.026,.864,.331,.004)
   box(0xced1c5,x+sign*.299,2.762,14.268,.591,.478,.03,.006)
   pull(x+sign*.065,2.651,14.252,true)
  }
  box(trim,x,2.116,14.303,1.13,.029,.065,.005)
  box(0xfff7d9,x,2.1,14.29,1.055,.015,.049,.005)
  // Continuous inset return. Tint the narrow pool under the shelf
  // directly on a subdivided surface, avoiding a runtime point light.
  const back=new T.BoxGeometry(1.211,.678,.066,18,18,1)
  const color=[],pos=back.attributes.position
  for(let k=0;k<pos.count;k++){
   const dx=pos.getX(k),dy=pos.getY(k)
   const pool=Math.exp(-3.7*(.34-dy))*(1-.69*(dx/.61)**6)
   const edge=T.MathUtils.smoothstep(.61-Math.abs(dx),0,.094)
   const l=(.73+1.47*pool)*(.61+.39*edge)
   color.push(.86*l,.87*l,.84*l)
  }
  back.setAttribute('color',new T.Float32BufferAttribute(color,3))
  solid(back,0xebe7dd,x,1.808,14.62)
  for(const sign of [-1,1]){
   const edge=x+sign*.592
   box(paint,edge,1.819,14.523,.027,.658,.187,.004)
   box(trim,edge,2.074,14.382,.022,.049,.169,.003)
   box(shadow,edge,2.556,14.63,.034,.948,.078)
  }
  box(0x98978d,x,2.572,14.629,1.202,.888,.079)
  box(shadow,x,1.041,14.626,1.179,.78,.065)
  // Layers curve around a folded edge and settle under the stack above.
  function stack(a,y,z,n,width,depth){
   for(let j=0;j<n;j++){
    const phase=3.9*j+7*a
    const g=new T.BoxGeometry(width,.044,depth,16,4,10)
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
     const u=p.getX(i)*2/width,v=p.getZ(i)*2/depth,h=p.getY(i)/.022
     const wave=.0018*Math.sin(10*u+phase+2*v)+.002*Math.cos(19*u+v)
     const tip=Math.max(0,Math.abs(u)-.86)*.12
     p.setXYZ(i,p.getX(i)-u*h*h*.006,
      p.getY(i)+wave*(1+h*.6)+tip*(.5-.5*h)-.003*h*v*v,
      p.getZ(i)-v*h*h*.014+.004*Math.sin(8*u+phase))
    }
    g.computeVertexNormals()
    solid(g,j%3===1?0xe0e2d8:linen,a+.008*Math.cos(phase),y+.022+j*.042,z,0,.033*Math.sin(phase))
   }
  }
  stack(x-.227*s,1.478,14.31,s>0?2:4,.466,.358)
  stack(x+.292*s,2.157,14.419,s>0?5:3,.448,.25)
  // One linen falls over the polished lip. Follow the edge with a
  // curved section and gather irregularly into the turned hem.
  if(s<0){
   const section=new T.CatmullRomCurve3([[1.485,14.537],[1.485,14.22],
    [1.484,14.024],[1.46,13.978],[1.361,13.971],[1.079,13.948]]
    .map(([y,z])=>new T.Vector3(0,y,z)))
   const cloth=new T.PlaneGeometry(.418,.89,32,36)
   const p=cloth.attributes.position
   for(let i=0;i<p.count;i++){
    const u=p.getX(i)/.209,t=.5-p.getY(i)/.89
    const pt=section.getPointAt(t),drop=T.MathUtils.smoothstep(t,.59,.98)
    const w=Math.sin(11*u+2*t)+.37*Math.sin(22*u-4*t)
    p.setXYZ(i,x+.204-.209*u+.012*t,pt.y+.002*w+drop*(.022*u+.008*w),
     pt.z+drop*.018*w)
   }
   cloth.computeVertexNormals()
   solid(cloth,linen,0,0,0)
  }
  // Lidded paper boxes on the dry shelf, with small label holders.
  for(let i=0;i<(s>0?1:2);i++){
   const a=x-.28*s,y=2.157+i*.133
   box(0x997e5b,a,y+.062,14.411,.431,.123,.251,.006)
   box(0xb99d76,a,y+.115,14.409,.444,.033,.267,.004)
   box(shadow,a,y+.059,14.283,.136,.049,.005)
   box(linen,a,y+.059,14.279,.125,.039,.004)
  }
  if(s>0)for(let j=0;j<3;j++){
   const a=x+s*(.142+j*.142)
   rod(0xc5cdcb,a,1.552,14.423,.054,.146)
   rod(trim,a,1.634,14.423,.057,.018)
   rod(shadow,a,1.65,14.423,.016,.017)
  }
 }
}
