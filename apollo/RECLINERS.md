# The chairs along the preparation aisle

Look at the changing height and angle of the padded backs in **Aisle**. In **Chair**, the side rises toward the back and the arm dips under the fabric. Walk forward and turn left for **Seated**, where the wider pillow frames the anonymous museum figure.

## Reference and interpretation

[NASA Kennedy Space Center 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows the July 3, 1969 rehearsal. The broad pale pillow behind the head, thin dark piping, inward creases and rounded arm resting above a continuous upholstered side informed this study. The exhibit uses its existing [NASA panel derivative and credits](ARCHIVE.md#preparation-room-wall-material). See [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). No new external assets.

The number of empty chairs, their individual angles, the loose gloves, striped linens and exact upholstery are artistic choices. The photograph does not document this arrangement on July 16. The linens are original static scenery. The seated figure is unchanged.

## Chromium comparisons

Raw 1100 × 760 captures from index.html with identical exposure and pointer motion. Aisle and Chair share (0, 2.100, 13.930). Both W walks ended at (0, 2.100, 11.868) for Seated and Exit.

| View | de93a75 | Revised |
|---|---|---|
| Aisle | ![Earlier Aisle](evidence/WardOldStart.jpg) | ![Revised Aisle](evidence/WardFinalStart.jpg) |
| Chair | ![Earlier Chair](evidence/WardOldChair.jpg) | ![Revised Chair](evidence/WardFinalChair.jpg) |
| Seated | ![Earlier Seated](evidence/WardOldSecond.jpg) | ![Revised Seated](evidence/WardFinalSecond.jpg) |
| Exit | ![Earlier Exit](evidence/WardOldDoor.jpg) | ![Revised Exit](evidence/WardFinalDoor.jpg) |

The [rejected trial](evidence/WardFitChair.jpg) exposed the long flat span of the old arm through the linen. Subdividing the long faces before shaping the upholstery corrected that visible intersection. The two-sided folds and hems join the existing left and right furniture batches. Blender recomputes visibility for the room and furniture. Some folds still stand proud of the arm, the chair bases look regular and the seated face remains sculpted.

Eleven SwiftShader draws took [8.80 seconds before](evidence/WardOld.log) and [9.06 seconds after](evidence/WardFinal.log). The difference from 1.25 to 1.21 draws/s is a small slowdown on one short sample. Both are choppy. No hardware GPU, physical phone or direct file test.

Serve the repository root on localhost port 8158. From apollo with the walk dependencies installed and Blender 4.3.2 available, run the following.

```
sh bake_studio.sh
sh build.sh
python atelier_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The in-memory portable export on localhost port 8398 passed all 22 chapters offline after loading, restart and a phone-width return to the Moon. Cue fade, menu dismissal, touch magnification and reduced motion passed separately.
