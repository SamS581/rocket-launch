# A glance across the preparation aisle

Walk forward from Start to Second, then forward and left to Seated. The anonymous figure looks across the aisle, with a small change in angle as you pass. Reduced motion holds the pose still. The old flat shape beneath the chin has been replaced by a knit lining and gathered neckline. The brows taper, the cheeks have warmer undertones and the upper cloth pulls toward one shoulder. Blender recalculated the shading for the new pose. The [first trial](evidence/TiltTrySeated.jpg) left a ragged light edge around the throat.

NASA Kennedy Space Center [69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows a turned head, dark fabric around the ears and pale clothing in a padded chair at the July 3 rehearsal. [NASA reference notes](PREPARATION.md) and [media terms](https://www.nasa.gov/nasa-brand-center/images-and-media/). The pose, expression, glance, skin tones and tailoring are artistic interpretations. The face uses the existing [MakeHuman HM08 CC0 derivative and credits](ATTENDANT.md). No portrait was sampled or new external asset imported.

## Matched Chromium screenshots

The left column uses the original 6cabfb2 captures. All six eye positions and camera inputs match at 1100 × 760. Changes are concentrated in Seated and Second. The face remains stylized, the eyes and mouth do not animate, and the chest still has broad bands of shading.

| View | 6cabfb2 | Selected |
|---|---|---|
| Seated | ![Prior Seated](evidence/WrapSetSeated.jpg) | ![Selected Seated](evidence/TiltSetSeated.jpg) |
| Second | ![Prior Second](evidence/WrapSetSecond.jpg) | ![Selected Second](evidence/TiltSetSecond.jpg) |
| Sleeve | ![Prior Sleeve](evidence/WrapSetSleeve.jpg) | ![Selected Sleeve](evidence/TiltSetSleeve.jpg) |
| Door | ![Prior Door](evidence/WrapSetDoor.jpg) | ![Selected Door](evidence/TiltSetDoor.jpg) |
| Start | ![Prior Start](evidence/WrapSetStart.jpg) | ![Selected Start](evidence/TiltSetStart.jpg) |
| Chair | ![Prior Chair](evidence/WrapSetChair.jpg) | ![Selected Chair](evidence/TiltSetChair.jpg) |

## Reproduction

Serve the repository root at localhost port 8158. From apollo run the following with Blender 4.3.2.

```sh
sh bake_fitting.sh
sh build.sh
python close_seat_test.py Repeat index.html
```

The short W walk took 11 draws in [10.39 seconds previously](evidence/WrapSet.log) and [8.58 seconds in this build](evidence/TiltSet.log). SwiftShader measured 1.06 and 1.28 draws/s in separate sessions. Both were slow. The samples do not establish a speedup. Hardware GPU, physical phones and direct file opening remain untested.

The packed HTML served over localhost passed [offline chapter playback, restart and return to the Moon](evidence/TiltReplay.log). The immersion and accessibility scripts passed their automated checks.
