# Waiting on the pavement

The [NASA KSC-69P-558 rehearsal photograph](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) shows vertical stripes on a light short-sleeved shirt above dark trousers. [NASA S69-39956](archive/0-4.jpg) shows people clustered beside the van on July 16. See [NASA credit and educational reuse notes](PREPARATION.md). The figures are fictional adults. The colors, camera styling and poses are artistic interpretations. The [CC0 MakeHuman base mesh](ATTENDANT.md) supplies anatomy as in the [original group](GROUP.md). No new third-party assets were added.

In Blender all three figures now have continuous rounded elbow bends with tapered forearms or sleeves. The shirts have shaped folds where raised arms pull on the cloth, tucked waist creases, a pocket edge and raised seams. The photographer's camera has a continuous stepped barrel and a recessed blue lens with painted highlights. Local shadows are baked into the exported mesh.

| Eye position | 4b2539b | Updated |
|---|---|---|
| Close | ![Previous Close](evidence/ThresholdNewClose.jpg) | ![Revised Close](evidence/TailoringClose.jpg) |
| Passing | ![Previous Passing](evidence/ThresholdNewPassing.jpg) | ![Revised Passing](evidence/TailoringPassing.jpg) |
| Side | ![Previous Side](evidence/ThresholdNewSide.jpg) | ![Revised Side](evidence/TailoringSide.jpg) |
| Pavement | ![Previous Pavement](evidence/ThresholdNewPavement.jpg) | ![Revised Pavement](evidence/TailoringPavement.jpg) |
| Steps | ![Previous Steps](evidence/ThresholdNewSteps.jpg) | ![Revised Steps](evidence/TailoringSteps.jpg) |

## Reproduction and limits

From apollo, use the pinned base.obj in ATTENDANT.md and serve the repository root on localhost port 8158.

```sh
blender -b -t 2 --python-exit-code 1 -P crowd_bake.py -- /tmp/mhbase.obj
sh build.sh
python attendant_test.py Repeat index.html
```

All five logged eye coordinates agreed to three decimals. In Chromium SwiftShader at 1100 × 760, the buffer was 880 × 608 at rest and 640 pixels wide during the measured walk. The 14 draws took [6.47 seconds previously](evidence/ThresholdNew.json) and [6.63 seconds here](evidence/Tailoring.json), or 2.16 versus 2.11 draws/s. These short runs show slow software rendering and cannot establish a repeatable performance difference. The generated group grew from 369,130 to 544,894 bytes. The changes are most visible beside the group and subtle from the steps. The static faces, finger shapes, hair and stiff collars remain stylized. Thin stripes can alias. Hardware GPU, direct file and physical handset behavior remain untested.

The packed HTML served on loopback passed journey_test.py --offline after initial load through all 22 chapters, restart and phone-width lunar return. immersion_test.py and accessible_test.py passed cue fading, menu dismissal, zoom, touch and reduced motion.
