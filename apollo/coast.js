import * as T from 'three'

// Seeded silhouette layers and reflected dawn light. All artwork drawn locally.
export function coast(road,random){
 const sheet=document.createElement('canvas')
 sheet.width=2048;sheet.height=256
 const ctx=sheet.getContext('2d')
 for(let layer=0;layer<3;layer++){
  ctx.fillStyle=['#545451','#343d3b','#202c29'][layer]
  for(let i=0;i<175;i++){
   const x=random()*2048,y=132+layer*26+random()*43+13*Math.sin(x*.02)
   ctx.fillRect(x-16,y,32,256-y)
   for(let j=0;j<90;j++){
    const a=random()*Math.PI*2,r=random()*26
    ctx.beginPath();ctx.arc(x+r*Math.cos(a),y+r*Math.sin(a),random()*6+.8,0,Math.PI*2);ctx.fill()
   }
  }
 }
 for(let i=0;i<41;i++){
  const x=random()*2048,y=36+random()*104
  ctx.save();ctx.translate(x,y);ctx.rotate(random()*.31-.155)
  ctx.fillStyle='#292e29';ctx.fillRect(-2,0,4,230)
  ctx.strokeStyle='#202923'
  for(let f=0;f<17;f++){
   const dx=(random()-.5)*74,dy=random()*47-22
   ctx.lineWidth=1+random()*3
   ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(dx*.72,dy-21,dx,dy);ctx.stroke()
   ctx.lineWidth=.9
   for(let k=0;k<18;k++){
    const t=k/18,u=dx*t*(1.44-.44*t),v=2*t*(1-t)*(dy-21)+t*t*dy
    ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(u+dx*.1,v+random()*8);ctx.stroke()
   }
  }
  ctx.restore()
 }
 const tree=new T.CanvasTexture(sheet)
 tree.colorSpace=T.SRGBColorSpace;tree.wrapS=T.RepeatWrapping;tree.repeat.x=5
 // Separate near scrub and distant palms by parallax and atmospheric
 // extinction. The directional scatter shares the sky's dawn bearing.
 const layers=[0,1].map(i=>new T.ShaderMaterial({
  uniforms:{trees:{value:tree},layer:{value:i}},side:T.DoubleSide,
  vertexShader:`varying vec2 st;varying vec3 eyeRay;
   void main(){
    st=vec2(uv.x*5.,uv.y);
    eyeRay=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`uniform sampler2D trees;uniform float layer;
   varying vec2 st;varying vec3 eyeRay;
   void main(){
    vec2 uv=vec2(st.x*(1.-.34*layer)+.27*layer,st.y);
    vec4 canopy=texture2D(trees,uv);
    if(canopy.a<.42)discard;
    vec3 d=normalize(eyeRay);
    float sun=distance(d,normalize(vec3(1.,.079,-.29)));
    float haze=.038+.17*layer+.14*smoothstep(47.,100.,length(eyeRay));
    vec3 shade=canopy.rgb*(.45+.92*st.y);
    vec3 air=mix(vec3(.31,.33,.40),vec3(1.,.53,.23),exp(-sun*2.3));
    vec3 color=mix(shade,air,haze)+vec3(.82,.41,.12)*exp(-sun*11.)*(.18+st.y);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`
 }))
 for(const s of [-1,1]){
  for(let i=0;i<2;i++){
   const height=i?15:8.2
   const bank=new T.Mesh(new T.PlaneGeometry(438,height),layers[i])
   bank.rotation.y=-s*Math.PI/2;bank.position.set(s*(44+i*19),height/2-.1,-90+i*28);road.add(bank)
  }
  const water=new T.Mesh(new T.PlaneGeometry(31,510),new T.ShaderMaterial({
   uniforms:{treeline:{value:tree}},
   vertexShader:`varying vec3 p; varying vec2 q;void main(){q=position.xy;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   fragmentShader:`uniform sampler2D treeline;varying vec3 p;varying vec2 q;
    float hash(vec2 a){return fract(sin(dot(a,vec2(12.9898,78.233)))*43758.5453);}
    void main(){
     vec3 d=normalize(p-cameraPosition);
     float g=hash(floor(q*vec2(7.,1.4)));
     float glint=exp(-abs(d.z+.28+(g-.5)*.22)*12.)*max(0.,d.x);
     vec3 water=mix(vec3(.07,.095,.13),vec3(.47,.29,.21),(1.-smoothstep(.03,.13,-d.y)));
     // Reflect the near grove along the sightline, with broken ripples.
     float along=(44.-abs(p.x))/max(.02,abs(d.x));
     vec2 uv=vec2((sign(p.x)*(6.-q.y+d.z*along)/438.+.5)*5.,
       (-d.y*along+.05)/8.2);
     float drift=sin(q.y*2.1+sin(q.x*1.52))+.43*sin(q.x*5.+q.y*3.);
     float lane=sin(16.*q.x+drift*2.+1.7*q.y);
     uv+=vec2(.008,.032)*(g-.5)+vec2(.001,.017)*lane;
     vec4 trees=texture2D(treeline,uv);
     water=mix(water,trees.rgb+vec3(.029,.032,.043),.83*trees.a);
     water*=.91+.13*lane+.06*drift;
     water+=vec3(1.,.63,.24)*pow(glint,1.7)*smoothstep(.63,1.,g+.19*lane);
     gl_FragColor=vec4(water*(.78+.36*g)+vec3(1.,.57,.21)*glint*(.25+1.9*g*g),1.);
     #include <colorspace_fragment>
    }`
  }))
  water.rotation.x=-Math.PI/2;water.position.set(s*27,-.049,-84);road.add(water)
 }
}
