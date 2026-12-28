# A closer view of the lunar suit

Open Moon walk and press V four times. Walk closer with W. The comparison below follows the same route in the portable build.

[![Apollo 11 surface suit reference](archive/AS11-40-5903.jpg)](https://eol.jsc.nasa.gov/DatabaseImages/ISD/highres/AS11/AS11-40-5903.JPG)

**AS11-40-5903** · Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Source register and usage terms](ARCHIVE.md). The existing historical frame was consulted for the folded fabric above the glass, dark binding, subdued gold reflection, striped shoulder patch, pale rectangular chest cover and colored accents below. No new outside material was included.

| Portable Chromium view | b8d5007 | Revised |
| --- | --- | --- |
| Suit study | ![Original figure](evidence/clothOldSuit.jpg) | ![Revised figure](evidence/clothNewSuit.jpg) |
| After W | ![Old visor](evidence/clothOldNear.jpg) | ![Revised hood](evidence/clothNewNear.jpg) |
| Looking down | ![Old chest](evidence/clothOldHands.jpg) | ![Revised shell](evidence/clothNewHands.jpg) |

The anonymous display figure retains its original pose animation. The helmet reflects a snapshot of the reconstructed surroundings. The reflection does not reproduce the photographer or the precise light in the historical frame. The folds, edging, markings and static chest shapes are original visual estimates. The arm angle varies during playback.

## Reproduce

Serve the repository root on port 8158. Run from apollo with Python Playwright and Chromium.

    git show b8d5007:Apollo11.html > ../suitPrevious.html
    python cloth_test.py clothOld suitPrevious.html
    python cloth_test.py clothNew Apollo11.html
    python journey_test.py

Both 1100 × 760 captures started at (−0.110, 1.503, 1.740). Keyboard release timing put the earlier camera at (0.572, 1.498, 1.141) and the revised camera at (0.587, 1.497, 1.127). The close views differ by about 0.021 scene units. Both tilt down six keyboard increments. The gathered hood now wraps over the top and sides, but its folds remain regular and hard shadows can look jagged. The chest cover still looks stiffer than cloth.

The 22-chapter localhost Chromium replay completed through splashdown, restart and the Moon shortcut without browser errors. [Wide view](evidence/moon.jpg) and [phone-width view](evidence/phoneMoon.jpg) show the figure at walking distance. The narrow viewport clips part of the pack. Tests used SwiftShader, with no physical device or direct file verification.

## Looking into the visor

In [NASA AS11-40-5903](archive/AS11-40-5903.jpg), a pale photographer and long shadow appear in the glass, surrounded by a dark inner edge, folded brow and sewn binding. Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See the [original source and usage notes](ARCHIVE.md). No new outside media were added.

The revised display uses a wider padded crown, rippled overhang, lining and rolled edge. A small anonymous copy of the exhibit figure stands across the yard for one reflection capture. Its light fabric is brightened to remain readable against the soil. It casts a real shadow in the captured scene and is removed before the walking view renders. The observer is fixed in the reflection and does not track the visitor. The glass combines a cooler sky tint with warmer ground. Figure placement, tint, reflected orientation and the cloth pattern are artistic interpretations. The lunar module appears on the opposite side from the photo.

The cubemap increased from 128 to 256 pixels per side. That quadruples its pixel count and increases one-time capture cost. Walking still samples a cached image. Testing exposed jagged shadow bands across the crown under grazing light. The two exposed fabric surfaces now use direct lighting and cast shadows, but omit incoming shadow-map samples. This smooths the brow at the expense of local self-shadow detail.

### Chromium comparison

With the repository root served on port 8158 run `python cloth_test.py lensNew index.html` from apollo. The test opens the Moon shortcut, presses V four times, walks using W and tilts up to see the full glass, then down toward the gloves.

View | 2b6e653 | Revised
---|---|---
Suit | ![Earlier Suit](evidence/lensOldSuit.jpg) | ![Revised Suit](evidence/lensNewSuit.jpg)
Near | ![Earlier Near](evidence/lensOldNear.jpg) | ![Revised Near](evidence/lensNewNear.jpg)
Glass | ![Earlier Glass](evidence/lensOldGlass.jpg) | ![Revised Glass](evidence/lensNewGlass.jpg)
Hands | ![Earlier Hands](evidence/lensOldHands.jpg) | ![Revised Hands](evidence/lensNewHands.jpg)

Both source runs started at (−0.110, 1.445, 1.740) and stopped at (0.587, 1.500, 1.127). The arm gesture varies with elapsed time. Software Chromium drew at 880 × 608. The [previous build](evidence/lensOld.json) recorded 2.80 application draws/s and the [revision](evidence/lensNew.json) 2.49. [Four additional runs](evidence/lensRepeats.json) repeated the same test through W release in new, old, old, new order. Medians across the three samples each were 2.97 before and 2.91 after. These short samples do not establish a speed gain or a sustained slowdown. Walking remains choppy. The one-time reflection capture is outside the timed segment.

A disposable pack.py build served on localhost port 8378 passed journey_test.py --offline through all chapters, splashdown, restart and phone-width Moon revisit after initial load. immersion_test.py and accessible_test.py passed. Direct file access and hardware GPU performance remain untested.
