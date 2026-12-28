"""Run with blender -b -t 2 -P chip_profiles.py. Output is temporary."""
import bmesh,random,numpy as np
from mathutils.bvhtree import BVHTree
from mathutils import Euler
rng=random.Random(5953)
profiles=[]
for _ in range(48):
    mesh=bmesh.new()
    bmesh.ops.create_icosphere(mesh,subdivisions=3,radius=.78)
    rot=Euler(tuple(rng.uniform(-3,3) for _ in range(3))).to_matrix()
    scale=rng.uniform(.47,.96)
    cutoff=rng.uniform(.32,.76)
    for v in mesh.verts:
        v.co*=rng.uniform(.79,1.16)
        v.co.x*=scale
        v.co.z=min(v.co.z,cutoff)
        v.co=rot@v.co
    tree=BVHTree.FromBMesh(mesh)
    patch=np.zeros((48,48),dtype='f')
    for y,x in np.ndindex(patch.shape):
        hit=tree.ray_cast(((x-23.5)/24,(y-23.5)/24,2),(0,0,-1))[0]
        if hit: patch[y,x]=max(0,hit.z-.14)
    profiles.append(patch)
    mesh.free()
np.save('/tmp/apollo_chip_profiles.npy',profiles)
