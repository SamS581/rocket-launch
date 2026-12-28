# Dust and grazing sunlight

[AS11-40-5952](archive/AS11-40-5952.jpg) and [AS11-40-5953](archive/AS11-40-5953.jpg) show irregular groups of broken clumps, small dark depressions and quieter patches around the foreground exhibits. Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Credits and usage](ARCHIVE.md). The new material is original, informed by those images. The existing [Blender terrain and crater study](MARE.md) provides the larger relief.

## Matched browser views

| View | 4f1e75d | Revised |
|---|---|---|
| Flag | ![Before Flag](evidence/SiltOldFlag.jpg) | ![After Flag](evidence/SiltFinalFlag.jpg) |
| Field | ![Before Field](evidence/SiltOldField.jpg) | ![After Field](evidence/SiltFinalField.jpg) |
| Plain | ![Before Plain](evidence/SiltOldPlain.jpg) | ![After Plain](evidence/SiltFinalPlain.jpg) |
| Near | ![Before Near](evidence/SiltOldNear.jpg) | ![After Near](evidence/SiltFinalNear.jpg) |
| Low | ![Before Low](evidence/SiltOldLow.jpg) | ![After Low](evidence/SiltFinalLow.jpg) |

The new layer places irregular clumps and small rimmed pits at four scales in a periodic height field. Each texel checks for nearby relief blocking the existing low sunlight. The material stores directional brightness and two local slopes in one image. Two differently scaled samples remain fixed to the ground under translation. The original film texture varies the mix. Highlights compress gradually on bright slopes.

The clumps change shading only. They cast no silhouettes and will repeat if viewed over a large enough area. The broad walkable terrain and the camera height are unchanged. Positions, dust color and lighting are artistic estimates. No surveyed map was used.

## Reproduction

From apollo run `python dust_bake.py` with NumPy, SciPy and Pillow to regenerate assets/clods.jpg if needed. Run `sh build.sh`, serve the repository root on port 8158 and run `python mare_test.py check index.html`. Chromium enters via the root redirect with #moon, cycles the viewing stops, pitches up, turns, walks forward and looks down.

[Raw coordinates and timings](evidence/SiltWalk.txt). The first three positions match. The last two differ by about 0.013 scene units after keyboard walking. Across rows 45–119 of the 1100 × 760 Near images the 99th percentile grayscale value fell from 234 to 184 (Pillow L conversion). This measures highlight reduction in the render only.

In one SwiftShader run each, the walk changed from 12 frame increments in 2.249 s to 11 in 2.476 s (5.34 to 4.44 draws/s). This is a short sample and the software renderer is slow. The texture adds roughly 1.9 MiB before portable encoding.

The portable generator output was served from memory on localhost. journey_test.py --offline passed after initial load through 22 chapters, restart and a phone-size lunar revisit. immersion_test.py and accessible_test.py passed. Hardware GPU speed, physical phones and direct file opening were untested.
