# The seated passengers

[NASA Kennedy Space Center 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows a seated figure during the July 3 rehearsal. Look at the dark fingers, the angle of the forearms, the gathering around bent knees and the yellow boot covers. [NASA S69-39956](archive/0-4.jpg) shows the walkout on July 16. [Source context and permissions](PREPARATION.md).

Neither photograph records this seating arrangement. The two occupants use original anonymous sculpts and poses. No new photographs, scans, likenesses or sound recordings are included.

| Chromium | 48f5345 | Revised |
|---|---|---|
| Entry | ![Previous Entry](evidence/LinenFinalEntry.jpg) | ![Revised Entry](evidence/LoomFinalEntry.jpg) |
| Aisle | ![Previous Aisle](evidence/LinenFinalAisle.jpg) | ![Revised Aisle](evidence/LoomFinalAisle.jpg) |
| Across | ![Previous Across](evidence/LinenFinalAcross.jpg) | ![Revised Across](evidence/LoomFinalAcross.jpg) |
| Ride | ![Previous Ride](evidence/LinenFinalRide.jpg) | ![Revised Ride](evidence/LoomFinalRide.jpg) |
| Glance | ![Previous Glance](evidence/LinenFinalGlance.jpg) | ![Revised Glance](evidence/LoomFinalGlance.jpg) |

The gloves move inward with the wrists while retaining their width. The hands rest at different angles. Boot covers flatten at the floor. Diagonal creases interrupt the repeated sleeve and trouser folds. Offline Blender ray casts estimate how much light reaches each vertex around the collar, lap and clothing seams. This shading follows the existing head turn but cannot react to changes in pose. The clear domes, faces and joint shapes remain stylized.

## Reproduction

The bake ships in the browser bundle. To regenerate after changing the figures, run `python passenger_bake.py` in apollo with Node, walk dependencies and Blender 4.3.2 available. Run `sh build.sh` and serve the repository root on port 8158. Run `python coach_test.py check index.html` from apollo. It follows the public index redirect, advances to the transfer, walks in and turns to face the passenger before continuing into the ride. The road moves with playback time.

The entry, aisle and across-seat eye coordinates match the earlier captures to three decimals. At 1100 × 760 in Chromium SwiftShader the [revised walk](evidence/LoomFinal.json) measured 2.43 draws/s compared with the prior [1.94](evidence/LinenFinal.json) and [2.67](evidence/LinenRepeatFinal.json) runs. The aisle ended at 263,814 submitted triangles in both versions. This falls within prior timing variation and remains slow.

The portable generator output served from memory over localhost passed journey_test.py --offline after loading through 22 chapters, restart and a phone-size lunar revisit. immersion_test.py and accessible_test.py passed. Hardware GPU speed, physical phones and direct file opening were untested.
