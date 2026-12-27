import * as T from 'three'

// Decorative room finishes after the NASA rehearsal view 69HC704.
export function gallery({room,box,solid,rod}){
 const metal=0x89949c,pearl=0xded8c9,shadow=0x454542,canvas=0xede4ce
 // Capture the opposite wall once. The curved glass then reflects the set
 // from the walking camera's changing angle without a second render per frame.
 const lens=new T.Mesh(new T.SphereGeometry(1,48,28),
  new T.MeshBasicMaterial({color:0x263b50,combine:T.MixOperation,reflectivity:.29}))
 lens.scale.set(.048,.283,.283)
 lens.position.set(-1.138,1.993,-.57)
 room.add(lens)
 room.userData.reflectGlass=renderer=>{
  const probe=new T.WebGLCubeRenderTarget(128)
  const eye=new T.CubeCamera(.07,55,probe)
  eye.position.copy(lens.position);eye.position.x+=.087
  lens.visible=false
  eye.update(renderer,room)
  lens.visible=true
  lens.material.envMap=probe.texture;lens.material.needsUpdate=true
  renderer.shadowMap.needsUpdate=true
  delete room.userData.reflectGlass
 }
 // The warm light in the archival photo falls across a continuous rear
 // ledge. Keep the central museum projection clear of the scenic frame.
 for(const s of [-1,1]){
  const x=s*1.352
  for(const y of [.39,2.315]){
   box(shadow,x,y,-1.37,.097,.103,3.07,.008)
   box(metal,x-s*.023,y,-1.37,.111,.088,3.06,.009)
   box(pearl,x-s*.061,y+.008,-1.37,.06,.065,3.054,.009)
   for(let j=0;j<14;j++)rod(shadow,x-s*.095,y,-2.82+j*.22,.007,.008,0,Math.PI/2)
  }
  // Folded metal skirting and narrow panel joints.
  for(let j=0;j<7;j++){
   const z=-2.5+j
   box(0xb8b6aa,s*1.399,.272,z,.041,.136,.963,.008)
   box(metal,s*1.392,2.584,z,.044,.064,.967,.008)
   for(const dz of [-.431,.431])rod(shadow,s*1.371,.276,z+dz,.008,.021,0,Math.PI/2)
  }
  for(const z of [1.4,2.8]){
   box(shadow,s*1.296,1.279,z,.01,.009,1.18)
   box(metal,s*1.294,1.288,z,.014,.008,1.18)
   for(const y of [1.39,1.97])box(metal,s*1.297,y,z-.578,.038,.126,.034,.01)
  }
  for(const z of [-1.6,1.95]){
   box(shadow,s*.632,2.892,z,.043,.036,1.88)
   for(let j=0;j<18;j++)box(pearl,s*.63,2.867,z-.866+j*.102,.054,.071,.016,.004)
  }
 }
 // Curved overhead sweep and the loose return seen beside the cabinet.
 function sweep(path,r,color){
  const spline=new T.CatmullRomCurve3(path.map(q=>new T.Vector3(...q)))
  solid(new T.TubeGeometry(spline,56,r,12),color,0,0,0)
 }
 sweep([[-1.445,1.65,-1.78],[-1.29,1.84,-1.78],[-1.17,2.25,-1.74],[-.77,2.653,-1.53],[-.26,2.749,-1.46],[.98,2.76,-1.35]],.027,pearl)
 sweep([[-1.18,1.24,-1.46],[-1.12,.86,-1.53],[-1.13,.51,-1.17],[-1.15,.482,-.34],[-1.13,.79,.06]],.022,shadow)
 for(const y of [.857,1.219,2.382]){
  box(metal,-1.163,y,-.57,.028,.021,1.295,.006)
  for(const z of [-1.14,-.57,.01])rod(shadow,-1.143,y,z,.007,.016,0,Math.PI/2)
 }
 // Fabric surfaces and recessed ribs on the wall, not interactive.
 for(let k=0;k<3;k++){
  const z=-1.32+k*.37
  box(0xb2aca0,1.391,1.975,z,.068,.526,.354,.023)
  for(let j=0;j<9;j++)box(canvas,1.346,1.756+j*.054,z,.036,.041,.337,.006)
 }
 for(const s of [-1,1]){
  const z=-.57+.32*s
  solid(new T.BoxGeometry(.033,1.514,.032),metal,1.294,.791,z,0,0,.044)
  for(let i=0;i<5;i++)rod(shadow,1.022+.044*i,.231+i*.27,z,.012,.027,0,Math.PI/2)
 }
 const cool=new T.PointLight(0xa2c8ff,1.35,3.8)
 cool.position.set(-.37,1.76,1.29);room.add(cool)
}
