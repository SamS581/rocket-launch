# A softer exterior in low sunlight

[AS11-40-5920](https://eol.jsc.nasa.gov/DatabaseImages/ISD/highres/AS11/AS11-40-5920.JPG) shows copper and silver wrapping against dark soil. [AS11-40-5928](https://eol.jsc.nasa.gov/DatabaseImages/ISD/highres/AS11/AS11-40-5928.JPG) shows how the overlapping, reflective lower surfaces contrast with the pale upper silhouette from farther out.

Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Source register](ARCHIVE.md#foil-and-light-references) and [previous Blender material study](SHEEN.md). The same decorative NASA model, original Blender crease tile, baked visibility and NASA AS11-40-5953 material sample are reused. No new third-party assets.

The covering now hangs in shallow scallops. Gathered creases and three curved hems follow the same surface, with the hems combined into one mesh. A silver finish replaces several flat black areas. Copper shadows and brighter folds vary together under the existing low sun. The hems, colors and folds are artistic interpretations. The upper shell remains faceted, the painted rectangles are still flat, and the light clips on some bright edges.

## Walking in Chromium

| Eye-height view | 03e0b4e | Revised |
|---|---|---|
| Wide | ![Before Wide](evidence/MantleOldWide.jpg) | ![After Wide](evidence/MantleFoldWide.jpg) |
| Mid | ![Before Mid](evidence/MantleOldMid.jpg) | ![After Mid](evidence/MantleFoldMid.jpg) |
| Close | ![Before Close](evidence/MantleOldClose.jpg) | ![After Close](evidence/MantleFoldClose.jpg) |
| Base | ![Before Base](evidence/MantleOldBase.jpg) | ![After Base](evidence/MantleFoldBase.jpg) |

Serve the repository root on port 8158. In apollo run `sh build.sh` and `python sheen_test.py check index.html`. The root entry with #moon redirects to the lunar walk. The test changes viewpoint with V, moves sideways and forward and tilts down. Wide, close and downward eye coordinates matched to three decimals. The midpoint differed by 0.001 on X.

[Raw timing and eye coordinates](evidence/MantleWalk.txt) from single 1100 × 760 Chromium SwiftShader runs, including key release. The outer segment went from 3.57 to 3.44 draws per second and the inner from 3.11 to 3.23. The two combined took 12.33 seconds before and 12.30 seconds after for 41 frame increments. Software rendering remains slow. These samples do not establish a speed improvement. The earlier denser version crossed the painted areas and was rejected.

The pack.py output was generated in memory for a localhost test. journey_test.py --offline passed all 22 chapters after initial load, restart and a phone-size lunar revisit. immersion_test.py and accessible_test.py passed. Direct file opening, mobile hardware and hardware GPU speed were not tested.
