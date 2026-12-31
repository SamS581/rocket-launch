# Looking down into the coastal scrub

From the elevated walkway, look inland just beyond the curved road. The old plants reveal intersecting sheets and gaps below their edges. The nearest thickets now have three overlapping irregular crowns each. Their vertices vary in height, spread and exposure toward the morning light. Low clusters break up the roadside grass. Distant scrub retains the earlier lightweight geometry. The mesh still shares one material and the original procedural leaf atlas.

NASA [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show darker low ground between water and pale paved areas. See [archive rights](ARCHIVE.md) and [the original landscape study](COASTAL_SCRUB.md). The photographs do not resolve the species or individual plants. Scale, grouping, shoreline and color are scenic estimates. All new geometry is original. Crowns still look pointed in places and the ground painting blurs at close range.

| Chromium | 97e503e | New scrub |
|---|---|---|
| Inland | ![Earlier Inland](evidence/GrovePriorInland.jpg) | ![Selected Inland](evidence/GroveLayerInland.jpg) |
| Coast | ![Earlier Coast](evidence/GrovePriorCoast.jpg) | ![Selected Coast](evidence/GroveLayerCoast.jpg) |
| Lagoon | ![Earlier Lagoon](evidence/GrovePriorLagoon.jpg) | ![Selected Lagoon](evidence/GroveLayerLagoon.jpg) |
| Landing | ![Earlier Landing](evidence/GrovePriorLanding.jpg) | ![Selected Landing](evidence/GroveLayerLanding.jpg) |

Serve the repository root on port 8158. From apollo run `sh build.sh` then `python estuary_test.py Fresh index.html`. [Before](evidence/GrovePrior.log) and [after](evidence/GroveLayer.log) used the same 1080 × 760 viewport, exposure, heading changes and eye height. The initial camera matched at z 11.930. Keyboard release differed slightly at the next two stops, 9.414 versus 9.431 and 6.672 versus 6.689.

At the first walking stop the scene increased from 251,602 to 271,174 triangles. The short 13-draw samples recorded 2.32 and 4.08 draws/s in software Chromium SwiftShader. The browser processes overlapped under different loads. Both were choppy and a speedup cannot be inferred. Hardware GPU and direct file opening remain untested.

[Portable localhost replay](evidence/GroveReplay.log) passed 22 chapters offline after loading, restart and chapter selection. The separate immersion and accessibility checks passed.
