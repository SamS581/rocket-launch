# Dust on the lunar suit

The downward view shows the change most clearly. Two scales of the existing high-pass soil sample from beside the print in [AS11-40-5878](archive/AS11-40-5878.jpg) break up the dust on the costume, especially across the toes and lower legs. The tonal contrast follows [AS11-40-5875](archive/AS11-40-5875.jpg) and [AS11-40-5903](archive/AS11-40-5903.jpg). Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See [credits and reuse](ARCHIVE.md). No new external assets were added.

Curved, irregular knee folds replace the repeated hard bands. Blender rebaked the visibility of the entire costume, and soft contact patches under each boot use the existing ground shading atlas. Dust distribution, fold shapes and coverage are artistic estimates. The dust is static and the ground does not deform beneath the figure. The upper suit still looks sculpted.

| View | fae88e3 | Revised |
|---|---|---|
| Rest | ![Earlier Rest](evidence/CuffFinalRest.jpg) | ![Revised Rest](evidence/DustFinalRest.jpg) |
| Suit | ![Earlier Suit](evidence/CuffFinalSuit.jpg) | ![Revised Suit](evidence/DustFinalSuit.jpg) |
| Hands | ![Earlier Hands](evidence/CuffFinalHands.jpg) | ![Revised Hands](evidence/DustFinalHands.jpg) |
| Near | ![Earlier Near](evidence/CuffFinalNear.jpg) | ![Revised Near](evidence/DustFinalNear.jpg) |
| Glass | ![Earlier Glass](evidence/CuffFinalGlass.jpg) | ![Revised Glass](evidence/DustFinalGlass.jpg) |

## Verification

From apollo with the repository root served on localhost port 8158

```sh
export NODE_PATH=../walk/node_modules
../walk/node_modules/.bin/esbuild knee_test.js --bundle --platform=node --outfile=/tmp/knees.cjs
node /tmp/knees.cjs
python lunar_bake.py
sh build.sh
python hand_study.py Repeat index.html
```

The geometry test guards against an oversized trial mesh that extended into the visor reflection. The corrected version passed both bounds and visual review. Chromium SwiftShader at 1100 × 760 matched the five camera coordinates to three decimal places. The opening gesture is time-dependent. The six-draw W segment measured [2.88 seconds before](evidence/CuffFinal.json) and [2.88 seconds after](evidence/DustFinal.json), or 2.08 and 2.09 draws/s. The short runs are slow and do not establish a speed change. No hardware GPU, physical phone or direct file opening test.

The packed HTML served over loopback passed journey_test.py --offline after initial load through all 22 chapters, restart and phone-width lunar return. immersion_test.py and accessible_test.py passed cue fading, menu dismissal, zoom, touch and reduced motion.
