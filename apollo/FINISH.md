# Light across the preparation room

Walk toward the van and look back across the seated suit. The bright doorway now sits inside a deep metal frame. Cooler overhead light picks out the wall seams and padded chairs. Broad highlights shift across the dark floor with the viewing angle. A ribbed threshold and contrasting treads continue into the walkout.

## What the photographs establish

* NASA Kennedy Space Center [KSC-69PC-365](https://images.nasa.gov/details/69pc-365) · [July 3 rehearsal photograph](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg). Pale wall sections, slim dark vertical divisions, inset plates and the contrast between upholstery and flooring informed the interior. See [source and rights notes](PREPARATION.md).
* NASA [S69-39956](archive/0-4.jpg) · [July 16 walkout](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/). The photograph looks toward the opening from outside. The shadowed recess, projecting trim, dark steps and bright edges informed the transition to the apron. See the [archive register](ARCHIVE.md).

The floor finish, protective rails, kick plates, overhead louvers, lighting and interior face of the opening are original scenic estimates. The photographs do not document the complete route. The exhibit keeps its compressed connection between the room and the steps. Reflections approximate broad fixtures and doorway light without rendering a second scene. They omit people and furniture. The room remains unusually symmetrical and the figures are static. No outside assets or audio were added.

## Matched Chromium walk

| View | bfc4b28 | Revised |
|---|---|---|
| Entering | ![Earlier room](evidence/seatedNewStart.jpg) | ![New lighting and wall finish](evidence/finishStart.jpg) |
| Approaching exit | ![Earlier opening](evidence/seatedNewRow.jpg) | ![New doorway](evidence/finishRow.jpg) |
| Turning left | ![Earlier side wall](evidence/seatedNewSide.jpg) | ![New side wall and floor](evidence/finishSide.jpg) |

Both keyboard walks moved from (0, 2.100, 13.930) to (0, 2.100, 11.187) in exhibit coordinates before the same mouse turn. The 880 × 608 SwiftShader samples each counted 13 draws. The [previous walk](evidence/seatedNew.json) took 7.712 seconds or 1.69 draws/s. The [new walk](evidence/finish.json) took 8.081 seconds or 1.61 draws/s. These are short samples taken in separate runs. Software playback remains choppy. These measurements do not isolate the cost of the changes or predict GPU performance.

## Reproduce

Serve the repository root with `python3 -m http.server 8158`. From apollo in a disposable checkout with Python Playwright and /usr/bin/chromium run

```sh
git show bfc4b28:Apollo11.html > ../roomBefore.html
python recliner_test.py seatedNew roomBefore.html
python recliner_test.py finish
python journey_test.py --offline
python immersion_test.py
```

The offline option loads the portable document from localhost, waits for readiness, then disables networking in the Chromium context before advancing. The test checks navigator.onLine and records failed HTTP requests. This covers continued playback after load. Direct file opening and physical mobile devices remain unverified.

The offline run passed the 22 chapters through Pacific splashdown, restarted at Before dawn and returned to the Moon at phone width with no reported browser errors or failed HTTP requests. The separate localhost interface test passed cue fade, hidden buttons, menu access, Escape and resume. See the [entry](evidence/suitroom.jpg) and [walkout](evidence/doorway.jpg) from the offline run.
