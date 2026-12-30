import * as T from 'three'

// Precompute a periodic octave field once, then project it on two sky layers.
function weather(){
 const n=512,field=new Float32Array(n*n)
 let seed=39959,weight=0
 function random(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
 for(let size=8;size<=n;size*=2){
  const layer=Float32Array.from({length:size*size},random)
  const sample=(x,y)=>layer[(y%size)*size+x%size]
  const w=(8/size)**.63
  weight+=w
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const u=i*size/n,v=j*size/n,x=u|0,y=v|0
   const a=T.MathUtils.smoothstep(u-x,0,1),b=T.MathUtils.smoothstep(v-y,0,1)
   field[j*n+i]+=w*T.MathUtils.lerp(T.MathUtils.lerp(sample(x,y),sample(x+1,y),a),
    T.MathUtils.lerp(sample(x,y+1),sample(x+1,y+1),a),b)
  }
 }
 const tex=new T.DataTexture(Uint8Array.from(field,v=>255*v/weight),n,n,T.RedFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.needsUpdate=true
 return tex
}
export function morning(){
 const sky=new T.Mesh(new T.SphereGeometry(310,32,20),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{weather:{value:weather()}},
  vertexShader:`varying vec3 v;void main(){
   v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:`varying vec3 v;uniform sampler2D weather;void main(){
   vec3 r=normalize(v);
   float h=max(0.,r.y);
   float a=distance(r,normalize(vec3(1.,.19,-.26)));
   vec3 haze=mix(vec3(.53,.61,.67),vec3(.95,.64,.36),exp(-2.*a));
   vec3 light=mix(haze,vec3(.046,.183,.366),1.-exp(-5.*h));
   vec2 q=r.xz/(.09+h);
   float low=texture2D(weather,q*.18).r;
   float streak=texture2D(weather,q*vec2(.063,.19)+.33).r;
   float cloud=smoothstep(.535,.71,low+.26*(streak-.5));
   float veil=smoothstep(.51,.77,streak)*.42;
   vec3 cloudColor=mix(vec3(.39,.42,.49),vec3(1.,.93,.83),smoothstep(.52,.74,low));
   light=mix(light,cloudColor,smoothstep(.005,.09,h)*min(.92,cloud+veil));
   light+=vec3(1.,.65,.3)*.017/(a*a+.0014);
   light=mix(light,haze,smoothstep(.0,.084,-r.y));
   gl_FragColor=vec4(light,1.);
   #include <colorspace_fragment>
  }`
 }))
 sky.renderOrder=20
 return sky
}
