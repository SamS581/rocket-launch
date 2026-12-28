import * as T from 'three'

// Painted dawn beyond the ends of the set. No geographic registration.
function horizon(){
 const sheet=document.createElement('canvas')
 sheet.width=3072;sheet.height=768
 const ctx=sheet.getContext('2d')
 let seed=19690716
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const sky=ctx.createLinearGradient(0,0,0,536)
 for(const [k,c] of [[0,'#0e1b31'],[.69,'#223a59'],[.87,'#576682'],[.966,'#b4867b'],[1,'#e2ab82']])sky.addColorStop(k,c)
 ctx.fillStyle=sky;ctx.fillRect(0,0,3072,768)
 for(let i=0;i<500;i++){
  const x=rand()*3072,y=430+95*rand()
  ctx.fillStyle='rgba(38,42,66,.074)'
  ctx.beginPath();ctx.ellipse(x,y,rand()*77,rand()*2,.006,0,7);ctx.fill()
 }
 for(let k=0;k<3;k++){
  ctx.fillStyle=['#474456','#293246','#141f2b'][k]
  for(let i=0;i<860;i++){
   const x=3072*rand(),y=514+10*k+6*Math.sin(x*.037+k)+7*Math.cos(.071*x)+rand()*11
   ctx.fillRect(x,y,16,114)
   for(let j=0;j<16;j++){
    ctx.beginPath();ctx.arc(x+rand()*16,y+rand()*8,rand()*4,0,7);ctx.fill()
   }
  }
 }
 const t=new T.CanvasTexture(sheet)
 t.colorSpace=T.SRGBColorSpace
 return t
}

export function portico(room,courtyard,box){
 const line=horizon()
 const trees=new T.Mesh(new T.CylinderGeometry(45,45,70,80,1,true),
  new T.MeshBasicMaterial({map:line,side:T.BackSide}))
 trees.position.y=14
 trees.renderOrder=8
 room.add(trees);courtyard.push(trees)
 // A low planted verge and broken rows of palmetto fans beyond the pavement.
 let seed=39956
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const vertices=[],rgb=[]
 for(const s of [-1,1]){
  box(0x202b2e,25*s,-.086,0,18,.147,38)
  box(0x69747a,16.12*s,.039,0,.19,.099,32,.019)
  for(let i=0;i<62;i++){
   const x=s*(17+rand()*4),z=-15+rand()*29
   const h=.43+1.25*rand()**3
   for(let k=0;k<18;k++){
    const a=rand()*6.28,r=.4+rand(),y=h*(.17+rand()*.91)
    const X=r*Math.cos(a),Z=r*Math.sin(a)
    const p=[x,0,z],b=[x+X*.59,y,z+Z*.59],tip=[x+X,y*(.58+rand()*.53),z+Z]
    const l=[b[0]-Z*.104,y-.044,b[2]+X*.104]
    vertices.push(...p,...l,...b,...l,...b,...tip)
    const v=.2+rand()
    for(const f of [.12,.7,1,.7,1,.86])rgb.push(.036*f*v,.064*f*v,.058*f*v)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 const fans=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 fans.renderOrder=6
 room.add(fans);courtyard.push(fans)
 box(0x8999a7,15.82,4.73,-7.58,.38,9.53,.49)
 box(0x374656,0,9.449,-7.526,35,.062,.59)
 box(0x8999a7,0,9.542,-7.566,35,.124,.63)
 for(let j=-3;j<=3;j++){
  const x=j*4.52
  box(0x75818a,x,4.924,-7.695,4.17,.082,.192,.01)
  box(0x8999a7,x,7.19,-7.72,4.18,.046,.147,.009)
  box(0x374656,x,7.13,-7.77,4.18,.052,.082)
  for(let i=-2;i<=2;i++){
   const u=x+i*.816
   box(0x8999a7,u,4.49,-7.624,.789,.022,.041)
   box(0x111d2b,u,3.59,-7.63,.786,.024,.052)
  }
 }
 const map=new T.TextureLoader().load(window.assets?.['portico.jpg']||'assets/portico.jpg')
 map.wrapS=map.wrapT=T.RepeatWrapping
 return map
}

export function finishFront(m,c,bake){
 const pane=c===0x283946||c===0x17222c
 const pier=c===0x8999a7
 const side=c===0x8595a3
 if(!pane&&!pier&&!side&&c!==0x536880&&c!==0x131b23)return
 m.customProgramCacheKey=()=> 'portico'+c
 m.onBeforeCompile=s=>{
  s.uniforms.castStone={value:bake}
  s.vertexShader='varying vec3 facePoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfacePoint=position;')
  s.fragmentShader='varying vec3 facePoint; uniform sampler2D castStone;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 p=facePoint;
    vec2 uv=vec2(p.x/4.52+.5,p.y/9.6);
    vec3 d=texture2D(castStone,uv).rgb;
    float aggregate=texture2D(castStone,vec2((p.x+p.z)*.57,p.y*.34)).r;
    float wash=.77+.28*d.b+.32*(aggregate-.5);
    ${pane?`
    vec3 eye=normalize(cameraPosition-p);
    float row=floor((fract(uv.x)-.5)*5.54+.5);
    float id=fract(sin(dot(vec2(floor(uv.x),row),vec2(23.87,79.1)))*493.);
    float slat=smoothstep(.24,.36,fract(p.y*14.6));
    float interior=step(.763,id)*(.38+.62*slat);
    float mirror=smoothstep(.11,.26,-eye.y+.14*eye.x);
    mirror*=.56+.41*smoothstep(.06,.11,-eye.y+.06*eye.x);
    mirror*=.78+.22*smoothstep(.03,.07,abs(fract(p.x*.49+eye.x)-.5));
    outgoingLight=vec3(.017,.033,.052)+vec3(.10,.114,.12)*mirror+vec3(.202,.147,.083)*interior;
    outgoingLight*=wash*(.64+id*.39)*(.44+.56*d.g);
    `:c===0x131b23?`
    outgoingLight*=.31+.65*d.g;
    outgoingLight+=vec3(.009,.013,.02)*d.b;
    `:`
    float high=smoothstep(2.38,8.,p.y);
    float reveal=${pier?'(.6+.4*smoothstep(-7.73,-7.34,p.z))':side?'(.38+.62*smoothstep(.0,.79,p.y))':'(.17+.83*d.g)'};
    outgoingLight=(outgoingLight+vec3(.044,.063,.09)*high)*wash*reveal;
    `}
    #include <opaque_fragment>
  `)
 }
}
