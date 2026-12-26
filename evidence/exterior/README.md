# Kestrel exterior study

Historical fallback project, separate from Apollo 11. Original site layout informed by the flat wetlands and built environment in this [Kennedy Space Center overview](https://ntrs.nasa.gov/api/citations/20110015859/downloads/20110015859.pdf#page=2). All dimensions and positions are invented. [Texture and illustration credits](../../walk/materials/README.md).

These are matching eye positions across the entrance, vehicle and tower. Each JSON file includes the exact eye coordinates and renderer draw counters. Software Chromium ran the full quality profile at 960 × 600, eight timed callback intervals per view. Higher callback rate is better. Host load, caching and compilation can affect this short run.

| View | Previous | Revised | Previous / first pass / revised callbacks per second | Previous / revised submitted triangles |
| --- | --- | --- | --- | --- |
| doors | ![Previous doors](before/doors.jpg) | ![Revised doors](after/doors.jpg) | 5.52 / 2.25 / 2.96 | 103546 / 53284 |
| apron | ![Previous apron](before/apron.jpg) | ![Revised apron](after/apron.jpg) | 5.65 / 2.76 / 3.18 | 103416 / 52144 |
| return | ![Previous return](before/return.jpg) | ![Revised return](after/return.jpg) | 5.71 / 1.9 / 2.71 | 17362 / 17836 |
| road | ![Previous road](before/road.jpg) | ![Revised road](after/road.jpg) | 10.67 / 3.93 / 4.32 | 40090 / 39238 |
| pier | ![Previous pier](before/pier.jpg) | ![Revised pier](after/pier.jpg) | 4.9 / 1.98 / 2.41 | 40602 / 44334 |
| lobby | ![Previous lobby](before/lobby.jpg) | ![Revised lobby](after/lobby.jpg) | 5.78 / 2.33 / 3.12 | 17664 / 21396 |
| lift | ![Previous lift](before/lift.jpg) | ![Revised lift](after/lift.jpg) | 7.5 / 4.4 / 6.76 | 66236 / 69248 |

The revised road has a visible canal and natural silhouettes. Curved foliage sheets have limited depth. The lift overlooks banks and water in place of the abrupt green edge. Repeated windows and distant scenery still look artificial. LOD, reduced terrain tessellation and simplified shadow sampling improved the initial pass but the earlier sparse world was faster.

Serve the root on port 8124. From walk/ run npm ci, then python3 exterior_test.py a2a3a89d5c9b4fa82238d6fb37157a1db5162b9e and python3 exterior_test.py. The test injects fixed viewpoints into temporary builds. The normal route uses the actual animated camera.
