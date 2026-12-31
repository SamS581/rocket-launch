import * as T from 'three'

// Original scenic disturbance after the foreground of AS11-40-5875.
// These are groups of overlapping impressions, not a mapped walking route.
export function churn(ctx,steps,surfaceY){
 let seed=5875
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const xyz=[],colors=[],indices=[]
 function ridge(x,z,a,side){
  const c=Math.cos(a),s=Math.sin(a)
  const t0=rand()*.14-.166,length=.065+.19*rand(),size=.006+.016*rand()
  for(let i=0;i<=10;i++){
   const t=t0+length*i/10
   const w=side*(.084+.009*Math.cos(23*t)+rand()*.009)
   const h=size*Math.sin(Math.PI*i/10)*(.38+rand())
   for(let j=-1;j<=1;j++){
    const u=w+j*(.009+rand()*.016)
    const px=x+c*u+s*t,pz=z-s*u+c*t
    xyz.push(px,surfaceY(px,pz)+(j?-.006:h),pz)
    const tone=(.055+.057*rand())*(j?.68:1)
    colors.push(tone,tone*.98,tone*.95)
    const k=xyz.length/3-1
    if(i&&j>-1)indices.push(k-4,k-1,k,k-4,k,k-3)
   }
  }
 }
 ctx.save()
 for(const [cx,cz,angle,count] of [
  [1.12,4.84,-1.24,7],[.22,4.37,-.85,5],[-.72,3.97,-1.54,4],
  [1.53,3.17,.38,4],[.87,2.27,-.26,6],[.51,1.04,-1.12,7],
  [-.81,1.29,1.32,5],[-1.55,2.71,-.56,4]]){
  for(let k=0;k<count;k++){
   const a=angle+(rand()-.5)*1.3+(k%4===1?Math.PI:0)
   const x=cx+(rand()-.5)*1.19,z=cz+(rand()-.5)*.79
   steps.push([x,z,a])
   ctx.save()
   ctx.translate(x,z);ctx.rotate(-a);ctx.scale(.21,.34)
   const shade=ctx.createRadialGradient(0,0,0,0,0,1)
   shade.addColorStop(0,'rgba(25,21,19,.46)')
   shade.addColorStop(1,'rgba(25,21,19,0)')
   ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore()
   for(const side of [-1,1])if(rand()<.78)ridge(x,z,a,side)
  }
 }
 ctx.restore()
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1}))
 m.castShadow=m.receiveShadow=true
 return m
}
