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
