import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Scenic continuation of the deep shade and pale framing in S69-39956.
// The return wings and length of the drive are invented for oblique views.
export function court(room,courtyard){
 let seed=39956
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const parts=[]
 const tint=new T.Color()
 function slab(x,y,z,w,h,d,color,top=1){
  const g=new T.BoxGeometry(w,h,d)
  g.translate(x,y,z)
  const p=g.attributes.position,n=g.attributes.normal,c=[]
  tint.setHex(color)
  for(let j=0;j<p.count;j++){
   const v=.5+.5*Math.abs(n.getX(j))+.32*n.getY(j)
   const l=v*(p.getY(j)>y?top:.73)
   c.push(tint.r*l,tint.g*l,tint.b*l)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  parts.push(g)
 }
 // Original extension of the recessed glazing and thin fascia in
 // KSC-69P-558. Positions are theatrical, within the existing court.
 function gallery(s){
  const bay=(x,y,z,w,h,d,c,f)=>slab(s*x,y,z,w,h,d,c,f)
  // Staggered low skyline beyond the shrubs. Keep a gap to the dawn sky.
  const center=s>0?-9.3:7.6
  const base=s>0?29:31
  bay(base,1.89,center,3.12,3.8,13.36,0x28334a)
  bay(base-1.69,3.82,center,.93,.14,13.7,0x777987)
  bay(base-1.59,2.19,center,.09,1.48,13.3,0x121e30)
  for(let j=-5;j<=5;j++){
   const z=center+j*1.2
   bay(base-1.66,2.19,z,.07,1.29,1.15,(j+s)%4===0?0x645953:0x253a50)
   bay(base-1.74,2.19,z+.59,.24,1.52,.067,0x758094)
  }
  for(let j=-1;j<=1;j++){
   const z=center+4.4*j
   bay(base-2.27,1.61,z,.16,3.22,.16,0x6c7782)
   bay(base-2.1,3.2,z,1.09,.14,4.4,0x596276)
  }
  const sill=0x66717c, frame=0x465566, shade=0x101b28
  // Clear the lower two bays for a recessed lobby behind the arcade.
  bay(13.4,5.98,9.46,3.8,5.82,15.6,0x263448)
  bay(13.4,1.53,13.32,3.8,3.16,7.88,0x233143)
  bay(14.85,1.53,5.52,.9,3.15,7.72,0x142233)
  bay(13.1,1.54,1.69,3.2,3.14,.13,0x27364a)
  bay(12.97,-.016,5.45,5.86,.114,7.84,0x425164)
  // Short cast shadows and slab joints, baked into the floor vertices.
  for(let j=0;j<8;j++){
   const z=1.56+j*.976
   bay(11.56,.042,z,3.02,.002,.015,0x25313d)
  }
  for(let i=0;i<7;i++){
   bay(10.28+i*.372,.042,5.35,.37,.001,7.68,0x495a6a,1.19-i*.117)
  }
  bay(12.69,.046,5.5,.19,.009,7.47,0x111926)
  bay(13.62,.045,5.51,1.62,.012,7.48,0x423d38)
  // Visible through the panes, a return wall, lit ceiling and low bench.
  bay(13.7,2.84,5.55,1.9,.08,7.62,0x655e54)
  for(const z of [2.57,4.43,6.6,8.45]){
   bay(13.42,2.73,z,.11,.056,1.46,0xffecd1,1.38)
   bay(14.33,1.48,z,.12,2.82,1.82,z<5?(s>0?0x544e43:0x404753):0x263447)
  }
  bay(13.85,.47,3.24,.49,.11,2.24,0x72513c)
  for(const z of [2.28,4.2])bay(13.85,.26,z,.33,.39,.06,shade)
  for(let j=0;j<9;j++){
   const z=1.79+j*.932
   bay(12.79,1.43,z,.105,2.77,.042,sill)
   if(j===8)break
   const door=j===2||j===3
   bay(12.79,door?.14:.39,z+.466,.09,door?.19:.7,.9,door?frame:shade)
   bay(12.74,2.29,z+.466,.11,.061,.93,frame)
   bay(12.75,.76,z+.466,.12,.04,.93,sill)
   if(door)bay(12.69,1.21,z+(j===2?.82:.11),.062,.46,.032,0xaaa596)
   if(!door)for(let k=0;k<(j<2?5+2*j+s:8+j);k++)
    bay(12.98,2.67-.082*k,z+.466,.064,.046,.917,0x435469)
  }
  for(const z of [1.88,3.61,5.53,7.44]){
   bay(13.93,1.4,z,.8,2.78,.085,0x232937)
   bay(13.19,2.57,z+.61,.09,.045,.66,0xc9bea3)
  }
  bay(12.73,2.71,5.52,.13,.19,7.53,shade)
  bay(12.73,1.17,4.12,.083,.042,1.81,frame)
  // Reflections slide over the recessed furnishings when walking past.
  const pane=new T.Mesh(new T.PlaneGeometry(7.46,2.66),new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,
   vertexShader:`varying vec3 point;
   void main(){point=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);}`,
   fragmentShader:`varying vec3 point;
   void main(){
    vec3 eye=normalize(cameraPosition-point);
    vec2 opposite=point.zy-eye.zy*19./max(.1,abs(eye.x));
    float light=smoothstep(2.,3.,opposite.y);
    float bars=smoothstep(.45,.48,abs(fract(opposite.x/3.8)-.5));
    vec3 c=mix(vec3(.017,.035,.055),vec3(.11,.17,.24),light)+bars*.025;
    gl_FragColor=vec4(c,.32+.57*pow(1.-abs(eye.x),2.));
    #include <colorspace_fragment>
   }`
  }))
  pane.rotation.y=-s*Math.PI/2;pane.position.set(s*12.8,1.44,5.52)
  room.add(pane);courtyard.push(pane)
  // Projecting aluminum eave with a shadowed soffit and return.
  bay(12.1,2.99,5.34,4.81,.21,8.35,shade)
  bay(9.68,3.04,5.34,.12,.196,8.42,sill)
  bay(12.1,3.045,1.164,4.94,.174,.087,sill)
  bay(9.62,3.15,5.34,.08,.038,8.46,0xa5a5a1)
  for(let j=0;j<3;j++){
   const z=1.66+3.88*j
   bay(10.16,1.46,z,.23,2.92,.26,0x76828a)
   bay(10.16,.17,z,.26,.28,.29,frame)
   bay(10.16,.047,z,.46,.008,.45,0x202d3b)
   bay(10.16,.053,z,.31,.018,.33,0x384354)
   bay(11.39,2.85,z,3.31,.18,.27,frame)
  }
 }
 for(const s of [-1,1]){
  gallery(s)
  for(let i=0;i<4;i++){
   const z=3.54+i*3.88
   slab(s*11.43,i<2?5.98:4.41,z-1.88,.47,i<2?5.82:8.92,.26,0x4e627a)
   for(const y of [2.1,5.96]){
    if(i>=2||y>3)slab(s*11.43,y,z,.18,1.36,3.65,0x0c1522)
    for(let j=0;j<4;j++){
     const u=z+(j-1.5)*.883
     const glass=rand()<.09?0x514e4c:rand()<.43?0x101e31:0x1d3048
     if(i<2&&y<3)continue
     slab(s*11.32,y,u,.044,1.26,.846,glass,1.24)
     // Recessed slats, with a different amount of glass left clear.
     const count=glass===0x101e31?0:glass===0x514e4c?10:3+j
     for(let k=0;k<count;k++){
      const blade=new T.PlaneGeometry(.824,.071)
      blade.rotateY(-s*Math.PI/2).translate(s*11.292,y+.564-k*.096,u)
      const tint=glass===0x514e4c?[.113,.097,.069]:[.028,.046,.073]
      blade.setAttribute('color',new T.Float32BufferAttribute([.51,.51,1,1].flatMap(f=>tint.map(c=>c*f)),3))
      parts.push(blade)
     }
     slab(s*11.29,y,u+.44,.106,1.32,.044,0x546273)
    }
    if(i<2&&y<3)continue
    slab(s*11.29,y-.69,z,.32,.074,3.62,0x576477)
    slab(s*11.33,y+.86,z,.31,.37,3.62,0x303e53)
   }
  }
  slab(s*11.35,8.88,9.46,.88,.13,15.8,0x5a6576)
  // The two grass strips stop short of the standing visitors.
  const grass=[],rgb=[]
  const edges=[[1.47,3.19,3.45,6.4],[3.88,9.46,3.45,6.34]]
  for(const [a,b,c,d] of edges){
   // Low flush edging. Vary blade density, soil and corner shade together.
   slab(s*(a+b)/2,.055,c-.035,b-a,.046,.07,0x666c6c)
   slab(s*(a+.027),.055,(c+d)/2,.054,.046,d-c,0x636866)
   const turf=new T.PlaneGeometry(b-a,d-c,30,28)
   turf.rotateX(-Math.PI/2).translate(s*(a+b)/2,.055,(c+d)/2)
   const p=turf.attributes.position,colors=[]
   function ground(x,z){
    const edge=Math.min(Math.abs(x)-a,b-Math.abs(x),z-c,d-z)
    const shade=.22+.78*T.MathUtils.smoothstep(edge,0,.31)
    return shade*(.69+.19*Math.cos(12*x+Math.sin(9*z))+.13*Math.sin(19*z+7*x))
   }
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),l=ground(x,z)*(.36+.95*rand())
    p.setY(i,.048+.021*rand())
    colors.push(.032*l,.074*l,.052*l)
   }
   turf.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   parts.push(turf)
   for(let i=0;i<(b-a)*(d-c)*(a<2?260:32);i++){
    const x=s*(a+.045+rand()*(b-a-.07)),z=c+rand()*(d-c)
    const h=.022+.052*rand()**2
    const tone=ground(x,z)*(.71+rand()*.95)
    for(let j=0;j<5;j++){
     const u=rand()*6.28,dx=Math.cos(u),dz=Math.sin(u),r=.025+rand()*.087
     grass.push(x-.012*dz,.049,z+.012*dx,x+.012*dz,.049,z-.012*dx,x+r*dx,.058+h*rand(),z+r*dz)
     for(const f of [.21,.43,1])rgb.push(.057*tone*f,.118*tone*f,.077*tone*f)
    }
   }
  }
  const bank=new T.BufferGeometry()
  bank.setAttribute('position',new T.Float32BufferAttribute(grass,3))
  bank.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  const turfMesh=new T.Mesh(bank,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
  courtyard.push(turfMesh);room.add(turfMesh)
  slab(s*12.96,.006,3.33,6.98,.07,4.18,0x454c55)
  slab(s*13,.04,1.44,7.96,.012,.25,0x927535)
  slab(s*23.4,-.133,-2.31,14,.25,7.02,0x303742)
 }
 const wing=new T.Mesh(mergeGeometries(parts),new T.MeshBasicMaterial({vertexColors:true}))
 wing.renderOrder=2
 room.add(wing);courtyard.push(wing)
}
