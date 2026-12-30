# Inside the transfer van

The clearest change is visible from the aisle. The rear curtains overlap across the bright opening. The side fabric gathers at the bands and spreads into weighted hems. Looking down, the bench now has recessed tufts and a dark backing between sections. The [first trial](evidence/LoomFirstBench.jpg) left a white rectangle between cushions. A hard join is still visible in the selected version.

NASA photographs [S69-39956](archive/0-4.jpg) and [KSC-69P-558](https://images.nasa.gov/details/KSC-69P-558) show the walkout and serve as references for the doorway and gathered cloth. The side and rear arrangement, textile colors, button spacing, vinyl and light transmission are artistic interpretations. These photographs do not establish a complete interior. See the [archive register](ARCHIVE.md) and [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). No new photographic material is distributed. The figures and the scenery outside still look synthetic.

## Browser captures

Unedited Chromium screenshots at 1100 × 760 with the same camera inputs and exposure. The first seven pairs have matching recorded eye positions. Ride and Glance illustrate changing scenery during playback and are not synchronized. Their walking position field retains its last value.

| View | 047f556 | Selected |
|---|---|---|
| Aisle | ![Earlier Aisle](evidence/LoomBaseAisle.jpg) | ![Selected Aisle](evidence/LoomSeatAisle.jpg) |
| Bench | ![Earlier Bench](evidence/LoomBaseBench.jpg) | ![Selected Bench](evidence/LoomSeatBench.jpg) |
| Across | ![Earlier Across](evidence/LoomBaseAcross.jpg) | ![Selected Across](evidence/LoomSeatAcross.jpg) |
| Behind | ![Earlier Behind](evidence/LoomBaseBehind.jpg) | ![Selected Behind](evidence/LoomSeatBehind.jpg) |
| Entry | ![Earlier Entry](evidence/LoomBaseEntry.jpg) | ![Selected Entry](evidence/LoomSeatEntry.jpg) |
| Pavement | ![Earlier Pavement](evidence/LoomBasePavement.jpg) | ![Selected Pavement](evidence/LoomSeatPavement.jpg) |
| Steps | ![Earlier Steps](evidence/LoomBaseSteps.jpg) | ![Selected Steps](evidence/LoomSeatSteps.jpg) |
| Ride | ![Earlier Ride](evidence/LoomBaseRide.jpg) | ![Selected Ride](evidence/LoomSeatRide.jpg) |
| Glance | ![Earlier Glance](evidence/LoomBaseGlance.jpg) | ![Selected Glance](evidence/LoomSeatGlance.jpg) |

## Reproduction and cost

Serve the repository root on port 8158. From the apollo directory run `sh build.sh` then `python coach_test.py Repeat index.html`. Compare [before positions](evidence/LoomBase.log) and [after positions](evidence/LoomSeat.log).

The entry-to-aisle SwiftShader sample covered 19 draws in each build. The [baseline](evidence/LoomBase.json) measured 1.11 draws/s and the [selected version](evidence/LoomSeat.json) 1.24. Aisle triangles increased from 333,752 to 373,664. A single short sample cannot demonstrate a speedup. Both runs were slow, with a 640 × 442 moving buffer. Hardware GPU performance, physical phones and direct file opening remain unverified.

The portable build served over localhost passed [22 chapters offline after loading, restart and return to the lunar scene](evidence/LoomReplay.log) with `journey_test.py --offline`. Both `immersion_test.py` and `accessible_test.py` passed in Chromium. These automated checks cover selected interactions and do not establish full accessibility.
