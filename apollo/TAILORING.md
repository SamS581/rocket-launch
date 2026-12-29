# Seated visitor study

[NASA KSC 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) · [Reference context and usage](PREPARATION.md) · [CC0 mesh attribution](ATTENDANT.md)

The July 3 rehearsal photograph shows a reclined sitter with a dark cap edge, hands draped over the armrests, folds above and below the knees and light flaps over the thighs. The exhibit uses those cues for an anonymous fictional adult. The face remains a derivative of the CC0 MakeHuman mesh. No face pixels, insignia or other new archive material were copied. The costume details are unmarked decoration.

## Eye-height comparisons

Raw browser JPEGs from the root index.html, Chromium at 1100 × 760. Walk forward from the aisle, then forward and left toward the seat. The last pair of camera directions differs in pitch. Corresponding positions across builds agree to 0.001 exhibit unit.

| View | 2aad8ae | Selected |
|---|---|---|
| Second | ![Before Second](evidence/VisitorBeforeSecond.jpg) | ![Selected Second](evidence/VisitorFinalSecond.jpg) |
| Seated | ![Before Seated](evidence/VisitorBeforeSeated.jpg) | ![Selected Seated](evidence/VisitorFinalSeated.jpg) |
| Sleeve | ![Before Sleeve](evidence/VisitorBeforeSleeve.jpg) | ![Selected Sleeve](evidence/VisitorFinalSleeve.jpg) |
| Start | ![Before Start](evidence/VisitorBeforeStart.jpg) | ![Selected Start](evidence/VisitorFinalStart.jpg) |
| Door | ![Before Door](evidence/VisitorBeforeDoor.jpg) | ![Selected Door](evidence/VisitorFinalDoor.jpg) |
| Chair | ![Before Chair](evidence/VisitorBeforeChair.jpg) | ![Selected Chair](evidence/VisitorFinalChair.jpg) |

The change is most visible from beside the trolley. At the far end of the aisle the difference is small. The shoulders sit farther back and the head tips sideways. The middle finger has the greatest reach and the little finger has about 69% of its nominal curve length parameter. These are artistic proportions, not measurements of the person pictured. A first version left a gap under the lap flaps. The selected geometry turns the edges down and softens the wrist transition. The pockets still look stiff, the glove highlights are broad and the face remains visibly sculpted.

The sitter keeps one merged body mesh and a separate head for the existing glance. Blender re-bakes diffuse visibility on the revised shape. A shared material adds cloth grain and a brighter overhead reflection to the dark gloves. The compact passenger costumes keep their previous shapes.

## Performance

The same first 11 draws on SwiftShader measured 1.59 draws/s before and 1.44 after, approximately 9% slower. The discarded first trial measured 1.25. These short runs include resolution changes and cannot isolate host load. None were smooth. Hardware GPU and physical mobile performance have not been measured.

Raw output below shows the earlier and selected runs. Each timing array lists browser milliseconds, draw count, eye, buffer width and height.

```text
Start 0.000,2.100,13.930
Chair 0.000,2.100,13.930
[22759, 3, '0.000,2.100,13.930', 880, 608] [29687.20000001788, 14, '0.000,2.100,11.868', 880, 608] 1.587713980539189
Second 0.000,2.100,11.868
Door 0.000,2.100,11.868
Seated -0.680,2.100,10.940
Sleeve -0.680,2.100,10.940
Start 0.000,2.100,13.930
Chair 0.000,2.100,13.930
[22747.69999998808, 3, '0.000,2.100,13.930', 880, 608] [30388.80000001192, 14, '0.000,2.100,11.868', 880, 608] 1.4395833060640062
Second 0.000,2.100,11.868
Door 0.000,2.100,11.868
Seated -0.680,2.100,10.939
Sleeve -0.680,2.100,10.939
```

Run from apollo with the repository root served on localhost port 8158, Blender installed and walk dependencies available.

```sh
sh bake_fitting.sh
sh build.sh
python close_seat_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

Tests passed on the portable document generated in memory and served on localhost port 8398. The 22-chapter run disconnected after initial load and checked restart and a narrow-screen jump to the Moon. Separate checks covered cue fade, menu dismissal and resume, touch magnification and reduced motion. Direct file opening remains unverified.
