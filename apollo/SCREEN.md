# A fabric screen in the preparation room

Walk toward the exit, then turn back. The two cabinets now frame a gathered screen. At the far end of the aisle the screen masks the bright line across the wall. Closer to the cabinets, its hem and soft folds move across the field of view as you pass. Start faces the exit and checks the open aisle.

## What the photograph establishes

NASA Kennedy Space Center [69PC-365](https://images.nasa.gov/details/69pc-365) shows pale panels and upholstered seating during the July 3, 1969 rehearsal. See [the reference and credit notes](PREPARATION.md) and [NASA educational media terms](https://www.nasa.gov/nasa-brand-center/images-and-media/). The rear wall is outside that photograph. **The screen is invented set dressing.** Its presence, muted green dye, woven bands, rail, dimensions and relationship to the cabinets are all interpretive. No new photograph, likeness or audio was added.

The original mesh uses two overlapping panels. Folds vary in depth from hanging tabs to hem. Blender recalculated diffuse lighting and floor contacts, and the waxed floor reflection map was regenerated. A separate matte finish excludes the upholstery highlights. The fabric stays still, the pleats remain quite regular and the cabinetry has sharp, clean edges. The composition changes most when looking back.

## Walking comparison

Unedited Chromium images at 1100 × 760. The same script used the root entry point, chapter menu, forward walk and mouse turns. See the [baseline](evidence/BasinOld.log) and [second selected run](evidence/ScreenSolo.log).

| View | 867466d | Screen |
| --- | --- | --- |
| Room | ![Earlier Room](evidence/BasinOldRoom.jpg) | ![New Room](evidence/ScreenSoloRoom.jpg) |
| Return | ![Earlier Return](evidence/BasinOldReturn.jpg) | ![New Return](evidence/ScreenSoloReturn.jpg) |
| Fold | ![Earlier Fold](evidence/BasinOldFold.jpg) | ![New Fold](evidence/ScreenSoloFold.jpg) |
| End | ![Earlier End](evidence/BasinOldEnd.jpg) | ![New End](evidence/ScreenSoloEnd.jpg) |
| Corner | ![Earlier Corner](evidence/BasinOldCorner.jpg) | ![New Corner](evidence/ScreenSoloCorner.jpg) |
| Start | ![Earlier Start](evidence/BasinOldStart.jpg) | ![New Start](evidence/ScreenSoloStart.jpg) |

The four logged eye positions matched at three decimals in the paired captures. The [first selected run](evidence/ScreenSet.log) stopped 0.001 scene units earlier in Room. The original walk overlapped with Blender work, so its 30 draws in 34.32 seconds are a poor performance baseline. The selected repeat without baking took 28.72 seconds for 30 draws, about 1.04 draws per second in SwiftShader at 880 × 608 internally. This is very choppy. No speedup can be inferred. Hardware graphics, physical phones and file URLs were untested.

## Reproduction

Serve the repository root on port 8158 and run from apollo with Blender 4.3.2 and the existing build dependencies.

```sh
sh bake_studio.sh
sh wax_bake.sh
sh build.sh
python linen_test.py Local index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The localhost portable edition passed [22 chapters offline after loading, restart and return to the lunar walk](evidence/ScreenReplay.log), plus the keyboard, hidden interface, emulated touch zoom and reduced motion checks.
