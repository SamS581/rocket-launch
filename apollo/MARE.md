# Across the plain at Tranquility Base

[Panorama, NASA Johnson Space Center JSC2008E040725](https://images-assets.nasa.gov/image/jsc2008e040725/jsc2008e040725~medium.jpg) · [AS11-40-5952](archive/AS11-40-5952.jpg) · [AS11-40-5953](archive/AS11-40-5953.jpg) · [Credits, usage and alterations](ARCHIVE.md)

The panorama shows a broad shadowed hollow beside a smaller depression, a broken sunlit lip and long stretches of quieter ground. Compare the shape of the rim and the transition to dark soil in the third row below. The closer photographs show rougher clumps beside the equipment and fragments in uneven groups. Compare the second and fifth rows. The contrast of the museum scene differs from the source film. There is no one-to-one registration. The horizon, crater placement and dimensions are invented for the walk, and the exhibit still compresses distance. No surveyed elevation model or orbital pixels were used.

| Chromium view | 1a680ec | Revised |
|---|---|---|
| Flag | ![Old flag](evidence/mareOldFlag.jpg) | ![New flag](evidence/mareFinalFlag.jpg) |
| Facing the exhibits | ![Old field](evidence/mareOldField.jpg) | ![New field](evidence/mareFinalField.jpg) |
| Turn toward open terrain | ![Old plain](evidence/mareOldPlain.jpg) | ![New plain](evidence/mareFinalPlain.jpg) |
| Walk forward | ![Old approach](evidence/mareOldNear.jpg) | ![New approach](evidence/mareFinalNear.jpg) |
| Look down | ![Old soil](evidence/mareOldLow.jpg) | ![New soil](evidence/mareFinalLow.jpg) |

## Scale and shading

The scale convention is one scene unit per metre, with the visitor eye set 1.57 above local ground. The 48 m square detail field overlays the existing landscape. A 257-square signed height grid drives both the walk and mesh displacement. The larger asymmetric basin is about 11 m across by design. Smaller bowls vary in aspect, depth and rim erosion. Irregular fans of angular fragments flank a subset of rims. Small distant fragments are omitted. Stones sit on the rendered triangles. The new relief tapers out around the exhibit footings and near the edge of the field.

Blender samples a denser grid and casts rays toward the exhibit's low sun against a 513-square terrain mesh. A 1536-square map carries local visibility and fine slope shading. Three.js still computes broader lighting, moving shadows, soil response to the view direction and the original footprint layer. The map is fixed in ground coordinates. The existing NASA bootprint photograph supplies small-scale material detail. Broad normals and the additional shading can over-darken steep slopes. Thin silhouettes, faceted stones, repeated grain and the transition to lower detail remain visible.

## Rebuild and compare

From apollo, use Blender 4.3.2 and the existing web build dependencies. The generated JS and JPEG are included. Serve the repository root on localhost port 8158 for Chromium tests. The oldPlain option restores the previous ground and stone batching.

```sh
blender -b -t 4 --python-exit-code 1 -P mare_bake.py
sh build.sh
python mare_test.py comparison index.html
python mare_test.py comparisonControl 'index.html?oldPlain'
```

## Measurements

The Chromium test used software WebGL at an 1100 × 760 viewport with an 880 × 608 resting canvas. Each walk started at x = −2.370, z = 8.640. Key-release timing varied. The original stopped at (−4.353, 8.758), about 0.15 m beyond the two later runs. Compare [control near](evidence/mareControlNear.jpg) and [control low](evidence/mareControlLow.jpg) to the last two rows for the same horizontal stop (−4.202, 8.749). Eye height there was 1.573 in the control and 1.602 in the revised landscape because the surface changed.

| Run | Scene draws | Elapsed seconds | Draws per second |
|---|---:|---:|---:|
| 1a680ec | 10 | 2.034 | 4.92 |
| First working trial | 9 | 2.220 | 4.05 |
| Final with spatial grouping | 9 | 2.120 | 4.25 |
| Same build with oldPlain | 9 | 2.091 | 4.30 |

These are single short traversals. The revised view measured slower than the original, and close to the matched control. Neither is smooth on software WebGL. Hardware GPU performance is unknown.

The regenerated portable document passed journey_test.py --offline through splashdown, restart and the phone-width Moon jump, followed by immersion_test.py and accessible_test.py. Chromium loaded the document on localhost before the test disabled networking. Direct file opening and physical mobile devices were not tested.
