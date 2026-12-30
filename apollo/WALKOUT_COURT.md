# Dawn at the walkout

From the steps, look at the shaded panels above the van and the patches of grass flanking the path. Down on the pavement, turn toward the onlookers. A second plane of architecture behind them now separates the sidewalk from the painted treeline. The oblique views show the most change. The forward view retains the earlier staging.

## History and inference

[NASA S69-39956](archive/0-4.jpg) shows a patch of green beside the rail at lower left and a deep blue building face behind the group on July 16. [NASA Kennedy Space Center KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) provides a clearer daytime view of the grass, framed window band and canopy during the July 3 rehearsal. See [source context](PREPARATION.md), [archive register](ARCHIVE.md) and [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). These photographs served as visual references. All added scenery is original.

The photographs do not establish the lengths of the wings, the arrangement beyond the group, planting on both sides, blinds, or exact dawn colors. Those are scenic extensions, with no geographic registration. East and West are camera labels only. The road and horizon still have a finite set boundary. Repeated bays, the static grass, flat distant glass and sculpted people remain visible limitations.

## Raw Chromium views

1100 × 760 from index.html with identical exposure, camera turns and W walks. Both runs recorded the same eye positions, starting at (0, 2.100, 7.332), moving to (0, 1.590, 4.589) and finally (0, 1.590, 2.527).

| View | 59f3de2 | Selected |
|---|---|---|
| Verge | ![Earlier Verge](evidence/LawnOldVerge.jpg) | ![Revised Verge](evidence/LawnFinalVerge.jpg) |
| West | ![Earlier West](evidence/LawnOldWest.jpg) | ![Revised West](evidence/LawnFinalWest.jpg) |
| East | ![Earlier East](evidence/LawnOldEast.jpg) | ![Revised East](evidence/LawnFinalEast.jpg) |
| Steps | ![Earlier Steps](evidence/LawnOldSteps.jpg) | ![Revised Steps](evidence/LawnFinalSteps.jpg) |
| Pavement | ![Earlier Pavement](evidence/LawnOldPavement.jpg) | ![Revised Pavement](evidence/LawnFinalPavement.jpg) |
| Across | ![Earlier Across](evidence/LawnOldAcross.jpg) | ![Revised Across](evidence/LawnFinalAcross.jpg) |
| Return | ![Earlier Return](evidence/LawnOldReturn.jpg) | ![Revised Return](evidence/LawnFinalReturn.jpg) |

## Selection and performance

The [initial grass trial](evidence/LawnNewVerge.jpg) left a gap and a raised green edge. Lower turf, modeled blades and shadow at the borders now meet the recess. The final pass reduces near tuft density from 370 to 260 groups per square scene unit and shades the window recesses with partial blinds. The static wings and turf surfaces share one mesh, with a separate blade batch for each side.

Fourteen SwiftShader draws from Steps to Pavement took [6.58 seconds before](evidence/LawnOld.json) and [6.23 seconds after](evidence/LawnFinal.json). That is 2.13 versus 2.25 draws/s. A single short walk does not establish a sustained improvement. Both were choppy. Hardware GPU, physical phones and direct file playback were not tested.

Serve the repository root on localhost port 8158. From apollo with the walk dependencies installed run the following.

```
sh build.sh
python court_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The in-memory portable export on localhost port 8398 passed all 22 chapters offline after loading, restart and the phone-width return to the Moon. Cue fade, menu dismissal, touch magnification and reduced motion passed separately.
