# Looking into the transfer van

[NASA S69-39956, July 16, 1969](archive/0-4.jpg) shows one of the open doors with a rounded dark window, a narrow metal edge, gathered cloth and brown paneling. [Source and educational reuse](ARCHIVE.md). The viewer approaches from the steps, crosses the pavement and looks sideways along the van. The images below are browser captures through the repository index.

| Position | c88e976 | Revised |
|---|---|---|
| Close | ![Previous Close](evidence/ThresholdOldClose.jpg) | ![Revised Close](evidence/ThresholdNewClose.jpg) |
| Pavement | ![Previous Pavement](evidence/ThresholdOldPavement.jpg) | ![Revised Pavement](evidence/ThresholdNewPavement.jpg) |
| Passing | ![Previous Passing](evidence/ThresholdOldPassing.jpg) | ![Revised Passing](evidence/ThresholdNewPassing.jpg) |
| Side | ![Previous Side](evidence/ThresholdOldSide.jpg) | ![Revised Side](evidence/ThresholdNewSide.jpg) |
| Steps | ![Previous Steps](evidence/ThresholdOldSteps.jpg) | ![Revised Steps](evidence/ThresholdNewSteps.jpg) |

The original scenery uses rounded profiles for layered seals and trim, a curved pull and irregular vertical veneer grain. Reflected rays sample an idealized facade and light strip. The reflection moves with the eye but omits people and other movable objects. The second door mirrors the visible one by inference. The circular painting remains an original simplified landscape. The clean wood, repeating pleats, figures and background still look stylized. No new photo assets were imported.

## Reproduce

Serve the repository root at localhost port 8158. From apollo run `sh build.sh` followed by `python attendant_test.py Repeat index.html`. Both SwiftShader passes used Chromium at 1100 × 760, with 880 × 608 resting buffers and 640 pixels across during movement. All five eye coordinates agree at three decimal places. The timed segment covered 14 draws from the steps to the pavement, taking [6.70 seconds before](evidence/ThresholdOld.json) and [6.47 seconds after](evidence/ThresholdNew.json). The difference between 2.09 and 2.16 draws/s is inconclusive. Software walking remains slow. No hardware GPU, physical handset or direct file test.

The portable pack served over loopback passed journey_test.py --offline across all 22 chapters after initial load, restart and the phone-width lunar jump. immersion_test.py and accessible_test.py passed cue fading, menu dismissal, touch, zoom and reduced motion.
