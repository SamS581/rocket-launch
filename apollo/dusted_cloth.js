import * as T from 'three'

// Sample the same high-pass JSC soil contrast as the lunar plain.
// Two projections anchored in costume space carry the mottling across seams.
export function dusted(m,film){
 m.userData.weathered=true
 m.roughness=.98
 m.customProgramCacheKey=()=> 'dust-on-cloth'
 m.onBeforeCompile=shader=>{
  shader.uniforms.powderFilm={value:film}
  shader.vertexShader='varying vec3 textile;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   textile=position;
  `)
  shader.fragmentShader='uniform sampler2D powderFilm; varying vec3 textile;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=textile;
   vec2 plane=vec2(p.x+.51*p.z,p.y-.76*p.z);
   float clump=texture2D(powderFilm,plane*1.42+.41).r-.502;
   float fines=texture2D(powderFilm,vec2(p.z-.76*p.x,p.y+.47*p.x)*5.).r-.502;
   float height=p.y+.125*clump+.023*sin(32.*p.x+27.*p.z);
   float load=1.-smoothstep(.065,.63,height);
   float toe=smoothstep(.11,.26,p.z)*(1.-smoothstep(.17,.3,p.y));
   float coverage=clamp(.73*load+.18*toe+clump*1.1+fines*.31,0.,.92);
   vec3 stain=vec3(.245,.255,.283)*clamp(1.+clump*1.62+fines*1.27,.31,1.72);
   diffuseColor.rgb*=mix(vec3(1.),stain,coverage);
  `)
 }
 return m
}

// Gathered textile spanning the knee. Keep irregular arcs and rolled hems
// continuous across the front instead of stacking rigid bands.
export function knee(s,m,add){
 const geo=new T.CylinderGeometry(1,1,1,48,54,true)
 const p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  const a=Math.atan2(p.getX(i),p.getZ(i)),t=p.getY(i)+.5
  const bias=.049*Math.sin(2*a+s*2+t*3)+.033*Math.cos(3*a-5*t)+.061*s*Math.sin(a)
  const v=t+bias*Math.sin(Math.PI*t)
  const w=.54+.23*Math.sin(3*a+v*8)+.16*Math.sin(7*a+v*6)
  const fold=Math.cos(29*v+Math.sin(a*4+8*v)+s)
  const rim=Math.exp(-(((t-.06)*39)**2))+Math.exp(-(((t-.94)*39)**2))
  const r=.126+.009*Math.sin(Math.PI*t)+.006*rim+w*(.011*fold-.005*fold*fold)
    +.003*Math.cos(7*a+12*t)+.002*Math.sin(16*a-5*t)
  p.setXYZ(i,s*.13+r*Math.sin(a),.372+.243*t+.014*Math.sin(3*a+t*4+s),.014+r*Math.cos(a))
 }
 geo.computeVertexNormals()
 add(geo,m,0,0,0)
}
