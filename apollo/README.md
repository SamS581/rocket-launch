# Apollo 11 • Tranquility Base

An independent educational reconstruction. **Start at the repository root or download Apollo11.html** for the 22-chapter edition. Select Moon walk at any time to jump to the surface study. [The archive register](ARCHIVE.md) includes individual image credits and the public-domain Smithsonian interior scan.

The transfer van is a spatial interpretation of the doorway, brown panels, curtains, steps and white trim visible in S69-39956. Bench layout, lamps and dimensions are estimates. The drive is a compressed cinematic reconstruction. The simulated preparation area connects directly to the exit for a compressed walk. The lift opens onto the White Room approach. A cinematic perspective match carries the view into the Smithsonian scan. Columbia offers four viewpoints in the Smithsonian scan of the preserved cabin. NASA AS11-36-5390 introduces Eagle. In Sea of Tranquility, drag or use the arrows to look around the reconstructed forward cabin. A and D shift your viewpoint sideways. Liftoff is a sequence of three photographs, not archival video. The 23-second approach is an invented view over synthetic terrain. See the [Eagle window study](EAGLE_WINDOW.md). Return and recovery use photographs.

Run `python3 pack.py` after `sh build.sh` to update the single file. Run `python3 journey_test.py` for the shared file or `python3 journey_test.py index.html` for the root route. Run `python3 verify.py` to check translated lunar views. Direct file navigation and hardware performance have not been verified.
 [NASA's mission history](https://www.nasa.gov/mission/apollo-11/) and [photographic collection](https://www.nasa.gov/gallery/apollo-11/) are the historical references. NASA has not endorsed this project.

Serve the repository with `python3 -m http.server 8158` and open http://localhost:8158/apollo/. Tap or press Escape for options. Drag to look, use WASD or hold the scene to move. View Eagle cycles between observation points. NASA photograph opens the original reference. Reset view returns to the starting composition. Original synthesized ambience starts on interaction. Mute sound in Options. The exhibit contains no operational controls.

| Original photo | Browser render | Lateral translation |
| --- | --- | --- |
| ![NASA AS11-40-5875](assets/as11-40-5875.jpg) | ![View toward the flag](evidence/flag.jpg) | ![Same heading from the right](evidence/translated.jpg) |

NASA's photograph places the flag left of center, Aldrin to its right and a sliver of Eagle at the left edge. The horizon lies roughly 36% down the source. The rendered horizon is about 37% down the 1040 × 800 image. The horizontal framing differs from the nearly square photograph. A fixed heading and translated camera reveal parallax against the distant terrain. Footprints, small craters, reflected light and fabric shapes remain visibly synthetic. The anonymous mannequin has a short original arm movement in the close view. The scene evokes a later point in the excursion.

![View toward Eagle](evidence/eagle.jpg)

## Sources and rights

- [AS11-40-5875, NASA / Neil Armstrong](https://www.nasa.gov/image-article/apollo-11-moonwalk/) is [the original JPEG](https://www.nasa.gov/wp-content/uploads/2023/03/589552main_as11-40-5875_full.jpg). The [NASA Earth Observatory catalog record](https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?frame=5875&mission=AS11&roll=40) identifies the photographer. See also the [adjacent archival view](https://www.nasa.gov/image-article/explorers-on-the-moon-apollo-11-landing/).
- [NASA 3D Resources, Apollo Lunar Module](https://github.com/nasa/NASA-3D-Resources/tree/11ebb4ee043715aefbba6aeec8a61746fad67fa7/3D%20Models/Apollo%20Lunar%20Module). NASA describes the [collection](https://github.com/nasa/NASA-3D-Resources/blob/11ebb4ee043715aefbba6aeec8a61746fad67fa7/README.md) as free and without copyright. The original GLB matched Git blob 74b7b99a60f9903a0592fd763ed14482204e24d9. Repack with glTF Transform CLI 4.2.1 using `gltf-transform copy original.glb assets/eagle.glb` to decode Draco. The viewer uses the static exterior only and adjusts visual scale, shading, orientation and surface finish. This is a generic museum model, not a verified Eagle scan.
- [NASA imagery and media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) apply. NASA materials are credited for educational use. No NASA endorsement, commercial likeness permission, logo license or rights to third-party works are implied.
- [Moon Dusted 05](https://polyhaven.com/a/moon_dusted_05), photography by Greg Zaal, Rico Cilliers and Jenelle van Heerden, processed by Dario Barresi. Poly Haven [CC0 1.0](https://polyhaven.com/license). Unmodified [diffuse](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/moon_dusted_05/moon_dusted_05_diff_1k.jpg) and [normal](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/moon_dusted_05/moon_dusted_05_nor_gl_1k.jpg) JPEGs verified against the asset manifest. These are visual analogues, not measurements of lunar soil.
- Three.js 0.169.0 under the MIT license in THREE-LICENSE. Suit, flag cloth, regolith mesh, rock distribution, tracks, presentation and lighting created for this project. Positions, illumination, texture scale and proportions are artistic estimates. No scanned site topography or engineering simulation.

## Reproduction

Run `npm ci` in ../walk to install the pinned shared build tools. Run `sh build.sh` in this directory and `python3 verify.py` with Playwright and /usr/bin/chromium installed and the server running. Browser captures are written to evidence/. The test drives actual movement and requires more than 0.78 scene metres of lateral travel. The renderer draws on input and asset readiness instead of continuously redrawing an idle scene.
