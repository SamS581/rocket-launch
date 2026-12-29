# Across the walkout apron

The clearest change is in **Sky**, looking back across the road from the pavement. The wall now has a deeper band of painted panels below the glass, staggered blind coverage and a screened recess under a ribbed canopy. In **Steps** the narrower window strip clears the van roof. The old grid read like heavy bars, especially on the right. The new horizontal louver highlights remain a little too regular and the supporting figures still look sculpted.

## Evidence and interpretation

[NASA KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) shows the July 3 rehearsal. Compare the narrow, alternating light and dark panes above the vehicle and the screened structure behind the group. [NASA S69-39956](archive/0-4.jpg) shows the cooler shadow and pale pillars on July 16. See [catalog credits](PREPARATION.md) and [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). Both are NASA photographs with no outside credit identified in the project source checks. This pass uses them for observation only. All new artwork is original. No endorsement implied.

The window opening now takes up roughly a quarter of a bay's width in height, down from a third. This is a perspective estimate. The photographs do not establish exact dimensions, bay count, interior lighting, vegetation, or the space behind the screen. Blender bakes the shading around the revised sills and recesses. The renderer offsets the weathering per bay, filters wire coverage by pixel footprint and shifts a recessed layer with the viewer. That replaces 364 individual grid pieces with 13 intermediate supports and a shaded surface. Reflections and depth behind the mesh are artistic approximations.

## Unretouched Chromium captures

| View | [2b839db](https://github.com/SamS581/rocket-launch/commit/2b839dbd854697c03d6f7e7c1dda96988aa4da2c) | Revised |
|---|---|---|
| Sky | ![Earlier Sky](evidence/ArcadeOldSky.jpg) | ![Updated Sky](evidence/ArcadeNewSky.jpg) |
| Steps | ![Earlier Steps](evidence/ArcadeOldSteps.jpg) | ![Updated Steps](evidence/ArcadeNewSteps.jpg) |
| Pavement | ![Earlier Pavement](evidence/ArcadeOldPavement.jpg) | ![Updated Pavement](evidence/ArcadeNewPavement.jpg) |
| Side | ![Earlier Side](evidence/ArcadeOldSide.jpg) | ![Updated Side](evidence/ArcadeNewSide.jpg) |
| West | ![Earlier West](evidence/ArcadeOldWest.jpg) | ![Updated West](evidence/ArcadeNewWest.jpg) |
| Corner | ![Earlier Corner](evidence/ArcadeOldCorner.jpg) | ![Updated Corner](evidence/ArcadeNewCorner.jpg) |
| Ground | ![Earlier Ground](evidence/ArcadeOldGround.jpg) | ![Updated Ground](evidence/ArcadeNewGround.jpg) |

From the repository root serve on port 8158 with `python -m http.server 8158`. From apollo use `blender -b -t 2 --python-exit-code 1 -P portico_bake.py` (4.3.2), `sh build.sh`, then `python frontage_test.py ArcadeNew index.html`. The baseline used ArcadeOld on the prior checkout. The second run synchronized W release in the page. Both logged exactly (0, 2.100, 7.332) then (0, 1.590, 4.589). Each measured 14 draws including return to 880 × 608 from 640 pixels wide while moving. [Before](evidence/ArcadeOld.json) 2.07 and [after](evidence/ArcadeNew.json) 2.09 draws/s are effectively tied. A single short SwiftShader walk with different key release timing cannot establish a speedup. Motion remains choppy here. No hardware GPU, physical handset or direct file opening was tested.

The freshly packed portable document was served from memory on localhost. `journey_test.py --offline` passed all 22 chapters, restart and a phone-width jump back to the lunar scene after disconnecting the browser before chapter one. Separate `immersion_test.py` and `accessible_test.py` passes covered cue disappearance, menu dismissal, keyboard and touch interaction, pinch enlargement and reduced motion.
