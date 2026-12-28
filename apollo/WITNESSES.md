# People at the walkout

The launch-day [NASA photograph S69-39956](archive/0-4.jpg) shows a white-clad attendant beside the open van, with bystanders near the back of the diamond sign. The [NASA rehearsal view KSC-69P-558](https://images.nasa.gov/details/KSC-69P-558) also shows people along the screened edge of the walk. See the [archive register](ARCHIVE.md) and [rehearsal source and permission notes](PREPARATION.md). No additional external assets or recordings are used.

The camera approaches the van from the steps. A white cap and pale clothing separate the attendant from the darker bystanders, while the photographer's raised arms break up the line of shoulders. All four are original static 3D stand-ins. Their poses, glasses, clothing colors, heights, headcount and spacing are invented. They represent the gathering along this edge of the apron. No individual identification or exact reconstruction of the crowd is intended.

| Portable Chromium walk | fd91ece | With stand-ins |
|---|---|---|
| Steps | ![Empty steps view](evidence/watchersOldSteps.jpg) | ![Gathering seen from steps](evidence/watchersNewSteps.jpg) |
| Pavement | ![Empty pavement](evidence/watchersOldPavement.jpg) | ![Attendant beside the van](evidence/watchersNewPavement.jpg) |
| Turn toward the sign | ![Earlier side view](evidence/watchersOldSide.jpg) | ![Side view of four figures](evidence/watchersNewSide.jpg) |

The shoe soles sit at the pavement surface. The figures share the existing overhead light and shadow pass. They stay outside the walkable strip and move relative to one another through camera parallax. Faces and hands are simplified and the poses can look stiff up close. The group is intentionally smaller than the one in the photograph.

## Walking measurement

The same W walk moved from the stairs to the pavement in Chromium SwiftShader at 880 × 608 drawing resolution. A mouse drag then turned toward the group. Eye height changed from 2.100 to 1.590 in scene coordinates. The runs differed in depth by 0.042 at both stops due to keyboard timing.

| Test | Depth change | Draws | Wall time | Draws/s |
|---|---|---:|---:|---:|
| [Before](evidence/watchersOld.json) | 7.353 to 4.837 | 12 | 4.421 s | 2.71 |
| [After](evidence/watchersNew.json) | 7.311 to 4.795 | 12 | 4.760 s | 2.52 |

These are short single runs including browser input and scheduling overhead. The revised sample was slower. Neither run was smooth. The measurements do not isolate the cost of the figures or predict hardware performance. JSON samples record browser time in milliseconds, draw count, eye position, width and height.

Serve the repository root on localhost port 8158. From apollo in a disposable checkout with Python Playwright and /usr/bin/chromium run

```sh
git show fd91ece:Apollo11.html > ../witnessOld.html
python witnesses_test.py watchersOld witnessOld.html
python witnesses_test.py watchersNew
python journey_test.py
python immersion_test.py
```

The portable localhost replay passed through splashdown, restarted at Before dawn and returned to the Moon at phone width. The separate interface check passed cue fade, hidden buttons, options, Escape and resume. See the [doorway](evidence/doorway.jpg) and [curb](evidence/van.jpg) from the full replay. Direct file loading and physical mobile devices remain unverified.

## Looking back toward the steps

The white attendant in [NASA S69-39956](archive/0-4.jpg) turns toward the approaching group. The earlier exhibit had every figure looking straight ahead relative to the shoulders, wearing the same dark glasses. The revised attendant turns under a projecting cap brim. A bystander now wears a jacket with lapels and a narrow tie, behind the painted line near the photographer. The jacket, individual expressions, seam placement and poses are interpretations of the period. The photograph establishes the silhouettes and general setting. All meshes are original anonymous studies.

The camera can now see different jaw and brow profiles as it descends. Cuffs, trouser creases and layered collars add thickness at the clothing edges. Two diffuse patches of shade anchor the group beside the sign and van. These are fixed approximations. The figures remain static, their hands and shoulders are stiff, and hard highlights on the white clothing can wash out the tailoring. The scene is most convincing from the steps.

### Browser comparison

The source test enters through index.html, advances twice, holds W down the steps and turns left by mouse. The transient cue has faded. Both columns use the same yaw and eye height at each stop. Keyboard timing shifts the final depth by 0.017 scene units in this repeat pair.

View | 1ac6f08 | Revised
---|---|---
Steps | ![Earlier steps](evidence/crowdOldSteps.jpg) | ![Revised steps](evidence/crowdNewSteps.jpg)
Walk toward van | ![Earlier apron](evidence/crowdOldPavement.jpg) | ![Revised apron](evidence/crowdNewPavement.jpg)
Turn left | ![Earlier group](evidence/crowdOldSide.jpg) | ![Revised group](evidence/crowdNewSide.jpg)

The software renderer now keeps the preparation room's 640 pixel width cap while walking across the apron. Release restores the normal 880 pixel width for the screenshots. This reduces moving detail. Hardware GPU settings are unchanged. Run `python witnesses_test.py trial index.html` from apollo with the repository root on port 8158.

Chromium software draws per second | 1ac6f08 | Revised
---|---|---
First walk | [2.79](evidence/facesBefore.json) | [3.64](evidence/facesAfter.json)
Repeat | [2.64](evidence/crowdOld.json) | [4.36](evidence/crowdNew.json)

The repeat ran the updated test on both source bundles via localhost port 8272, sampling moving width and waiting for full width on release. These short timings include the restored frame. Motion remains choppy. The first run used the earlier test for the baseline and had a larger stop difference of 0.231 scene units.

In a temporary copy, pack.py regenerated the portable edition. On localhost port 8267 journey_test.py --offline completed all chapters, restart and a phone-width lunar revisit after disconnection following initial load. immersion_test.py and accessible_test.py passed. No physical mobile, hardware GPU or direct file check.
