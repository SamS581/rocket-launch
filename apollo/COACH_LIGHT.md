# Morning through the transfer van windows

[July 16 walkout, NASA S69-39956](archive/0-4.jpg) · [NASA source and credit](ARCHIVE.md) · [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/)

The photograph shows a dim cabin inside a light body, warm inset door panels, bright trim and gathered pale fabric. The van used to have opaque side walls with simulated reflections until the edit to the passenger seat. Now the parked visitor can see the same morning sky and grounds as outside, through openings between the existing fabric folds. The reflected interior moves across the glass when looking around. The change to the moving landscape is still a cinematic cut.

The photograph supports the doorway palette. The benches, window arrangement, lighting, view across the courtyard and seated anonymous figures are artistic interpretations. No new third-party material is embedded.

## Light study

Blender traces rays from a 24 × 20 × 48 grid through original simplified scenery. Separate channels estimate soft visibility and distance falloff from overhead strips and six side openings. A shared filtered texture modulates the existing shading of the ribbed floor, pleats, seat fabric, welts and trim. Warm overhead and cooler lateral contributions are art directed. This static approximation excludes moving heads and does not compute full indirect illumination. The glass uses a simplified reflection, so passengers have no mirror images.

## Browser captures

Chromium with SwiftShader, 1100 × 760 viewport. Original Playwright JPEGs from the root index.html with identical keyboard thresholds and mouse drags. The last two frames are timed ride samples and the passing scenery can differ.

| Position | 671a322 | Updated |
|---|---|---|
| Entry | ![Earlier Entry](evidence/AisleOldEntry.jpg) | ![Updated Entry](evidence/AisleNewEntry.jpg) |
| Aisle | ![Earlier Aisle](evidence/AisleOldAisle.jpg) | ![Updated Aisle](evidence/AisleNewAisle.jpg) |
| Bench | ![Earlier Bench](evidence/AisleOldBench.jpg) | ![Updated Bench](evidence/AisleNewBench.jpg) |
| Across | ![Earlier Across](evidence/AisleOldAcross.jpg) | ![Updated Across](evidence/AisleNewAcross.jpg) |
| Behind | ![Earlier Behind](evidence/AisleOldBehind.jpg) | ![Updated Behind](evidence/AisleNewBehind.jpg) |
| Ride | ![Earlier Ride](evidence/AisleOldRide.jpg) | ![Updated Ride](evidence/AisleNewRide.jpg) |
| Glance | ![Earlier Glance](evidence/AisleOldGlance.jpg) | ![Updated Glance](evidence/AisleNewGlance.jpg) |
| Steps | ![Earlier Steps](evidence/AisleOldSteps.jpg) | ![Updated Steps](evidence/AisleNewSteps.jpg) |
| Pavement | ![Earlier Pavement](evidence/AisleOldPavement.jpg) | ![Updated Pavement](evidence/AisleNewPavement.jpg) |

## Performance and limits

The bench view at z = −1.123 shows the screen and pavement beyond the mullions. After another 0.928 scene units the cross-aisle view shows the screen behind the seated passenger. Turning back still reveals the open door. The cream curtain and seat highlights are less uniform. The reverse view exposes plain stretches of wall, the gathered fabric still repeats, and the figures look sculpted. Some light pillar ends show below the sill. The opening is a qualitative improvement in spatial continuity with a real rendering cost.

[Earlier measurement](evidence/AisleOld.json) · [Updated measurement](evidence/AisleNew.json). Each covered 19 canvas draws from z = 2.754 to −1.123. Throughput fell from 1.79 to 1.32 draws/s (26% lower). Both used 640 × 442 during movement and 880 × 608 at rest. At the aisle endpoint submitted triangles rose from 306,270 to 327,174 with the additional visible scenery. These are single short software runs including resolution changes. Neither run was smooth. The timing cannot isolate host load from the extra work. A useful follow-up would be to cull exterior batches against the individual pane openings. Physical mobile and accelerated GPU performance remain unmeasured.

## Reproduction

From apollo, rebuild the field with Blender 4.3.2 and bundle with the installed walk dependencies. Serve the repository root at localhost port 8158. For the standalone tests serve the generated document from that root. Offline here means disconnecting after the document has loaded. Direct file opening was not tested.

```sh
blender -b -t 2 --python-exit-code 1 -P coach_light.py
sh build.sh
python coach_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

Verified the generated portable document served from memory on localhost port 8398. All 22 chapters, restart, narrow viewport return to the Moon, cue fade, menu dismissal and resume, touch magnification and reduced motion passed. The source entry and portable tests ran separately.
