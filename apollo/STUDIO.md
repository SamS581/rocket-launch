# White Room • cloth and light study

[Reference photograph, NASA 69HC704](archive/1-21.jpg) · [NASA original](https://www.nasa.gov/wp-content/uploads/2023/03/450111main_69HC704_full.jpg) · [comparison and provenance](WHITE_ROOM.md) · [media rights](ARCHIVE.md)

The rehearsal photograph shows warm whites under a ceiling light, rolled folds in pale clothing, two irregular ribbed drops on the right with a red tie, and a crowded foreground. Compare the drops to the right edge of the approach and to the turn toward the stand. The previous straight stacks of rings had hard periodic gaps. The new continuous curved sleeves have slightly bowed centers and compressed, varying ridges. The fluorescent color contrast and pale cloth are visual cues from the photograph. The square textile surround, materials, seams, scale and fasteners around the museum projection are an original framing device. The photograph does **not** establish this surround or a matching camera position. The room still lacks people and has much more empty space.

| Walking view | 6ec73ae | Blender pilot in Three.js |
|---|---|---|
| Approach | ![Previous approach](evidence/studioOldGallery.jpg) | ![New approach](evidence/studioFinalGallery.jpg) |
| Room | ![Previous room](evidence/studioOldRoom.jpg) | ![New room](evidence/studioFinalRoom.jpg) |
| Turn right | ![Previous stand](evidence/studioOldStand.jpg) | ![New stand](evidence/studioFinalStand.jpg) |
| Closest stop | ![Previous opening](evidence/studioOldRim.jpg) | ![New opening](evidence/studioFinalRim.jpg) |

## What ships

[Isolated Cycles perspective](evidence/studioCycles.jpg) shows the asset alone at visitor height. Blender builds the uneven tension field, rolled perimeter, edge binding, cord, threads and domed accents. Three area lights illuminate rough cotton, darker webbing and metal with physical self-shadowing. A separate frontal orthographic pass supplies color and light. It is projected onto the reduced indexed relief mesh with one unlit material in the browser. The visitor camera remains free. Half of the radial rows are exported with packed coordinates and indices. Thread and fastener details live in the texture. Vertex color approximates warmer reflected light and occlusion near the returns and steps. The paired sleeves use the room's existing shading and batching.

The panel bake cannot respond to changing light or viewpoint. Grazing angles can stretch seam details. Some grain remains at close range. The separate Columbia view still shows scan gaps. The pilot changes the White Room only.

## Rebuild and compare

From this directory with Blender 4.3.2 and the normal web build dependencies installed, use a fresh output directory. The bundled asset allows playback without Blender. The generated JS includes geometry and a JPEG. No new external media are needed.

```sh
blender -b -t 4 --python-exit-code 1 -P textile.py -- /tmp/white-study
cp /tmp/white-study/textile.js .
sh build.sh
python3 pack.py
```

Serve the repository root on port 8158. Append `?classicRoom` to the entry URL to restore the prior geometry. From this directory run the following tests with Playwright and Chromium. Use a disposable checkout for pack and replay because they write the portable page and screenshots.

```sh
python3 shade_room_test.py compareOld 'index.html?classicRoom'
python3 shade_room_test.py compareNew index.html
python3 journey_test.py --offline
python3 immersion_test.py
python3 accessible_test.py
```

## Walking measurements

Chromium with software WebGL, viewport 1100 × 760, moving canvas 640 × 442, resting canvas 880 × 608. The test held W between the same position thresholds, dragged the camera in both directions and reached the seated view. All views have eye height 1.590. The closest pair matches exactly at z = −1.630. Keyboard release timing varied by 0.051 at the approach and 0.177 at the room and turn, so those comparisons have slightly different framing.

| Run | Draws | Interval | Draws/s |
|---|---:|---:|---:|
| [Previous source](evidence/studioOld.json) | 15 | 5.951 s | 2.52 |
| [Final source](evidence/studioFinal.json) | 14 | 5.687 s | 2.46 |

One traversal each including the return to resting resolution. The difference is smaller than one draw over that interval. Software walking remains choppy. Hardware GPU performance and direct file opening were not measured. The inline asset adds about 931 KiB before transfer compression.

The regenerated portable page passed journey_test.py --offline over localhost with connectivity disabled after loading. Playback reached Pacific splashdown, restarted at Before dawn and jumped to Flag and bootprints at phone width. The existing sequence was unchanged. Both immersion_test.py and accessible_test.py passed, including cue fade, menu dismissal, phone options and reduced motion.
