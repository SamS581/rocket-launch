# Morning over the lagoon

From the elevated walkway, look down to either side. The inland view best shows the change. Long low islands divide a single even stretch of gray water into separate channels. The coast and lagoon frames show how the low light breaks up across open water as you move. The view straight ahead changes very little.

## Historical basis and interpretation

NASA photographs [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show broad water, low dark coastal vegetation and lighter pavement in later light. See the [NASA history article](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/), [archive credits](ARCHIVE.md) and [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). These photographs serve as educational visual references. All new artwork is original.

The island outlines, channel widths, colors, wind patterns and morning reflections are inferred. The Blender script paints the land and a second map encoding distance from shore, surface variation and shade. The water samples this map in world space so that shallow margins stay aligned across views. The shoreline is compressed scenery. Vegetation still looks mottled, the banks are mostly flat and the reflection pattern is static apart from the changing viewing angle.

## Unedited Chromium captures

The same camera and exposure were used in both builds. Landing starts at eye height 1.590 and depth 11.930. Walking forward takes the viewer to 9.414 for Ahead, Inland and Coast, then 6.672 for Lagoon. Open each image for the full 1080 × 760 capture.

| View | 5cddbd1 | Selected |
| --- | --- | --- |
| Inland | ![Earlier Inland](evidence/TidalOldInland.jpg) | ![Selected Inland](evidence/TidalTryInland.jpg) |
| Coast | ![Earlier Coast](evidence/TidalOldCoast.jpg) | ![Selected Coast](evidence/TidalTryCoast.jpg) |
| Lagoon | ![Earlier Lagoon](evidence/TidalOldLagoon.jpg) | ![Selected Lagoon](evidence/TidalTryLagoon.jpg) |
| Landing | ![Earlier Landing](evidence/TidalOldLanding.jpg) | ![Selected Landing](evidence/TidalTryLanding.jpg) |
| Ahead | ![Earlier Ahead](evidence/TidalOldAhead.jpg) | ![Selected Ahead](evidence/TidalTryAhead.jpg) |

## Verification

The short SwiftShader walking sample took [3.928 seconds before](evidence/TidalOld.log) and [4.046 seconds after](evidence/TidalTry.log) for 13 draws at 880 × 619 internal resolution. That is 3.31 versus 3.21 draws per second. The forward view rose from 257,967 to 261,390 triangles. This single pair suggests a small cost and cannot establish a repeatable slowdown. Software playback remains choppy. Hardware GPU and direct file opening were untested.

Serve the repository root on port 8158. From apollo, rebuild with the first three commands and use a fresh capture prefix. For this run the portable generator wrote to memory and the portable checks used a separate localhost server on port 8398.

```sh
blender -b -t 2 --python-exit-code 1 -P estuary_bake.py
sh build.sh
python pack.py
python estuary_test.py Local index.html
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The [offline run](evidence/TidalReplay.log) passed all 22 chapters, restart and return to the lunar walk. The minimalist interface and emulated touch, zoom and reduced-motion tests also passed.
