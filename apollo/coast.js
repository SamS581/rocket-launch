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
 const grove=new T.MeshBasicMaterial({map:tree,alphaTest:.37,side:T.DoubleSide})
 for(const s of [-1,1]){
  for(let i=0;i<2;i++){
   const bank=new T.Mesh(new T.PlaneGeometry(438,10+i*2),grove)
   bank.rotation.y=-s*Math.PI/2;bank.position.set(s*(44+i*14),4.9+i,-90+i*28);road.add(bank)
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
       (-d.y*along+.05)/10.);
     uv+=vec2(.012,.051)*(g-.5);
     vec4 trees=texture2D(treeline,uv);
     water=mix(water,trees.rgb+vec3(.065,.046,.042),.73*trees.a);
     gl_FragColor=vec4(water*(.78+.36*g)+vec3(1.,.57,.21)*glint*(.25+1.9*g*g),1.);
     #include <colorspace_fragment>
    }`
  }))
  water.rotation.x=-Math.PI/2;water.position.set(s*27,-.049,-84);road.add(water)
 }
}
