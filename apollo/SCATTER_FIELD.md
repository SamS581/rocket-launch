# Across the crater rim

The near view shows how a patch of scattered fragments breaks up the smoother ground around the bowl. Compare the uneven distribution of small pieces around the foreground objects in [AS11-40-5952](archive/AS11-40-5952.jpg), the broken faces and shadowed chips in [AS11-40-5953](archive/AS11-40-5953.jpg), and the low skyline in [AS11-40-5875](archive/AS11-40-5875.jpg). The existing sample of undisturbed soil beside the print in [AS11-40-5878](archive/AS11-40-5878.jpg) supplies a contrast field to vary the density of smaller pieces. Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See [credits and usage](ARCHIVE.md). No new external assets were added.

Blender rounds the transitions between fracture faces, adds shallow chips and bakes local occlusion. Short groups of modeled fragments trail away from larger pieces. Small pits and debris use a baked relief texture with shadows derived from Blender height profiles. The material blends a second scale of this texture across the middle distance. Broad low banks interrupt the previous straight horizon. The new surface has slightly warmer highlights. The profiles and positions are artistic estimates, without geographic registration.

| View | 820ec3c | Revised |
|---|---|---|
| Near | ![Earlier Near](evidence/BasinAfterNear.jpg) | ![Revised Near](evidence/ScatterFieldNear.jpg) |
| Plain | ![Earlier Plain](evidence/BasinAfterPlain.jpg) | ![Revised Plain](evidence/ScatterFieldPlain.jpg) |
| Low | ![Earlier Low](evidence/BasinAfterLow.jpg) | ![Revised Low](evidence/ScatterFieldLow.jpg) |
| Flag | ![Earlier Flag](evidence/BasinAfterFlag.jpg) | ![Revised Flag](evidence/ScatterFieldFlag.jpg) |
| Field | ![Earlier Field](evidence/BasinAfterField.jpg) | ![Revised Field](evidence/ScatterFieldField.jpg) |

## Reproduce

Serve the repository root on localhost port 8158. From apollo run

```sh
blender -b -t 2 --python-exit-code 1 -P rim_bake.py
blender -b -t 2 --python-exit-code 1 -P apron_bake.py
sh sunlight.sh
blender -b -t 2 --python-exit-code 1 -P chip_profiles.py
python chip_bake.py
sh build.sh
python mare_test.py Repeat index.html
```

Chromium SwiftShader at 1100 × 760 matched all five logged camera positions to three decimals. Ten draws walking from Plain to Near took [4.71 seconds previously](evidence/BasinAfter.log) and [3.10 seconds here](evidence/ScatterField.log), 2.12 and 3.23 draws/s. Both are slow. Separate short runs cannot isolate a performance change. The chip texture grew from 1.45 to 2.50 MB. Fine debris has no independent parallax, the distant texture can streak and some patches look rougher than the archival images. Hardware GPU, direct file and physical phone performance were not tested.

The packed HTML served over loopback passed journey_test.py --offline after initial load through all 22 chapters, restart and phone-width lunar return. immersion_test.py and accessible_test.py passed cue fading, menu dismissal, zoom, touch and reduced motion.
