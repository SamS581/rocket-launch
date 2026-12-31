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
 // Enamel hoods and opal diffusers at irregular intervals along the drive.
 const banks=[-11.65,-4.66,4.66,9.32]
 const diffuser=new T.BoxGeometry(1.18,.054,.115)
 const glow=new T.MeshBasicMaterial({color:0xffe3b1})
 for(const x of banks){
  box(0x374656,x,2.525,-5.376,1.33,.102,.315)
  box(0x75818a,x,2.556,-5.211,1.35,.059,.026)
  const lamp=new T.Mesh(diffuser,glow)
  lamp.position.set(x,2.451,-5.268)
  room.add(lamp);courtyard.push(lamp)
 }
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
 const map=new T.TextureLoader().load(window.assets?.['portico.jpg']||'assets/portico.jpg')
 map.wrapS=map.wrapT=T.RepeatWrapping
 // Shared across both the pier and infill batches.
 map.cladding=['wall004.jpg','wall004n.jpg'].map(file=>{
  const texture=new T.TextureLoader().load(window.assets?.[file]||'assets/'+file)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  return texture
 })
 return map
}

export function finishFront(m,c,bake){
 const pane=c===0x283946||c===0x17222c
 const pier=c===0x8999a7
 const side=c===0x8595a3
 if(!pane&&!pier&&!side&&c!==0x84929c&&c!==0x788593&&c!==0x131b23)return
 m.customProgramCacheKey=()=> 'portico'+c
 m.onBeforeCompile=s=>{
  s.uniforms.castStone={value:bake}
  s.vertexShader='varying vec3 facePoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfacePoint=position;')
  const wall=pier||c===0x84929c
  if(wall){
   s.uniforms.finishMap={value:bake.cladding[0]}
   s.uniforms.finishNormals={value:bake.cladding[1]}
  }
  s.fragmentShader=(wall?'uniform sampler2D finishMap,finishNormals;':'')+'varying vec3 facePoint; uniform sampler2D castStone;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 p=facePoint;
    // Local pools of early interior light behind a few bays.
    float gallery=exp(-.24*(p.x+4.5)*(p.x+4.5))+.66*exp(-.29*(p.x-6.)*(p.x-6.));
    vec2 uv=vec2(p.x/4.52+.5,p.y/9.6);
    vec3 d=texture2D(castStone,uv).rgb;
    float aggregate=texture2D(castStone,vec2((p.x+p.z)*.57,p.y*.34)).r;
    float wash=.77+.28*d.b+.32*(aggregate-.5);
    ${pane?`
    float upper=step(7.,p.y);
    p.y-=upper*2.95;
    gallery=mix(gallery,.76*exp(-.32*p.x*p.x)+.46*exp(-.43*(p.x+9.)*(p.x+9.)),upper);
    vec3 eye=normalize(cameraPosition-facePoint);
    float row=floor((fract(uv.x)-.5)*5.54+.5);
    float id=fract(sin(dot(vec2(floor(uv.x),row+upper*17.),vec2(23.87,79.1)))*493.);
    // Reflected dawn and the opposite roofline. Interior blinds sit
    // behind glass, so the two layers shift separately as the eye moves.
    vec3 ray=reflect(-eye,vec3(0.,0.,1.));
    vec2 farPlane=facePoint.xy+ray.xy*16./max(.05,ray.z);
    float roof=8.6+1.25*step(7.,abs(farPlane.x));
    float sky=smoothstep(roof-.24,roof+.24,farPlane.y);
    float fin=smoothstep(.43,.49,abs(fract(farPlane.x/4.52)-.5));
    float behind=p.y-.32*eye.y/max(.1,eye.z);
    float slat=.76+.24*cos(behind*76.)*(1.-smoothstep(.026,.065,fwidth(behind)));
    float closed=smoothstep(.29,.31,id)*smoothstep(5.24,5.29,behind+id*.16);
    vec3 shade=mix(vec3(.077,.092,.112),vec3(.223,.162,.087),step(.84,id));
    shade*=.48+.52*smoothstep(5.1,5.48,behind);
    float fresnel=pow(1.-max(0.,eye.z),3.);
    vec3 mirror=mix(vec3(.009,.015,.028)+fin*.021,vec3(.026,.055,.102),sky);
    outgoingLight=mix(mirror,vec3(.127,.164,.23),fresnel)
     +shade*closed*slat*(1.-fresnel);
    outgoingLight*=wash*(.67+id*.35)*(.22+.78*d.g);
    // Blind and ceiling sit at different apparent depths behind glazing.
    vec2 inside=p.xy-1.45*eye.xy/max(.1,eye.z);
    float lit=gallery*(.51+.49*id);
    float blind=smoothstep(5.27+.55*id,5.30+.55*id,behind);
    float tube=(1.-smoothstep(.018,.065,abs(inside.y-6.39)))
      *(1.-smoothstep(.53,.59,abs(mod(inside.x+1.2,2.4)-1.2)));
    float wall=.32+.16*cos(inside.x*2.78)+1.34*tube;
    outgoingLight+=vec3(1.48,.99,.47)*lit*mix(wall,.54*slat,blind)
      *(.26+.74*smoothstep(5.24,5.49,p.y));
    `:c===0x131b23?`
    // Fine wire and a second, recessed layer with view-dependent overlap.
    vec2 lattice=p.xy*10.3;
    vec2 footprint=max(vec2(.01),fwidth(lattice));
    vec2 wire=max(vec2(0.),min(footprint*.5+.039-abs(fract(lattice)-.5),vec2(.078)))/footprint;
    wire=mix(wire,vec2(.078),smoothstep(.45,.92,footprint));
    vec2 back=p.xy+.68*(p.xy-cameraPosition.xy)/max(.2,cameraPosition.z-p.z);
    float bay=floor(back.x/2.33+.5);
    float depth=fract(sin(26.73*bay)*344.);
    float reveal=smoothstep(.025,.09,abs(fract(back.x/2.33)-.5));
    float louvre=pow(fract(back.y*4.8),3.);
    vec3 recess=vec3(.006,.009,.014)+vec3(.055,.066,.08)*louvre*reveal*(.53+depth);
    // The rear plaster, glazed doors and closer mesh slide past one
    // another on the walk. Leave stretches unlit between the openings.
    vec2 rear=p.xy+1.42*(p.xy-cameraPosition.xy)/max(.2,cameraPosition.z-p.z);
    float local=abs(mod(back.x+1.165,2.33)-1.165);
    float frame=smoothstep(.028,.056,local)*(1.-smoothstep(.91,.95,local));
    float lights=exp(-.19*(rear.x+5.)*(rear.x+5.))+.59*exp(-.25*(rear.x-5.)*(rear.x-5.));
    float opening=frame*smoothstep(.74,.8,back.y)*(1.-smoothstep(2.27,2.31,back.y));
    float sill=smoothstep(.04,.09,abs(rear.y-1.03));
    float strip=1.-smoothstep(.016,.049,abs(rear.y-2.12));
    float shadow=.55+.45*smoothstep(.015,.17,abs(mod(rear.x,1.73)-.86));
    vec3 plaster=vec3(.28,.191,.108)*lights*shadow*(.48+.52*sill+strip);
    recess=mix(recess,plaster+vec3(.023,.032,.048),opening);
    float cover=smoothstep(.04,.48,p.y)*(1.-smoothstep(1.81,2.54,p.y));
    outgoingLight=mix(recess,vec3(.131,.151,.17),max(wire.x,wire.y))*wash*(.22+.78*cover);
    `:c===0x788593?`
    float ripple=p.x*84.;
    float fold=cos(ripple)*(1.-smoothstep(1.,3.,fwidth(ripple)));
    float runoff=texture2D(castStone,vec2(p.x*.27,p.y*.08)).b;
    outgoingLight=vec3(.098,.134,.174)*wash*(.68+.65*runoff+.27*fold)*(.5+.5*smoothstep(-6.77,-6.49,p.z));
    `:`
    float high=smoothstep(2.38,8.,p.y);
    vec2 offset=vec2(.37,.19)*floor(uv.x);
    float weather=texture2D(castStone,uv*vec2(.68,.43)+offset).b;
    wash*=.77+.48*weather;
    wash*=.67+.33*smoothstep(3.43,3.94,p.y);
    float reveal=${pier?'(.6+.4*smoothstep(-7.73,-7.34,p.z))':side?'(.38+.62*smoothstep(.0,.79,p.y))':'(.09+.91*d.g*d.g)'};
    outgoingLight=(outgoingLight+vec3(.033,.049,.073)*high)*wash*reveal;
    float spill=exp(-.047*(p.x+3.2)*(p.x+3.2)-.16*(p.y-3.7)*(p.y-3.7));
    outgoingLight=outgoingLight*vec3(.57,.68,.84)+vec3(.08,.076,.061)*spill*reveal;
    `}
    if(p.z < -5.){
     float pool=exp(-.028*(p.x+3.)*(p.x+3.)-.13*(p.y-2.)*(p.y-2.));
     outgoingLight*=vec3(.22,.31,.48)+pool*vec3(.49,.45,.36);
    }
    ${pane||side||c===0x131b23?'':`
    float falloff=exp(-2.7*abs(p.y-5.53))+.34*exp(-1.4*abs(p.y-2.77));
    outgoingLight+=vec3(.118,.079,.041)*gallery*falloff*wash;
    outgoingLight+=vec3(.012,.015,.018)*wash*smoothstep(3.,6.,p.y);
    `}
    if(p.z < -5. && p.y<4.8){
     float axis=min(abs(abs(p.x)-4.66),abs(p.x-(p.x<0.?-11.65:9.32)));
     float radial=axis*axis*.74+pow(abs(p.y-2.44),2.);
     float pool=exp(-.72*radial)+.9*exp(-5.*radial);
     outgoingLight+=vec3(.47,.288,.128)*pool*wash*
       (p.y>2.58?.28:1.)*(.55+.45*smoothstep(-7.,-5.6,p.z));
    }
    ${wall?`
    // Two metre painted concrete sample, turned to follow the panel seams.
    vec2 sheet=vec2(p.y,-p.x-p.z)*.5+floor(uv.x)*vec2(.43,.21);
    vec3 relief=texture2D(finishNormals,sheet).xyz*2.-1.;
    float value=texture2D(finishMap,sheet).r;
    float grain=clamp(1.+2.1*(value-.47)+dot(relief.xy,vec2(.67,-.32)),.51,1.47);
    float rib=abs(fract(uv.x)-.5)*4.52;
    float lip=min(abs(p.y-5.16),abs(p.y-8.11));
    float contact=(.42+.58*smoothstep(0.,.24,lip))*(1.-.51*smoothstep(1.75,2.07,rib));
    float rim=smoothstep(-7.59,-7.31,p.z);
    float sky=smoothstep(3.3,9.7,p.y);
    float ambient=mix(contact,1.46,rim)*(.4+.6*smoothstep(3.3,4.,p.y));
    vec3 fill=vec3(.048,.064,.088)*(.6+.75*sky)+vec3(.053,.042,.028)*gallery*exp(-abs(p.y-4.9));
    // Blue shade across the cladding, with a softer reflected band
    // above each lit opening and a narrow shadow beside the piers.
    float spillUp=gallery*exp(-1.45*abs(p.y-4.93));
    float jamb=1.-.52*exp(-6.*abs(rib-1.99))*(1.-rim);
    vec3 shadeColor=mix(vec3(.24,.46,.83),vec3(.62,.8,1.16),rim);
    outgoingLight=((outgoingLight*.68+fill*ambient)*shadeColor*jamb
      +vec3(.15,.088,.034)*spillUp*contact)*grain;
    `:''}
    #include <opaque_fragment>
  `)
 }
}
