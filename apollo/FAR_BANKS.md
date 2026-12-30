# The far banks

The former walk crossed rough ground toward a pale, almost blank strip. Watch the dark lip on the left in Plain move out of frame by Outer, revealing another bank beyond. Turn through Rim and East to see the broken slopes catch light from the other side. The change is deliberately quieter looking back toward the flag.

[AS11-40-5875](archive/AS11-40-5875.jpg) shows how little the horizon rises behind the flag. [AS11-40-5952](archive/AS11-40-5952.jpg) shows irregular patches of relief between the foreground and skyline. Photographs courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Catalog and credits](ARCHIVE.md) · [JSC terms](https://eol.jsc.nasa.gov/FAQ/#terms) · [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). These existing frames guided appearance only.

I rejected the [first pass](evidence/RangeNewPlain.jpg) because its rims merged into a cliff. The selected version lowers and broadens them. Nine asymmetric overlapping depressions and smaller broken margins blend into the existing grid outside the first 21 scene units. Blender bakes directional shading and the updated shadow map. The grid and runtime rendering path stay unchanged. The shadow JPEG grew from 812,053 to 892,167 bytes.

All positions, dimensions and shading are artistic estimates. Rim still looks craggier than the archival plain, distant slopes soften and the figure remains stylized. The headings are test labels, without geographic registration.

## Browser captures

Direct Chromium JPEGs at 1100 × 760 with unchanged exposure. Flag, Field, Plain and the first W translation Near match to the logged precision. Longer keyboard walks differ by roughly 5 cm at Beyond and 10 cm at Outer and the subsequent turns. [Earlier log](evidence/RangeOld.log) · [Selected log](evidence/Banks.log)

| View | ff89cd7 | Selected |
|---|---|---|
| Plain | ![Earlier Plain](evidence/RangeOldPlain.jpg) | ![Revised Plain](evidence/BanksPlain.jpg) |
| Near | ![Earlier Near](evidence/RangeOldNear.jpg) | ![Revised Near](evidence/BanksNear.jpg) |
| Beyond | ![Earlier Beyond](evidence/RangeOldBeyond.jpg) | ![Revised Beyond](evidence/BanksBeyond.jpg) |
| Outer | ![Earlier Outer](evidence/RangeOldOuter.jpg) | ![Revised Outer](evidence/BanksOuter.jpg) |
| Rim | ![Earlier Rim](evidence/RangeOldRim.jpg) | ![Revised Rim](evidence/BanksRim.jpg) |
| East | ![Earlier East](evidence/RangeOldEast.jpg) | ![Revised East](evidence/BanksEast.jpg) |
| South | ![Earlier South](evidence/RangeOldSouth.jpg) | ![Revised South](evidence/BanksSouth.jpg) |
| Field | ![Earlier Field](evidence/RangeOldField.jpg) | ![Revised Field](evidence/BanksField.jpg) |
| Flag | ![Earlier Flag](evidence/RangeOldFlag.jpg) | ![Revised Flag](evidence/BanksFlag.jpg) |

The short Plain to Near walk recorded 10 draws in 2.912 s before and 2.616 s after (3.43 and 3.82 draws/s on SwiftShader). Both were choppy. One sample per build cannot establish a speedup. Hardware GPU and physical phone performance remain unmeasured.

## Repeat

Serve the apollo directory on localhost port 8158. Run the same skyline_test.py against the previous bundle and the rebuilt one, using a fresh output prefix each time.

```sh
blender -b -t 2 --python-exit-code 1 -P apron_bake.py
sh sunlight.sh
sh build.sh
python skyline_test.py Repeat index.html
```

The portable pack served from localhost passed journey_test.py --offline through all 22 chapters, restart and return to the Moon. immersion_test.py and accessible_test.py passed cue dismissal, menu, touch, zoom and reduced-motion checks. Direct file opening was untested.
