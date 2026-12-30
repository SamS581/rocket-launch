import * as T from 'three'

// Extract contrast only. The JSC scan stays intact for the film viewer.
// The patch is left of the photographed print, clear of the film border.
export function grains(url,ready){
 const image=new Image(),n=1024,margin=128,size=n+margin
 const field=new Uint8Array(n*n).fill(128)
 // Keep the existing red channel for fabric and stones. Pack two
 // periodic slope cues alongside it for the walking surface.
 const packed=new Uint8Array(n*n*4).fill(128)
 const tex=new T.DataTexture(packed,n,n,T.RGBAFormat)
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
  // Contrast gradients are artistic relief cues, not surveyed heights.
  // Exclude four film reseau marks from the material only. Coordinates
  // refer to the 1152-square crop. Blend in adjacent unmarked soil.
  for(const [cx,cy] of [[266,172],[787,168],[271,694],[793,689]]){
   for(let j=-82;j<=82;j++)for(let i=-82;i<=82;i++){
    const k=cx+i+(cy+j)*n
    const blend=T.MathUtils.smoothstep(Math.hypot(i,j),57,82)
    field[k]=Math.round(T.MathUtils.lerp(field[k+181*n],field[k],blend))
   }
  }
  // Wrap both axes so that the seam also disappears in the normal field.
  const encode=d=>Math.max(0,Math.min(255,128+d))
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const at=(i,j)=>field[((j+n)%n)*n+(i+n)%n]
   const k=(y*n+x)*4
   packed[k]=field[y*n+x]
   packed[k+1]=encode(at(x+1,y)-at(x-1,y)+.55*(at(x+3,y)-at(x-3,y)))
   packed[k+2]=encode(at(x,y+1)-at(x,y-1)+.55*(at(x,y+3)-at(x,y-3)))
   packed[k+3]=255
  }
  tex.needsUpdate=true;ready()
 }
 image.src=url
 return tex
}
