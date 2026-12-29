# Broken stone at the crater overlook

Look at the lower edge of the large stone in **Low**. The earlier version has a thin bright outline against its own shadow. The revision shades the stone according to its clearance above the actual ground triangle and allows both sides of each face to cast shadows. Check **Near** for the change in the silhouette of the smaller pieces against the slope.

The angular group near the upper left of [NASA AS11-40-5953](archive/AS11-40-5953.jpg) shows lit broken faces beside deeply shaded ones. [AS11-40-5952](archive/AS11-40-5952.jpg) shows fragments of different scales in uneven patches. The existing [soil contrast from AS11-40-5878](archive/AS11-40-5878.jpg) remains on the stone surfaces. Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Credits and usage](ARCHIVE.md). These sources inform appearance only. The shapes, distribution and sizes are invented and no new external assets were added.

## Chromium through index.html#moon

| View | 999024d | Selected |
|---|---|---|
| Low | ![Earlier Low](evidence/SunStudyLow.jpg) | ![Revised Low](evidence/ChipStudyLow.jpg) |
| Near | ![Earlier Near](evidence/SunStudyNear.jpg) | ![Revised Near](evidence/ChipStudyNear.jpg) |
| Plain | ![Earlier Plain](evidence/SunStudyPlain.jpg) | ![Revised Plain](evidence/ChipStudyPlain.jpg) |
| Lip | ![Earlier Lip](evidence/SunStudyLip.jpg) | ![Revised Lip](evidence/ChipStudyLip.jpg) |
| Flag | ![Earlier Flag](evidence/SunStudyFlag.jpg) | ![Revised Flag](evidence/ChipStudyFlag.jpg) |

These are full 1100 × 760 frames. Flag and Plain match exactly. The W walk ended about 0.017 scene units apart in Near and Low, and 0.18 apart in Lip. Camera release timing accounts for the offsets. The earlier Low frame comes from the same run as the [previous comparisons](HOLLOW.md).

## Method and reproduction

A first trial produced square-looking blocks with a light seam still visible. The selected Blender bake varies the inclination of intersecting planes and uses uneven ledges, pits and local occlusion sampled with 28 rays per vertex. The renderer reuses 26 shapes across three resolutions. Small chips and distant fragments retain simplified geometry. The broad terrain and horizon are unchanged. The shadows still have pixel steps, some shapes repeat and steep soil can still look stretched.

From apollo run `blender -b -t 2 --python-exit-code 1 -P rim_bake.py` and `sh build.sh`. Serve the repository root on localhost port 8158. With Chromium and Playwright run `python apron_test.py Repeat index.html` and `python shards_motion.py`. The latter serves the working bundle first and then the prior app.js directly from Git.

## Performance and replay

An immediate side step measured [3.57 draws/s before](evidence/ShardsEarlierMotion.json) and [1.50 after](evidence/ShardsCurrentMotion.json). The sample began at different positions and did not wait for texture readiness. With textures ready and a 5.5 second settling time, four alternating side steps at 640 × 492 produced 48 draws in [16.02 seconds before](evidence/ShardsEarlierWarm.json) and [14.96 seconds after](evidence/ShardsCurrentWarm.json), or 3.00 and 3.21 draws/s. The first two passes matched positions exactly. The large slowdown did not repeat. These short SwiftShader runs do not establish a speedup and both are too slow for smooth walking.

The generated portable page passed all 22 chapters offline after localhost loading, restart, narrow-screen lunar revisit, immersion and accessibility checks. Direct file opening, physical phones and hardware GPU performance remain untested.
