# Lunar walk • cloth in low sunlight

[AS11-40-5903, NASA film scan](archive/AS11-40-5903.jpg) · [NASA original](https://eol.jsc.nasa.gov/DatabaseImages/ISD/highres/AS11/AS11-40-5903.JPG) · [archive register](ARCHIVE.md)

Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Usage terms](https://eol.jsc.nasa.gov/FAQ/#terms). The existing scan is a visual reference only. All new surfaces are original.

Compare the irregular diagonal creasing, dark recesses under the chest and muted lower legs in the scan. The figure remains anonymous. Its folds, pose, dust and illumination are artistic approximations. The glass reflects a simplified virtual scene. The hard outlines on the front, smooth fingers and aliasing at the edges of cast shadows remain visible.

| Chromium walk | cf337a1 | Revised |
|---|---|---|
| Surface suit | ![Old figure](evidence/lunarOldSuit.jpg) | ![Revised figure](evidence/lunarWalkSuit.jpg) |
| After walking | ![Old approach](evidence/lunarOldNear.jpg) | ![Revised approach](evidence/lunarWalkNear.jpg) |
| Tilt up | ![Old hood](evidence/lunarOldGlass.jpg) | ![Revised hood](evidence/lunarWalkGlass.jpg) |
| Tilt down | ![Old cloth](evidence/lunarOldHands.jpg) | ![Revised cloth](evidence/lunarWalkHands.jpg) |

The sleeves and trousers use tapered ridges and valleys with varying direction. Soft shoulder caps, palms and knuckle pads interrupt the regular silhouettes. A Blender BVH samples diffuse visibility across the assembled figure in its rest pose. The browser combines one byte per vertex with a dust gradient and mottled cloth tint. Contact shading moves with the joints and can be inaccurate during the gesture. Direct shadows still come from the scene.

## Reproduction

Serve the repository root on localhost port 8158. From apollo with walk dependencies, Chromium, Python Playwright and Blender 4.3.2 installed, run

```sh
NODE_PATH=../walk/node_modules python lunar_bake.py
sh build.sh
python cloth_test.py check index.html
```

Rebake after a geometry or part order change. The distribution already includes the bake. The script uses a temporary bundle to extract meshes and reuses fitting_bake.py. Visitors need no Blender installation.

## Measured walk

The root index.html#moon redirect led to the interactive exhibit. Four V presses selected the suit. W moved the eye from (−0.110, 1.431, 1.740) to (0.587, 1.505, 1.127) in both versions. The last two images use arrow-key pitch. Camera positions match, but the gesture runs independently of capture timing.

Chromium SwiftShader, 1100 × 760 viewport, 880 × 608 moving canvas. Five frame increments took [1.678 seconds before](evidence/lunarOld.json) and [1.848 seconds after](evidence/lunarWalk.json), or 2.98 and 2.71 draws per second. A denser trial took [2.215 seconds](evidence/lunarFinal.json) and darkened the chest too much. The retained version cuts sleeve and shoulder subdivisions and caps the excess occlusion. The measured walk was still about 9% slower. This short sample cannot establish sustained performance or predict hardware GPU speed.

A fresh pack.py build served on loopback passed journey_test.py --offline through the 22 chapters, restart and phone-size lunar revisit. Networking was disabled after the document loaded. immersion_test.py and accessible_test.py passed, including cue disappearance, Escape, touch magnification and the stationary reduced-motion suit. Direct file opening and physical phones were untested.
