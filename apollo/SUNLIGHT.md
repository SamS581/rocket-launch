# Low sun and reflected landscape

[AS11-40-5903](archive/AS11-40-5903.jpg) shows the small bright figure and terrain inside a darker, warm curved visor. Compare the directional shadows across the site in [AS11-40-5928](https://eol.jsc.nasa.gov/DatabaseImages/ISD/highres/AS11/AS11-40-5928.JPG). Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Credits and usage](ARCHIVE.md). The glass tint and edge response are artistic interpretations. The one-time reflection captures the reconstructed landscape and a stand-in, so it cannot follow the visitor.

## Actual Chromium frames

| Walking view | 6acb1d0 | Revised |
|---|---|---|
| Suit | ![Before Suit](evidence/lightBeforeSuit.jpg) | ![After Suit](evidence/lightAfterSuit.jpg) |
| Near | ![Before Near](evidence/lightBeforeNear.jpg) | ![After Near](evidence/lightAfterNear.jpg) |
| Glass | ![Before Glass](evidence/lightBeforeGlass.jpg) | ![After Glass](evidence/lightAfterGlass.jpg) |
| Hands | ![Before Hands](evidence/lightBeforeHands.jpg) | ![After Hands](evidence/lightAfterHands.jpg) |
| Wide | ![Before Wide](evidence/sunBeforeWide.jpg) | ![After Wide](evidence/sunAfterWide.jpg) |
| Mid | ![Before Mid](evidence/sunBeforeMid.jpg) | ![After Mid](evidence/sunAfterMid.jpg) |
| Close | ![Before Close](evidence/sunBeforeClose.jpg) | ![After Close](evidence/sunAfterClose.jpg) |
| Base | ![Before Base](evidence/sunBeforeBase.jpg) | ![After Base](evidence/sunAfterBase.jpg) |

The suit views share eye coordinates. The arm moves independently. The wide view matches exactly and the moving approach stops within 0.04 scene units of the earlier positions. Examine the chest shadows, sleeve edges, visor horizon and distant struts at full size. The shell and hands still have conspicuously simple silhouettes.

The reflection doubles from 256 to 512 samples per cube edge with mip filtering. In SwiftShader the resting lunar view blends four shadow comparisons and raises the canvas width ceiling from 880 to 1240 pixels. During translation it uses a 640 pixel ceiling and single shadow lookup. Expect some softness while moving and a resolution change on release. Hardware GPUs retain the existing PCFSoft path and receive the visor changes.

## Timing

Serve the root on port 8158 after running sh build.sh in apollo. Run python cloth_test.py lightCheck index.html and python sheen_test.py sunCheck index.html from apollo. Tests entered through the root redirect with #moon and used V, movement and pitch keys. SwiftShader, 1100 × 760 viewport, one run each. Counts include redraws at key release. These short samples are sensitive to scheduling and resolution changes.

| Walk | Before draws/s | After draws/s |
|---|---:|---:|
| Outer approach | 3.47 | 3.73 |
| Near approach | 2.78 | 3.57 |
| Short suit walk | 2.34 | 1.93 |

[Approach logs](evidence/sunWalk.txt) · [Suit before](evidence/lightBefore.json) · [Suit after](evidence/lightAfter.json)

The longer approaches improved, while the short suit walk regressed. Software playback remains slow. Hardware GPU speed and actual phones were untested.

A fresh pack.py export served over localhost passed journey_test.py --offline through 22 chapters, restart and a phone-size lunar revisit after disconnection. immersion_test.py and accessible_test.py passed. Direct file opening was untested.
