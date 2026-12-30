# Low ground beyond the visitor path

Look just above the central pair of rocks in **Plain**, then step forward in **Near**. Several ridges previously combined into a steep bank. The revised ground exposes a wider area of fine soil beyond the stones, with a few surviving rims and partly buried fragments. In **Flag**, the change is visible across the lower background behind the long shadow.

## Evidence and limits

Compare the broad, low ground beyond the shadows in [AS11-40-5875](archive/AS11-40-5875.jpg), the broken middle ground in [AS11-40-5952](archive/AS11-40-5952.jpg) and the rougher foreground in [AS11-40-5953](archive/AS11-40-5953.jpg). Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See [JSC terms](https://eol.jsc.nasa.gov/FAQ/#terms), [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) and [individual archive credits](ARCHIVE.md). These existing photographs informed the original geometry. No new external media or endorsement.

The layered ground is artistic. The references cannot establish the distribution, scale or depth of these specific hollows. The far skyline is retained. Some distant areas now look soft and sparse, the foreground remains coarse, and the closest rocks and repeated grain still read as digital.

## Raw Chromium captures

The root entry at index.html#moon opened at 1100 × 760. Both versions recorded the same camera coordinates to three decimals. Plain and Field share a position, Near follows the W walk and Low looks down.

| View | b0b3704 | Revised |
|---|---|---|
| Plain | ![Before Plain](evidence/FlatsOldPlain.jpg) | ![After Plain](evidence/FlatsNewPlain.jpg) |
| Near | ![Before Near](evidence/FlatsOldNear.jpg) | ![After Near](evidence/FlatsNewNear.jpg) |
| Flag | ![Before Flag](evidence/FlatsOldFlag.jpg) | ![After Flag](evidence/FlatsNewFlag.jpg) |
| Field | ![Before Field](evidence/FlatsOldField.jpg) | ![After Field](evidence/FlatsNewField.jpg) |
| Low | ![Before Low](evidence/FlatsOldLow.jpg) | ![After Low](evidence/FlatsNewLow.jpg) |

## Build and validation

Blender generates irregular shallow shelves and rebakes daylight against the final mesh. The renderer limits overlapping relief outside the central path, embeds rocks in sheltered patches and skips tiny exposed tips at distance. The triangle grid and soil shader stay unchanged. The daylight JPEG is 45,539 bytes smaller.

With walk dependencies installed, serve the repository root at localhost port 8158. Run from apollo with Blender 4.3.2.

```
blender -b -t 2 --python-exit-code 1 -P apron_bake.py
sh sunlight.sh
sh build.sh
python mare_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The portable export served from memory on localhost port 8398 passed all 22 chapters with Chromium offline after loading. Restart, phone-width chapter jump, cue fade, menu dismissal, touch zoom and reduced motion passed. Hardware GPU, physical phones and direct file opening remain untested.

SwiftShader repeat test on localhost port 8522 with the two builds served in sequence and no concurrent bake. Ten draws took [3.71 seconds before](evidence/FlatsBefore.log) and [2.95 seconds after](evidence/FlatsAfter.log), or 2.70 and 3.39 draws/s. The original capture runs measured 2.38 and 3.87 draws/s, but a Blender bake overlapped the baseline session. The short runs vary substantially. Neither version is smooth.
