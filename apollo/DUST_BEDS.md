# The plain beyond the footprints

Compare the quiet ground at the horizon in [AS11-40-5875](archive/AS11-40-5875.jpg) with the disturbed soil among the foreground objects in [AS11-40-5952](archive/AS11-40-5952.jpg). The undisturbed strip beside the photographed print in [AS11-40-5878](archive/AS11-40-5878.jpg) supplies fine contrast through the existing grain sampler. Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See [individual sources and terms](ARCHIVE.md). No new external imagery.

The previous rim rose abruptly behind the walking patch. A shallower blend beyond the path reduces the ridge and allows the lower plain to show through. The existing distant skyline is retained. Blender recomputes visibility over the changed triangles. The same texture lookup now supplies local coverage and tone alongside the smaller shadow features. Broad variations in dust cover interrupt the repeated pits. Some small fragments are omitted in quieter areas and at distance. The remaining rocks use the rendered triangle heights. Positions, rock shapes, footprints and shadows are interpretive. This is not a surveyed site.

## Browser comparisons

Raw Chromium JPEGs via index.html#moon at 1100 × 760. Field and Plain share an eye position. Near follows the W walk, then Low looks down.

| View | 97841c1 | Selected |
|---|---|---|
| Plain | ![Earlier Plain](evidence/SeaOldPlain.jpg) | ![Selected Plain](evidence/SeaFinalPlain.jpg) |
| Near | ![Earlier Near](evidence/SeaOldNear.jpg) | ![Selected Near](evidence/SeaFinalNear.jpg) |
| Flag | ![Earlier Flag](evidence/SeaOldFlag.jpg) | ![Selected Flag](evidence/SeaFinalFlag.jpg) |
| Low | ![Earlier Low](evidence/SeaOldLow.jpg) | ![Selected Low](evidence/SeaFinalLow.jpg) |
| Field | ![Earlier Field](evidence/SeaOldField.jpg) | ![Selected Field](evidence/SeaFinalField.jpg) |

The most visible difference is the slope just behind the larger stones in Plain and Near. The lower rim shows a broad sunlit bed behind the fragments. Around the flag, the existing tread impressions are easier to distinguish from adjacent dust. The far ground remains soft, occasional streaks are visible on slopes, and the foreground is still rougher than parts of the archive. Fine particles have no separate parallax.

## Measurements

The camera positions match to three decimals. Ten draws walking from Plain to Near took [2.94 seconds before](evidence/SeaOld.log) and [3.10 seconds after](evidence/SeaFinal.log), or 3.40 and 3.22 draws/s on Chromium SwiftShader. An earlier trial at 2.49 draws/s lost too much foreground texture. The selected shader restores grain and reuses existing samples for slope and distance shading. The two changed JPEGs together are about 142 KiB smaller. These are short single runs. Neither version was smooth. Hardware GPU, physical phones and direct file opening were not measured.

Reproduce from apollo with walk dependencies installed and the repository root served at localhost port 8158.

```sh
blender -b -t 2 --python-exit-code 1 -P mare_bake.py
sh sunlight.sh
sh build.sh
python mare_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The portable HTML generated in memory and served on localhost port 8398 passed all 22 chapters after disconnecting Chromium following the initial load. Restart, phone-width return to the Moon, cue fade, menu dismissal, resume, touch zoom and reduced motion passed.
