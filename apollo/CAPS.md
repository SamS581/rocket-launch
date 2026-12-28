# The passengers behind the glass

[NASA 69PC-365, rehearsal at Kennedy Space Center](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows a light crown, dark side fabric and fine trim near the cheeks. [NASA S69-39956, walkout](archive/0-4.jpg) provides the launch-day context. [Image credits and usage](PREPARATION.md).

The photograph informed the costume only. Both faces are original fictional sculpts. No facial scan, portrait texture or historical likeness was used. Their expression, posture and seats are artistic choices.

| Chromium view | b69475a | Revised |
|---|---|---|
| Entry | ![Earlier Entry](evidence/LoomFinalEntry.jpg) | ![Revised Entry](evidence/CapFinalEntry.jpg) |
| Aisle | ![Earlier Aisle](evidence/LoomFinalAisle.jpg) | ![Revised Aisle](evidence/CapFinalAisle.jpg) |
| Across | ![Earlier Across](evidence/LoomFinalAcross.jpg) | ![Revised Across](evidence/CapFinalAcross.jpg) |
| Ride | ![Earlier Ride](evidence/LoomFinalRide.jpg) | ![Revised Ride](evidence/CapFinalRide.jpg) |
| Glance | ![Earlier Glance](evidence/LoomFinalGlance.jpg) | ![Revised Glance](evidence/CapFinalGlance.jpg) |

The passengers now have a continuous cloth crown with a curved brow edge, padded side panels and narrow binding that follow the head turn. Jaw and eyelid contours, cheek warmth, lower-face shading and a softer highlight response give skin a separate appearance from the costume. Blender sampled visibility on the assembled mesh again. The eyes and fine color variation remain vertex shading, with no independent gaze or blinking. Glass reflections are approximate.

## Reproduction

In apollo run `python passenger_bake.py` with Blender 4.3.2, Node and walk dependencies to regenerate the included bake. Run `sh build.sh`. Serve the repository root on localhost port 8158 and run `python coach_test.py check index.html` from apollo. This follows the root redirect, advances twice, walks aboard, turns across the aisle and enters the moving scene. Scenery outside changes with playback timing.

The 1100 × 760 SwiftShader walk ended with [276,846 triangles and 1.94 draws/s](evidence/CapFinal.json), compared with [263,814 and 2.43](evidence/LoomFinal.json) previously. The eye positions match to three decimals. The added detail costs geometry and the software walk was slower. Hardware rendering remains unmeasured.
