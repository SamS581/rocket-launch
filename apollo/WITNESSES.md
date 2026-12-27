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
