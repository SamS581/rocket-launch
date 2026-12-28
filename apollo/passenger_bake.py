"""Bake static visibility on the original seated costumes with Blender."""
from pathlib import Path
import os,subprocess,tempfile
with tempfile.TemporaryDirectory() as d:
    bundle=Path(d)/'figures.cjs'
    mesh=Path(d)/'figures.json'
    code=Path('companions.js').read_text().replace("import baked from './passenger_light.js'","").replace('atob(baked)', "''").replace('shade(partsMesh,head.geometry,side)','')
    code+="""
global.matchMedia=()=>({matches:true})
const room=new T.Scene(),result=[]
companions(room,()=>{})
room.updateMatrixWorld(true)
for(const group of room.children){
 if(!group.isGroup)continue
 for(const part of group.children.slice(0,2)){
  const g=part.geometry.clone().applyMatrix4(part.matrixWorld)
  const attr=k=>Array.from(g.attributes[k].array,x=>+x.toFixed(5))
  result.push([attr('position'),attr('normal'),Array.from(g.index.array)])
 }
}
console.log(JSON.stringify(result))
"""
    subprocess.run(['../walk/node_modules/.bin/esbuild','--bundle','--platform=node','--outfile='+str(bundle)],input=code.encode(),env={**os.environ,'NODE_PATH':'../walk/node_modules'},check=True)
    with mesh.open('wb') as f:subprocess.run(['node',bundle],stdout=f,check=True)
    subprocess.run(['blender','-b','-t','4','--python-exit-code','1','-P','fitting_bake.py','--',mesh,'passenger_light.js'],check=True)
