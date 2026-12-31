# Looking back through the preparation room

Walk toward the exit, then turn around. Two enamel work areas now flank the end of the aisle. Fold shows cloth over the rolled edge of the counter. End shows the other work surface and its lidded tins. Start checks the forward sightline. The central walking path remains clear.

NASA Kennedy Space Center [69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows a pale foreground surface, vertical wall joints and the reclining chair during the July 3 rehearsal. See [source notes](PREPARATION.md) and [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). The photograph does **not** establish what was behind the camera. The cabinets, textiles, placement, finishes and shelf lights are original period-inspired scenery. No new external assets were added.

Blender recalculated furniture lighting and contact shading. The wax reflection atlas includes the new geometry. The small pool of light beneath each shelf is painted into the backing vertices. The [first trial](evidence/LinenTryRoom.jpg) left the cupboards visually detached. A later [fabric trial](evidence/LinenSetFold.jpg) exposed the back of a one-sided sheet. The final version corrects its orientation. The cabinetry still looks very regular and the linen folds are static.

## Raw Chromium views

Identical camera input and exposure at 1100 × 760. The [earlier](evidence/LinenPrior.log) and [selected](evidence/LinenFinal.log) runs matched at all four eye positions.

| View | 694608f | Selected |
|---|---|---|
| Room | ![Earlier Room](evidence/LinenPriorRoom.jpg) | ![Selected Room](evidence/LinenFinalRoom.jpg) |
| Fold | ![Earlier Fold](evidence/LinenPriorFold.jpg) | ![Selected Fold](evidence/LinenFinalFold.jpg) |
| End | ![Earlier End](evidence/LinenPriorEnd.jpg) | ![Selected End](evidence/LinenFinalEnd.jpg) |
| Corner | ![Earlier Corner](evidence/LinenPriorCorner.jpg) | ![Selected Corner](evidence/LinenFinalCorner.jpg) |
| Return | ![Earlier Return](evidence/LinenPriorReturn.jpg) | ![Selected Return](evidence/LinenFinalReturn.jpg) |
| Start | ![Earlier Start](evidence/LinenPriorStart.jpg) | ![Selected Start](evidence/LinenFinalStart.jpg) |

## Reproduction

Serve the repository root on localhost port 8158. In apollo with Blender 4.3.2 run

```sh
sh bake_studio.sh
sh wax_bake.sh
sh build.sh
python linen_test.py Repeat index.html
```

Three walking segments covered 30 draws in 23.56 seconds before and 22.18 after. SwiftShader averaged 1.27 and 1.35 draws/s respectively. The middle segment slowed from 1.38 to 1.23. One run per build cannot establish a speedup. Both were choppy. Hardware acceleration, physical phones and direct file opening remain untested.

The portable HTML served over localhost passed [offline chapter playback, restart and return to the Moon](evidence/LinenReplay.log). Both immersion and accessibility scripts passed their automated checks.
