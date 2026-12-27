# The flag at Tranquility Base

[![NASA flag scene](archive/AS11-40-5875.jpg)](https://eol.jsc.nasa.gov/DatabaseImages/ISD/highres/AS11/AS11-40-5875.JPG)

**AS11-40-5875** · Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See the [archive register and usage terms](ARCHIVE.md). This is an existing NASA scan. The exhibit uses original geometry and a locally drawn cloth texture. No new third-party media were added.

The photograph shows an upper edge rising toward the pole, a pronounced fold through the stripes, a turned lower corner and diagonal creases across the stars. In the previous scene, the flat upper bar appeared to float above the cloth. The revised flag follows the bar. The folded silhouette stays fixed as the visitor moves. The darkened creases, seams, thread variation and soft color in the shadows are artistic estimates. The fill approximates light through the fabric. The folds and viewing angle are not a measured reconstruction.

## Portable walking comparison

| View | 05a68f1 | Revised |
| --- | --- | --- |
| Start of Moon walk | ![Original flag scene](evidence/bannerOldVista.jpg) | ![Revised scene](evidence/bannerNewVista.jpg) |
| Walk forward and turn | ![Earlier profile](evidence/bannerOldMid.jpg) | ![Revised profile](evidence/bannerNewMid.jpg) |
| Approach and look up | ![Earlier upper edge](evidence/bannerOldCloth.jpg) | ![Revised seams and folds](evidence/bannerNewCloth.jpg) |

The test opens the portable Moon walk at 1100 × 760, holds W to a depth threshold, turns with a mouse drag, walks farther and tilts up with the arrow keys. Serve the repository root on port 8158 and run from apollo using Python Playwright and Chromium.

    git show 05a68f1:Apollo11.html > ../flagPrevious.html
    python banner_test.py bannerOld flagPrevious.html
    python banner_test.py bannerNew Apollo11.html
    python journey_test.py

The first two positions matched to three decimal places at (0, 1.415, 6.350) and (0, 1.444, 3.381). Keyboard release timing put the earlier close view at (−0.692, 1.500, 1.456) and the revised view at (−0.697, 1.500, 1.440), about 0.017 scene units apart. The thread pattern remains synthetic at close range. The exhibit omits the scan's color cast and film borders.

The portable build completed all 22 chapters, restart and the [phone-width shortcut](evidence/phoneMoon.jpg) without browser errors. The narrow viewport still crops the pack. Tests used Chromium SwiftShader on localhost. Physical mobile devices and direct file opening were not tested.
