# Disturbed ground at the flag

Look down when the Moon walk opens. Follow the crossings beside the hollow, then look up beside the flag. The close views show the largest change. Overlapping prints now break up the open ground and small stones have softer silhouettes. The skyline and the distant display remain unchanged.

## Photographic comparison

| NASA AS11-40-5875 | NASA AS11-40-5878 |
| --- | --- |
| ![Overlapping tread marks in front of the flag](archive/AS11-40-5875.jpg) | ![Light across the ridges of an impression](archive/AS11-40-5878.jpg) |

Photographs courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Image register and soil credits](ARCHIVE.md) · [JSC terms](https://eol.jsc.nasa.gov/FAQ/#terms) · [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). No new third-party media.

The flag photograph shows several orientations and overlapping imprints in the foreground. The close photograph shows a dark outer edge and strong transverse ribs. These are visual references from different perspectives. The eight groups of impressions, their scale and the amount of displaced dust are inferred. They do not trace the astronauts' paths.

The new ground pass combines scuffed patches and compressed tread texture with a single mesh of discontinuous raised edges fitted to the existing ground. It reuses the [Blender stone library](rim_bake.py) for nearby chips and varies their contact shading with size. The display still repeats a common sole profile. Some ridges are sharp at close range and the dust looks softer than the close photograph. The astronaut remains visibly sculpted.

## Same-camera comparison

Chromium at 1100 × 760, root Moon link, two mouse tilts and two keyboard walks. The test advances browser animation timestamps in fixed increments for these stills only. [Prior log](evidence/ChurnOld.log) and [selected log](evidence/ChurnNew.log) match at all three positions to three decimals. Open the images for full detail.

| View | eb81478 | Revised |
| --- | --- | --- |
| Flag | ![Earlier Flag](evidence/ChurnOldFlag.jpg) | ![Revised Flag](evidence/ChurnNewFlag.jpg) |
| Soil | ![Earlier Soil](evidence/ChurnOldSoil.jpg) | ![Revised Soil](evidence/ChurnNewSoil.jpg) |
| Crossing | ![Earlier Crossing](evidence/ChurnOldCrossing.jpg) | ![Revised Crossing](evidence/ChurnNewCrossing.jpg) |
| Close | ![Earlier Close](evidence/ChurnOldClose.jpg) | ![Revised Close](evidence/ChurnNewClose.jpg) |
| Look | ![Earlier Look](evidence/ChurnOldLook.jpg) | ![Revised Look](evidence/ChurnNewLook.jpg) |

## Normal playback and reproduction

Separate runs with native browser timing measured 17 draws in [3.882 seconds before](evidence/ChurnLiveOld.log) and [3.876 seconds after](evidence/ChurnLiveNew.log), about 4.38 and 4.39 draws per second on SwiftShader. The live walks stopped at slightly different points. This short sample shows no meaningful change. Movement was choppy. Hardware GPUs, physical phones and direct file opening were untested.

Serve the root on localhost port 8158. Run from apollo in a clone containing eb81478. The prior comparison serves that commit's bundle to Chromium for this test only. Use fresh capture prefixes.

```sh
sh build.sh
python tread_test.py PreviousWalk index.html --match --prior
python tread_test.py CurrentWalk index.html --match
python tread_test.py LiveWalk index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The portable build served from memory over localhost passed [22 chapters offline after loading, restart and return to the lunar walk](evidence/ChurnReplay.log). Keyboard, hidden interface, emulated touch zoom and reduced motion checks passed.
