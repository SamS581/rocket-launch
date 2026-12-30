# Between the stones and the skyline

In **Plain**, look past the central stone cluster. The smooth band behind the low ridge now breaks into two shallow basins and a series of worn rims. In **Near**, the closer ridge moves across the more distant floor. The outer skyline stays low. The change has much less effect in Flag and the downward view.

## Historical interpretation

Compare the nearly level horizon behind the flag in [AS11-40-5875](archive/AS11-40-5875.jpg) with the uneven patches of shadow and sunlit soil extending across [AS11-40-5952](archive/AS11-40-5952.jpg). Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. The [archive register](ARCHIVE.md) records individual NASA sources and the existing AS11-40-5878 grain derivative. [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) apply to educational use. This pass adds original scenery only. No endorsement implied.

These photographs establish a visual contrast between the rough ground and quiet horizon. They cannot establish the shape or placement of individual depressions around the viewer. The exhibit uses 128 seeded forms with different shear, depth and partial rims. They blend into the same continuous surface beyond the main walking area. A spatial index limits evaluation to nearby forms. Blender recalculates light visibility on the revised triangles. Vertex count, shader and draw batches stay the same. The baked JPEG grew by 15,095 bytes.

## Actual walking captures

Chromium at 1100 × 760 through index.html#moon. Both walks start at (−2.370, 1.496, 8.640) in Plain and end at (−4.202, 1.602, 8.749) after holding W. These are local exhibit coordinates. Flag is the initial view. Each link opens a raw browser JPEG.

| View | 79725ae | Selected |
|---|---|---|
| Plain | ![Before Plain](evidence/ReachOldPlain.jpg) | ![After Plain](evidence/ReachFinalPlain.jpg) |
| Near | ![Before Near](evidence/ReachOldNear.jpg) | ![After Near](evidence/ReachFinalNear.jpg) |
| Field | ![Before Field](evidence/ReachOldField.jpg) | ![After Field](evidence/ReachFinalField.jpg) |
| Flag | ![Before Flag](evidence/ReachOldFlag.jpg) | ![After Flag](evidence/ReachFinalFlag.jpg) |
| Low | ![Before Low](evidence/ReachOldLow.jpg) | ![After Low](evidence/ReachFinalLow.jpg) |

## Tradeoffs

The [first trial](evidence/ReachNewNear.jpg) cut too deeply into the middle ridge. Its extra photographic lookup and sharper shadow sampling measured 2.59 draws/s. A shallower version retaining the sampling bias measured 2.52. The selected version keeps the shallower geometry with the original shader. Ten draws took [3.13 seconds before](evidence/ReachOld.log) and [3.38 after](evidence/ReachFinal.log), 3.19 versus 2.96 draws/s. That is about 7% lower on one short SwiftShader sample. Both are choppy. The far ground remains soft, some depressions appear darker than in the reference, and the close dust still looks coarse. No hardware GPU, physical phone or direct file test.

Serve the repository root at localhost port 8158. With the walk dependencies installed, run these from apollo. The first step uses Blender 4.3.2.

```
sh sunlight.sh
sh build.sh
python mare_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The portable build generated in memory and served at localhost port 8398 passed the 22 chapters with networking disabled after loading, restart and a phone-width return to the Moon. Cue fade, menu dismissal, keyboard and touch interaction, magnification and reduced motion passed separately.
