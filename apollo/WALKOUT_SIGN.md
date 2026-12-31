# Walkout • the reverse of the roadside sign

The July 3 rehearsal [NASA Kennedy KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) shows a pale, blank diamond with rounded corners and a slender upright with a row of holes. The July 16 [NASA S69-39956](archive/0-4.jpg) places the sign beside the group. See [historical context](PREPARATION.md) and [archive credits](ARCHIVE.md).

The former plate leaned away from its support because the rotation order tilted the diamond. The new sheet rotates in its own plane before turning toward the road. A single folded channel follows the back, with cutouts instead of projecting dark cylinders. The larger outline, color, spacing, fasteners and angle are visual estimates. No new photograph or lettering was added. The change is local and the holes become hard to resolve from the steps.

| Chromium | 71b9937 | Revised |
|---|---|---|
| Steps | ![Old](evidence/PlateOldSteps.jpg) | ![New](evidence/PlateNewSteps.jpg) |
| Pavement | ![Old](evidence/PlateOldMiddle.jpg) | ![New](evidence/PlateNewMiddle.jpg) |
| Close | ![Old](evidence/PlateOldClose.jpg) | ![New](evidence/PlateNewClose.jpg) |

Serve the root at localhost port 8158. From apollo run `sh build.sh` and `python sign_views.py Fresh index.html`. Both runs matched at (0, 2.100, 7.332), (0, 1.590, 4.589) and (0, 1.590, 2.527). An overlapping software run timed out before the first capture. The isolated rerun passed with a longer timeout. No hardware benchmark.

[Portable localhost replay](evidence/PlateReplay.log) passed all 22 chapters offline after initial load, restart and chapter selection. The immersion and accessibility tests passed separately.
