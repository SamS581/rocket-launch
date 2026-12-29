# Beside the preparation chair

The earlier figure had a smooth face and a gap above the suit. Moving forward and sidestepping brings both into the foreground. These Chromium captures compare 0ce1138 with the revised figure through the repository index. Each pair uses the same keyboard walk and mouse look. The head, collar and cloth are part of the walkable scene.

| View | Earlier | Revised |
|---|---|---|
| Seated | ![Earlier Seated](evidence/AnonBaseSeated.jpg) | ![Updated Seated](evidence/AnonFinalSeated.jpg) |
| Sleeve | ![Earlier Sleeve](evidence/AnonBaseSleeve.jpg) | ![Updated Sleeve](evidence/AnonFinalSleeve.jpg) |
| Second | ![Earlier Second](evidence/AnonBaseSecond.jpg) | ![Updated Second](evidence/AnonFinalSecond.jpg) |
| Start | ![Earlier Start](evidence/AnonBaseStart.jpg) | ![Updated Start](evidence/AnonFinalStart.jpg) |
| Door | ![Earlier Door](evidence/AnonBaseDoor.jpg) | ![Updated Door](evidence/AnonFinalDoor.jpg) |
| Chair | ![Earlier Chair](evidence/AnonBaseChair.jpg) | ![Updated Chair](evidence/AnonFinalChair.jpg) |

## Visual evidence and rights

[NASA Kennedy Space Center 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows the July 3 rehearsal. Compare the dark neck opening, light cap with dark sides, slack fabric around the elbows and knees and dark hands over the chair arms. See [catalog and educational reuse notes](PREPARATION.md). The photograph informed styling only for this pass. No facial pixels, insignia or identity were copied. The sitter is a fictional adult.

The head and neck adapt the [MakeHuman HM08 base mesh and CC0 1.0 release documented here](ATTENDANT.md), credited to Data Collection AB, Joel Palmius and Jonas Hauquier. Blender extracts and reshapes the mesh, adds skin color variation and packs it for the existing renderer. The brows, eyes, costume trim and cloth folds are original. The room and figure shading were baked again together.

## Reproduce

Download the pinned base.obj linked in ATTENDANT.md. The generator checks its digest. From apollo with the repository root served on localhost port 8158 run

```sh
blender -b -t 2 --python-exit-code 1 -P sitter_head.py -- /tmp/mhbase.obj
sh bake_fitting.sh
sh bake_studio.sh
sh build.sh
python close_seat_test.py Repeat index.html
```

## Measurements and limits

At 1100 × 760 with SwiftShader drawing 880 × 608, the forward segment from (0, 2.100, 13.930) to (0, 2.100, 11.868) took 6.58 seconds before and 8.49 seconds after for 11 draws each. That is 1.67 versus 1.30 draws/s, a roughly 22% drop in this short sample. A preliminary variation also ran at 1.31. Timing includes browser scheduling and does not isolate the cost of geometry. Both are sluggish. The final seated and sleeve views share the translated eye position (−0.680, 2.100, 10.940).

The skin still has simple pigment shading and a fixed gaze. The cap edge, gloves and chest trim remain sculpted, and the folds do not deform with motion. The archival view is brighter and the seated pose more relaxed. Hardware GPU speed, physical phones and direct file opening were not tested.

The packed HTML served on loopback passed journey_test.py --offline (22 chapters, restart, phone-width lunar return), immersion_test.py and accessible_test.py in Chromium. Offline mode began after the initial load.
