# A closer look at the surface experiments

In **Moon walk**, press V five times from the flag to see the reflector, then once more to see the passive seismic experiment. Walk closer with W or a sustained press. Escape or a tap opens the menu. Choose **Inspect equipment photograph** to examine the NASA frame at that stop. Close the photograph with Escape. One more V returns to the flag.

| Original NASA scan | First-person exhibit | After walking closer |
| --- | --- | --- |
| [AS11-40-5952](archive/AS11-40-5952.jpg) | ![Reflector](evidence/field5952.jpg) | ![Approach](evidence/near5952.jpg) |
| [AS11-40-5953](archive/AS11-40-5953.jpg) | ![Seismic exhibit](evidence/field5953.jpg) | ![Approach](evidence/near5953.jpg) |

Both scans are courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See [archive sources and educational usage](ARCHIVE.md). The original files remain intact. The copper wrap samples contrast from a small region of the photographed folds. The 3D silhouettes are static artistic approximations. Visitors see the equipment much closer together and nearer Eagle than at the historic site. The trail, orientation, relative heights and object placement were staged for the walk.

| Prior | Revised |
| --- | --- |
| ![Earlier view of Eagle](evidence/eagleBeforeField.jpg) | ![Lower lighting and equipment](evidence/eagle.jpg) |
| ![Prior cabin](evidence/cabinBeforeField.jpg) | ![Fabric and trim](evidence/windowWide.jpg) |
| ![Procedural wrap](evidence/fieldBeforeFilm.jpg) | ![Photographic detail](evidence/field5953.jpg) |

The low light and long shadows in NASA's surface photography informed the revised directional light and fill. This is an estimated lighting study. It does not recover the precise Sun position or exposure at a particular instant. The Eagle view uses a fixed camera stop. The cabin shots are sampled during motion, so timing varies. The last row compares the first wrap with the photo-textured version and slightly softer folds. The overhead lamp and cloth trim take cues from [NASA AS11-36-5390](archive/0-15.jpg). The panel markings remain decorative.

## Check the portable edition

Serve the repository root with python -m http.server 8158 and run the following from apollo with Chromium and Python Playwright installed.

    python field_test.py
    python window_test.py
    python verify.py Apollo11.html#moon
    python journey_test.py
    python movement_test.py
    python tracks_test.py

The field test opens both scans, verifies the image identifiers and 4400-pixel width, walks toward each prop and wraps back to the first view. The window test checks pause, lean, looking around and the cut to the historical photograph.

## Measured checks

The equipment walk moved from (−2.370, 1.470, 8.640) to (−2.689, 1.488, 7.945) at the reflector, and from (−5.780, 1.462, 8.480) to (−5.850, 1.458, 7.740) at the seismic display. The portable replay continued through splashdown, returned to breakfast and jumped back to the Moon at phone width.

The [walking sample](evidence/movement.json) recorded 14 renders in 3.094 seconds at 880 × 676, about 4.52 renders per second in software Chromium. The small sample is sensitive to host load. Walking remains visibly choppy here. Hardware graphics, physical phones and direct file opening remain unverified.
