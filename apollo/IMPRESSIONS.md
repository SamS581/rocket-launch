# Tracks in the dust

In **Boot**, look just right of centre. In **Back**, follow the two marks near the top. The older print shading crosses the colored ridges at a different angle. The new grooves run across the sole at every heading. The change is strongest when looking down, subtle from the flag overview.

## Historical reference

Compare the transverse ridges, displaced lip and one-sided shadow in [NASA AS11-40-5878](archive/AS11-40-5878.jpg) and the overlapping trail in [NASA AS11-40-5875](archive/AS11-40-5875.jpg). Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See [JSC terms](https://eol.jsc.nasa.gov/FAQ/#terms) and the [archive register](ARCHIVE.md). No new third-party content.

The paths are staged. The photos support the general appearance of disturbed soil but do not establish these exact locations or depths. Marks added by the visitor are interpretive. The shading suggests relief without displacing the mesh. Close grooves remain softer and more regular than the photographic print. Stones may interrupt a mark.

## Matched Chromium views

Root index.html#moon at 1100 × 760. The flag view opens at (0, 1.426, 6.350). Press V twice to reach Trail at (−2.160, 1.482, 4.170). Both W walks ended at (−2.003, 1.476, 3.255). Boot looks down and Back turns to face the path.

| View | 325312b | Revised |
|---|---|---|
| Boot | ![Earlier Boot](evidence/PressOldBoot.jpg) | ![Revised Boot](evidence/PressNewBoot.jpg) |
| Back | ![Earlier Back](evidence/PressOldBack.jpg) | ![Revised Back](evidence/PressNewBack.jpg) |
| Trail | ![Earlier Trail](evidence/PressOldTrail.jpg) | ![Revised Trail](evidence/PressNewTrail.jpg) |
| Step | ![Earlier Step](evidence/PressOldStep.jpg) | ![Revised Step](evidence/PressNewStep.jpg) |
| Flag | ![Earlier Flag](evidence/PressOldFlag.jpg) | ![Revised Flag](evidence/PressNewFlag.jpg) |

## Visitor impressions

In a separate 1040 × 800 run, look near the top centre after walking and resetting the view. The eye returns to the opening position. The new impression stays on the soil.

| Before walking | After walking and resetting the view |
|---|---|
| ![Undisturbed](evidence/Pressclean.jpg) | ![New imprint](evidence/Presswalked.jpg) |

The old color pass rotated in canvas coordinates while the height pass used the opposite sign on one axis. Both now use one ground-to-sole transformation and the same irregular boundary, with varied pressure, scuffing and loose edges. The initial contact image is read once, retaining a 4 MiB CPU tone buffer. Each new mark updates a bounded patch of the existing texture. There is no extra per-frame texture lookup.

Six SwiftShader draws took [2.15 seconds before](evidence/PressOld.log) and [2.17 after](evidence/PressNew.log), 2.79 versus 2.76 draws/s. Too short to establish a speed difference. Both were choppy. No physical phone, hardware GPU or direct file test.

Serve the repository root on localhost port 8158. With walk dependencies installed run from apollo.

```
sh build.sh
python impression_test.py Repeat index.html
python tracks_test.py index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The portable export served from memory at localhost port 8398 passed all 22 chapters offline after loading, restart and phone-width return to the Moon. Cue fade, menu dismissal, touch magnification and reduced motion passed separately.
