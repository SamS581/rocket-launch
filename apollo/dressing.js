import * as T from 'three'
import {drapes} from './drapes.js'
import {texture} from './relief.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Scenic canvas and a faint, angle-dependent suggestion of reflected cloth.
export function dressing(set){
 const pieces=[]
 const cloth=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96,bumpMap:texture(5390,true),bumpScale:.00038})
 // Material coordinates follow the drape. Fading small stitches at glancing
 // angles prevents moving moiré on the lining when the visitor leans.
 cloth.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 st=vBumpMapUv;
   float bag=step(3.,st.x);
   st.x-=bag*4.;
   vec2 q=vec2(st.x*.5,st.y);
   vec2 edges=min(q,1.-q);
   float hem=min(edges.x,edges.y);
   float weave=texture2D(bumpMap,st*vec2(2.,1.)).r;
   float speck=texture2D(bumpMap,st*vec2(.71,.94)).r;
   float fade=1.-smoothstep(.007,.021,fwidth(q.x));
   float stitch=step(.48,fract(q.x*53.))*fade;
   float strap=abs(abs(q.x-.5)-.28);
   float binding=1.-smoothstep(.032,.039,strap);
   float fold=1.-smoothstep(.0,.025,abs(q.y-.71));
   float thread=1.-smoothstep(.002,.007,abs(strap-.024));
   float border=1.-smoothstep(.005,.018,abs(hem-.064));
   diffuseColor.rgb*=.69+.36*weave+.20*speck;
   diffuseColor.rgb*=1.-.42*border;
   diffuseColor.rgb*=1.-bag*(.38*binding+.35*fold);
   diffuseColor.rgb+=vec3(.29,.27,.21)*(
    thread*step(.5,fract(q.y*32.))*bag*fade+
    stitch*(1.-smoothstep(.002,.009,abs(q.y-.76)))*bag+
    stitch*(1.-smoothstep(.005,.024,abs(edges.y-.135))));
  `)
 }
 const profiles=drapes.map(([n,m,data])=>[n,m,new DataView(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer)])
 function fit(kind,tint,project){
  const [n,m,data]=profiles[kind]
  const pos=[],uv=[],rgb=[],ids=[]
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const k=j*(n+1)+i,u=i/n,v=j/m
   const read=d=>data.getInt16(k*7+d,true)/32000
   const x=read(0),y=read(2),h=read(4)
   const point=project(x,y,h)
   pos.push(...point)
   uv.push(2*u+(kind===0?4:0),v)
   const edge=Math.min(u,v,1-u,1-v)
   const tape=kind===0&&Math.abs(Math.abs(u-.5)-.28)<.042
   const welt=Math.abs(edge-.053)<.013
   const tone=data.getUint8(k*7+6)/255*(tape?.76:welt?.68:1)
   const bounce=.57+.39*v+.19*Math.sin(u*Math.PI)
   new T.Color(tint).multiplyScalar(tone*bounce).toArray(rgb,3*k)
   if(i&&j)ids.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
  }
  const g=new T.BufferGeometry()
  g.setIndex(ids)
  for(const [key,arr,size] of [['position',pos,3],['color',rgb,3],['uv',uv,2]])
   g.setAttribute(key,new T.Float32BufferAttribute(arr,size))
  g.computeVertexNormals()
  pieces.push(g)
 }
 const glass=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`varying vec3 ray;
   void main(){ray=position-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 ray;
   void main(){
    vec2 p=ray.xy/max(.1,-ray.z);
    float sheen=pow(1.-abs(normalize(ray).z),2.);
    float strip=1.-smoothstep(.02,.105,abs(p.y+.29*p.x-.47));
    float fold=1.-smoothstep(.0,.28,abs(p.x-.3*p.y+.39));
    gl_FragColor=vec4(.68,.745,.79,.012+.15*sheen+.056*strip+.03*fold);
   }`
 })
 return {
  side(s,corners){
   const pane=new T.ShapeGeometry(new T.Shape(corners))
   pane.translate(0,0,-.065)
   set.add(new T.Mesh(pane,glass))
   // Wrap the sloping reveal and turn into the shaded side wall.
   fit(1,0x949487,(x,y,h)=>[s*(.698+.842*x-.054*y),1.241+.72*x+.066*y,.096+.18*h])
   fit(0,0xdad5c3,(x,y,h)=>[s*(.811+.326*x),1.16+.176*y+.079*x,.071+.37*h])
   fit(2,0x908978,(x,y,h)=>[s*(.928+.146*Math.sin(x*2.7)+.19*h),.534+.742*y,.297+.81*x])
   fit(2,0xaea796,(x,y,h)=>[s*(.612+.64*x),.525+.527*y,.219+.33*h+.06*x*x])
   fit(1,0xaca590,(x,y,h)=>[s*(.65+.78*x),1.912-.292*x+.092*y,.104+.21*h])
  },
  finish(){
   set.add(new T.Mesh(mergeGeometries(pieces),cloth))
  }
 }
}
