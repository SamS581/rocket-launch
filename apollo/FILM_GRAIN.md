# The grain of the lunar plain

Compare **Low** at full size. The granular highlights on the left bank used to sit across the entire surface like grit. Now the shadows pick out broken clumps with smoother patches between them. In **Near**, look below the two foreground stones. The distant skyline is unchanged.

## Raw browser captures

Each pair uses the same eye coordinates and 1100 × 760 Chromium viewport. The walk from Plain to Near uses W. Low looks down from the second position.

| View | 90c9598 | Selected |
|---|---|---|
| Low | ![Before Low](evidence/VeilOldLow.jpg) | ![After Low](evidence/VeilCleanLow.jpg) |
| Near | ![Before Near](evidence/VeilOldNear.jpg) | ![After Near](evidence/VeilCleanNear.jpg) |
| Plain | ![Before Plain](evidence/VeilOldPlain.jpg) | ![After Plain](evidence/VeilCleanPlain.jpg) |
| Field | ![Before Field](evidence/VeilOldField.jpg) | ![After Field](evidence/VeilCleanField.jpg) |
| Flag | ![Before Flag](evidence/VeilOldFlag.jpg) | ![After Flag](evidence/VeilCleanFlag.jpg) |

## Source and interpretation

[AS11-40-5878](archive/AS11-40-5878.jpg), image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See the [source register](ARCHIVE.md), [JSC terms](https://eol.jsc.nasa.gov/FAQ/#terms) and [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). The exhibit uses a derivative of the existing NASA soil photograph. The original remains intact. No endorsement implied.

The [rejected trial](evidence/VeilNewLow.jpg) made a registration cross especially visible below and left of the right-hand stone. Four crosses in the soil crop are now blended out with nearby unmarked material before computing shading. The derived texture stores contrast and two directional differences together. Those differences suggest small changes of slope as light strikes the dust. They cannot recover true surface heights. The photo still tiles and some small pits look too pronounced. The fine grains have no independent parallax.

## Performance and checks

The renderer reuses the photographic sample for the new shading and drops one standalone normal map and its tangent calculation. The new texture uses four bytes per pixel instead of one. The retired 1024-square JPEG remains in the checkout but is omitted from portable exports.

Ten SwiftShader draws took [4.27 seconds before](evidence/VeilOld.log) and [3.17 seconds after](evidence/VeilClean.log), 2.34 and 3.16 draws/s. Both runs went from (−2.370, 1.496, 8.640) to (−4.202, 1.602, 8.749). These short samples vary with host load and exclude initial texture generation. Movement remains slow. No hardware GPU, physical phone or direct file opening was tested.

Serve the repository root on localhost port 8158. From apollo with the walk dependencies installed run the following.

```
sh build.sh
python mare_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The in-memory portable export served on localhost port 8398 passed all 22 chapters offline after loading, restart and the phone-width lunar jump. The separate interface and accessibility checks passed cue fade, menu dismissal, touch zoom and reduced motion.
