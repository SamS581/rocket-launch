# The lunar suit at arm’s length

The previous figure had spherical palms, separate bead-like fingertips and blue box-shaped footwear. The new costume uses folded palm surfaces with edge piping, tapered curled fingers, dark pads, wider toes, gathered ankle cloth and layered sole edges. Curves are generated in Three.js and Blender traces short rays around the complete figure to bake shading between folds at rest. Both boots share material batches. The original arm motion remains.

## Historical evidence

Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See the [source and usage register](ARCHIVE.md).

* [AS11-40-5903](archive/AS11-40-5903.jpg) shows the contrast between the gloves and bright sleeve fabric.
* [AS11-40-5875](archive/AS11-40-5875.jpg) shows the side silhouette and dusty feet.
* [AS11-40-5878](archive/AS11-40-5878.jpg) shows a print with rounded ends and transverse ridges.

These views guide the appearance at walking distance. The close seams, colors and shapes are invented. The figure is an anonymous display model. No new photographs or third-party models were added.

## Chromium comparison

Open the Moon walk via index.html#moon, press V four times, walk toward the figure and look down. Rest gives the clearest comparison. The camera path matches, though the arm can be at different phases in the first shot.

| View | 346a1ae | Revised |
|---|---|---|
| Rest | ![Earlier Rest](evidence/CuffBeforeRest.jpg) | ![Revised Rest](evidence/CuffFinalRest.jpg) |
| Suit | ![Earlier Suit](evidence/CuffBeforeSuit.jpg) | ![Revised Suit](evidence/CuffFinalSuit.jpg) |
| Hands | ![Earlier Hands](evidence/CuffBeforeHands.jpg) | ![Revised Hands](evidence/CuffFinalHands.jpg) |
| Near | ![Earlier Near](evidence/CuffBeforeNear.jpg) | ![Revised Near](evidence/CuffFinalNear.jpg) |
| Glass | ![Earlier Glass](evidence/CuffBeforeGlass.jpg) | ![Revised Glass](evidence/CuffFinalGlass.jpg) |

Serve the repository root on localhost port 8158 and run from apollo

```sh
NODE_PATH=../walk/node_modules python lunar_bake.py
sh build.sh
python hand_study.py Repeat index.html
```

On SwiftShader at 1100 × 760 the same six-draw W segment went from [2.79 seconds](evidence/CuffBefore.json) to [2.88 seconds](evidence/CuffFinal.json), 2.15 versus 2.08 draws/s. A separate baseline measured 1.89 draws/s. The sample is too short for a reliable speed comparison. Both runs were sluggish. Eye positions matched at three decimals from (−0.110, 1.431, 1.740) to (0.587, 1.505, 1.127). No hardware GPU, physical phone or direct file opening test.

The overboots still look too clean, finger poses are fixed within each glove, piping can alias and some sleeve trim intersects the folds. The hood and chest remain visibly sculpted.

The packed HTML served over loopback passed journey_test.py --offline after initial load through all 22 chapters, restart and phone-width lunar return. immersion_test.py and accessible_test.py passed cue fading, menu dismissal, zoom, touch and reduced motion.
