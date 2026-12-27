import * as T from 'three'

// Extract contrast only. The JSC scan stays intact for the film viewer.
// The patch is left of the photographed print, clear of the film border.
export function grains(url,ready){
 const image=new Image(),n=1024,margin=128,size=n+margin
 const field=new Uint8Array(n*n).fill(128)
 const tex=new T.DataTexture(field,n,n,T.RedFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.needsUpdate=true
 image.onload=()=>{
  const c=document.createElement('canvas')
  c.width=c.height=size
  const g=c.getContext('2d',{willReadFrequently:true})
  g.drawImage(image,235,2100,1660,1660,0,0,size,size)
  const raw=g.getImageData(0,0,size,size).data
  g.filter='blur(17px)'
  g.drawImage(image,235,2100,1660,1660,0,0,size,size)
  const low=g.getImageData(0,0,size,size).data
  function contrast(x,y){
   const i=(x+y*size)*4+1
   return Math.max(-65,Math.min(65,raw[i]-low[i]))
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const a=T.MathUtils.smoothstep(x,0,margin),b=T.MathUtils.smoothstep(y,0,margin)
   const row=j=>a*contrast(x,j)+(a<1?(1-a)*contrast(x+n,j):0)
   const relief=b*row(y)+(b<1?(1-b)*row(y+n):0)
   field[y*n+x]=Math.max(0,Math.min(255,128+1.82*relief))
  }
  tex.needsUpdate=true;ready()
 }
 image.src=url
 return tex
}
