# Walking the plain at Tranquility Base

Look past the reflector into the middle distance. Small uneven hollows break up the broad slopes. Fragments collect on one side of some rims and leave quieter areas between them. Around the flag, the same low light now picks out ridges beside the disturbed ground.

The visual study used [AS11-40-5952](archive/AS11-40-5952.jpg) and [AS11-40-5953](archive/AS11-40-5953.jpg) for the mix of fine soil, irregular relief and scattered angular fragments around the surface exhibits. Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Original scans, credits and use terms](ARCHIVE.md). No new external media. The field is an original artistic reconstruction. The depressions, fragment sizes, placement and lighting are estimates. The photographs do not establish a surveyed route or individual stone positions.

## Portable Chromium captures

| View | 973684a | Revised ground |
|---|---|---|
| Flag | ![Earlier flag](evidence/plainOldFlag.jpg) | ![Flag with new relief](evidence/plainNewFlag.jpg) |
| Reflector | ![Earlier reflector](evidence/plainOldField.jpg) | ![Revised reflector surroundings](evidence/plainNewField.jpg) |
| Turn toward open terrain | ![Earlier open ground](evidence/plainOldPlain.jpg) | ![Rim and scattered fragments](evidence/plainNewPlain.jpg) |
| Walk forward | ![Earlier translated view](evidence/plainOldNear.jpg) | ![Revised translated view](evidence/plainNewNear.jpg) |
| Look down | ![Earlier close soil](evidence/plainOldLow.jpg) | ![Revised close soil](evidence/plainNewLow.jpg) |

The first three pairs match camera positions. Both walks start at (-2.370, 1.470, 8.640) and hold W until crossing x = -4.18. Frame timing puts the last two pairs at (-4.202, 1.538, 8.749) and (-4.353, 1.579, 8.758) respectively. These are exhibit coordinates. Some shadows are nearly black and the rock facets and repeating grain still show up at close range.

The terrain mesh and camera share the broad relief. Small stones sample the actual displaced mesh triangle beneath their centers so the fine height variation also affects where they sit. Contact shading is approximate and broad stones can still intersect slopes.

## Walking check

At 880 × 676 drawing resolution, 14 scene draws during D movement took [4.44 seconds before](evidence/plainOldMotion.json) and [4.01 seconds after](evidence/plainNewMotion.json), or 3.15 and 3.49 draws per second on Chromium SwiftShader. These single short samples have different start offsets. Neither establishes a speedup or predicts hardware performance. Software walking remains choppy.

Serve the repository root with `python3 -m http.server 8158`. From apollo with Python Playwright and /usr/bin/chromium installed, run the following in a disposable checkout because captures overwrite evidence files.

```sh
git show 973684a:Apollo11.html > ../plainPrevious.html
python plain_test.py plainOld plainPrevious.html
python plain_motion.py plainPrevious.html plainOld
python plain_test.py plainNew Apollo11.html
python plain_motion.py Apollo11.html plainNew
python immersion_test.py
python journey_test.py
```

Both portable localhost regressions passed. The chapter run reached Pacific splashdown, replayed Before dawn and jumped back to the Moon at 390 × 844 without reported page, console or HTTP errors. It exercised keyboard walking through the transfer and White Room sequences. The immersion check captured the [short cue](evidence/cue.jpg) and [clear view](evidence/quiet.jpg), opened options, resumed with Escape, changed viewpoint and tested the narrow layout. Direct file loading and physical mobile devices remain unverified.
