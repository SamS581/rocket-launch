# Preparation room seating

Look beneath the rolled arms in Chair and Sleeve. The earlier thin legs and raised side pads left a gap below the upholstery. All four chairs now have bowed panels that run down to a low base, a higher sweep into the back, and piping following the curved edges. Blender recalculated the diffuse lighting on the furniture and the contact shadows around the room. The [first trial](evidence/WrapNewChair.jpg) left a metal end protruding through the front. The selected version removes it and carries the padded arm farther up the rear curve.

NASA Kennedy Space Center [69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows the upholstered side, pale head cushion, dark binding and darker lower seat during the July 3 rehearsal. [Reference notes](PREPARATION.md) and [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) cover this educational use. No new external assets. The shell profile, lower edge, upholstery colors, chair spacing and creases are original interpretations. This photograph cannot establish the July 16 arrangement. The rear arm junction still reads as a heavy seam, the chairs repeat, and the seated figure remains visibly sculpted.

## Raw browser captures

Identical camera inputs, exposure and logged eye positions in Chromium at 1100 × 760. Start and Chair are at the rear, Second and Door are farther down the aisle, then Seated and Sleeve are after walking forward and left.

| View | 4977b16 | Selected |
|---|---|---|
| Chair | ![Prior Chair](evidence/ShellPriorChair.jpg) | ![Selected Chair](evidence/WrapSetChair.jpg) |
| Sleeve | ![Prior Sleeve](evidence/ShellPriorSleeve.jpg) | ![Selected Sleeve](evidence/WrapSetSleeve.jpg) |
| Second | ![Prior Second](evidence/ShellPriorSecond.jpg) | ![Selected Second](evidence/WrapSetSecond.jpg) |
| Door | ![Prior Door](evidence/ShellPriorDoor.jpg) | ![Selected Door](evidence/WrapSetDoor.jpg) |
| Start | ![Prior Start](evidence/ShellPriorStart.jpg) | ![Selected Start](evidence/WrapSetStart.jpg) |
| Seated | ![Prior Seated](evidence/ShellPriorSeated.jpg) | ![Selected Seated](evidence/WrapSetSeated.jpg) |

## Reproduce

Serve the repository root on localhost port 8158. From apollo run the following with Blender 4.3.2 installed.

```sh
sh bake_studio.sh
sh build.sh
python close_seat_test.py Repeat index.html
```

Across 11 draws the [earlier walk](evidence/ShellPrior.log) measured 0.87 draws/s and the [selected walk](evidence/WrapSet.log) 1.06 on SwiftShader. Both were choppy. One sample per build cannot establish a performance improvement. Hardware acceleration, physical phones and direct file opening were not tested.

The portable HTML served on localhost passed [offline playback, restart and return to the Moon](evidence/WrapReplay.log). The immersion and accessibility scripts passed their automated checks.
