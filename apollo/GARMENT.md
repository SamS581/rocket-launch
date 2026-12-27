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
