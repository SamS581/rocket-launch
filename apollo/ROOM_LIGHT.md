# Light around the boarding room

The pale finishes in [NASA rehearsal photograph 69HC704](archive/1-21.jpg) separate in shadow where the trim, lines and cabinet meet. See [photograph and reconstruction notes](WHITE_ROOM.md) and [media terms](ARCHIVE.md). The new lighting uses the original exhibit geometry. No new archival pixels or recordings were imported.

At room creation, triangle samples fill a 96 × 96 × 192 grid. Two spatial filters encode narrow and broad occlusion in a single 3.38 MiB texture. Each shaded surface samples along its normal. This holds the shadows in place as the visitor turns and keeps the open strip-lit panels bright. Tight folds can darken too much and narrow lines can cast diffuse halos. The tone and falloff are artistic estimates. The room remains unoccupied and the circular view into the museum scan remains an approximation.

## Walking comparisons

Chromium screenshots from the root entry with the cue faded. The camera is 1.59 scene units high. W moves between views, with two side glances by mouse. The room stops differ by about 8 cm due to input timing.

View | dc9422e | With contact shading
---|---|---
Gallery | ![Earlier Gallery](evidence/liningOldGallery.jpg) | ![Revised Gallery](evidence/liningNewGallery.jpg)
Room | ![Earlier Room](evidence/liningOldRoom.jpg) | ![Revised Room](evidence/liningNewRoom.jpg)
Cabinet | ![Earlier Cabinet](evidence/liningOldCabinet.jpg) | ![Revised Cabinet](evidence/liningNewCabinet.jpg)
Stand | ![Earlier Stand](evidence/liningOldStand.jpg) | ![Revised Stand](evidence/liningNewStand.jpg)
Rim | ![Earlier Rim](evidence/liningOldRim.jpg) | ![Revised Rim](evidence/liningNewRim.jpg)

## Checks

Serve the repository root on localhost port 8158. From apollo run `sh build.sh` and `python shade_room_test.py liningNew index.html`. For the baseline use the same test against dc9422e. Each run continued through boarding to the seated view.

At 880 × 608 drawing resolution, Chromium software rendering recorded 2.70 → 2.40 draws/s moving from the gallery into the room. A separate sequential source comparison on port 8181 recorded [2.75 before](evidence/repeatOld.json) and [2.42 after](evidence/repeatNew.json). These short samples include input timing and differ slightly in distance. The extra texture reads cost speed here. Walking on software remains choppy. No hardware GPU or direct file test was performed.

In a disposable copy, regenerated with `python pack.py`, served via localhost on port 8178 with test URLs adjusted. Passed journey_test.py --offline (disconnect after initial load, through splashdown and restart), immersion_test.py and accessible_test.py. The previously published standalone file is unchanged.

## Cabinet and software walking follow-up

[NASA 69HC704](archive/1-21.jpg) shows the thickness of the dark glass rim and the contrast between small dark reliefs and pale enamel at the left of the rehearsal view. The new rounded edging, layered bezel, enamel sheen, panel joints and inset faces interpret that appearance. Placement and details are invented, with no functional fittings. The reflection and both spatial shadow filters remain. No new media.

Stopped views from the first pair of walks, including the side glance from just inside the room. The stops differ by 0.038 scene units. See the earlier section for reference credits.

View | 9f2c641 | Revised
---|---|---
Gallery | ![Earlier Gallery](evidence/trimBeforeGallery.jpg) | ![Revised Gallery](evidence/trimAfterGallery.jpg)
Room | ![Earlier Room](evidence/trimBeforeRoom.jpg) | ![Revised Room](evidence/trimAfterRoom.jpg)
Cabinet | ![Earlier Cabinet](evidence/trimBeforeCabinet.jpg) | ![Revised Cabinet](evidence/trimAfterCabinet.jpg)
Stand | ![Earlier Stand](evidence/trimBeforeStand.jpg) | ![Revised Stand](evidence/trimAfterStand.jpg)
Rim | ![Earlier Rim](evidence/trimBeforeRim.jpg) | ![Revised Rim](evidence/trimAfterRim.jpg)

A draw ordering and mesh grouping trial reached only 2.32 draws/s and was dropped. The retained change caps the White Room drawing buffer at 640 pixels wide while walking on detected SwiftShader or llvmpipe. This softens moving edges. The normal 880 cap returns on stopping. The screenshots show stopped quality. Hardware rendering settings are unchanged.

With the root served on port 8158 run `python shade_room_test.py trial index.html` from apollo. The test walks with W, waits for drawing width to recover, turns both ways, then enters the seated scene. Timings are application draws over the crossing, including the final redraw on release, and do not measure display refresh. Short runs are sensitive to input timing and CPU contention.

Chromium software runs | 9f2c641 | Revised
---|---|---
First, 2.97 scene units | [5.73 s, 2.44 draws/s](evidence/trimBefore.json) | [4.42 s, 3.39 draws/s](evidence/trimAfter.json)
Repeat, 2.97 scene units | [6.51 s, 2.15 draws/s](evidence/secondBefore.json) | [4.55 s, 3.29 draws/s](evidence/secondAfter.json)

The repeat used the same updated script against both source bundles on localhost port 8232. It also logged 880 × 608 → 640 × 442 → 880 × 608 for the revised crossing. Motion is still choppy. In a disposable copy, pack.py generated the portable edition and journey_test.py --offline passed all 22 chapters and restart after disconnecting following initial load. immersion_test.py and accessible_test.py passed on that build too (localhost port 8217). Direct file access and hardware GPUs remain untested.
