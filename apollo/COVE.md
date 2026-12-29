# Light inside the transfer van

[NASA S69-39956](archive/0-4.jpg) shows pale gathered fabric against dark trim and bright edging around the door. Compare the open doorway and contrasts in the independent [July rehearsal image KSC-69P-558](https://images.nasa.gov/details/KSC-69P-558). [Launch day credit and NASA terms](ARCHIVE.md) · [Rehearsal credit](PREPARATION.md).

Neither view establishes the interior ceiling, window trim or upholstery. The padded bays, dark wooden posts, rounded seals and warm indirect light are original set dressing extrapolated from the doorway. No new third-party material is distributed.

Blender samples the curved lining and its normals at uneven intervals, with denser samples at each seam. It stores heights and light from three broad strips in a compact grid. The browser draws the lining in one mesh. The trim follows the same windows through boarding and the ride. The final seals use long straight spans and closely spaced corner samples. This removes 18,976 triangles at the aisle stop compared with the first trial.

## Reproduction

From apollo run `blender -b -t 2 --python-exit-code 1 -P cove_bake.py` with Blender 4.3.2, then `sh build.sh`. Serve the repository root on port 8158. Run `python coach_test.py Repeat index.html` with Playwright and Chromium. It uses the opening page, walks forward, turns and continues into the ride. Scenic movement during the ride can differ between frames.

| Chromium | 2506d43 | Revised |
|---|---|---|
| Ride | ![Earlier Ride](evidence/PriorVanRide.jpg) | ![Updated Ride](evidence/TrimVanRide.jpg) |
| Aisle | ![Earlier Aisle](evidence/PriorVanAisle.jpg) | ![Updated Aisle](evidence/TrimVanAisle.jpg) |
| Glance | ![Earlier Glance](evidence/PriorVanGlance.jpg) | ![Updated Glance](evidence/TrimVanGlance.jpg) |
| Across | ![Earlier Across](evidence/PriorVanAcross.jpg) | ![Updated Across](evidence/TrimVanAcross.jpg) |
| Bench | ![Earlier Bench](evidence/PriorVanBench.jpg) | ![Updated Bench](evidence/TrimVanBench.jpg) |

Both runs reached the same aisle and across-seat positions at eye height 2.200. The baseline served the earlier app.js from Git at the same URL. In separate SwiftShader runs at 640 moving pixels wide, 19 draws took [9.23 seconds before](evidence/PriorVan.json) and [8.87 seconds after](evidence/TrimVan.json), or 2.06 and 2.14 draws/s. The aisle count rose from 276,846 to 300,630 triangles. Rendering remains slow and a single pair cannot establish a speedup.

The generated portable page passed all 22 chapters offline after localhost loading, restart, narrow-screen Moon revisit, immersion and accessibility tests. Hardware GPUs, physical phones and direct file opening remain untested. The curtain repeats remain visible, faces look sculpted and the ceiling shading is fixed.
