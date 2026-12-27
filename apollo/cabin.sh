#!/bin/sh
# Run in apollo with glTF Transform CLI 4.2.1 on PATH.
set -eu
dir=$(mktemp -d)
base=https://3d-api.si.edu/content/document/d8c63e8a-4ebc-11ea-b77f-2e728ce88125
for part in graffiti hull panel seats; do
 size=4096
 if [ "$part" = graffiti ]; then size=2048; fi
 curl -fLsS "$base/x3d-cm-interior-$part-uvs-150k-$size-high.glb" -o "$dir/si-$part.glb"
done
gltf-transform merge "$dir"/si-*.glb "$dir/full.glb"
gltf-transform simplify "$dir/full.glb" assets/columbia.glb --ratio .46 --error .001
