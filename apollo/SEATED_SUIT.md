# Seated suit in the preparation bay

At the start of the walk a white suit occupies the left recliner by the door. Walk down the aisle and turn left to see how the cloth gathers at bent joints, the fingers curl over the padded arms and the yellow covers meet the floor. The center path and sightline to the van stay open.

## Historical reference

NASA Kennedy Space Center, [KSC-69PC-365](https://images.nasa.gov/details/69pc-365) · [color photograph](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) · [source and usage notes](PREPARATION.md).

The July 3, 1969 rehearsal photograph of Aldrin shows a reclined posture, light fabric under compression, a close black and white cap, dark gloves, bright footwear and a dark floor. It does not establish the July 16 furniture layout or floor material. The darker brown linoleum and its sheen are estimates. The exhibit uses original static geometry on a plain, faceless display head. No portrait, insignia, new media or sound was added.

The creases change the garment outline in three dimensions. Shading deepens inside the folds and below the arms. The silhouette, proportions, materials and placement are artistic interpretations. The figure remains still, the gloves and face form are simplified, and the cloth and chair can intersect at contact points.

## Matched portable Chromium views

| Walk | 1b90ec9 | Seated display |
|---|---|---|
| Enter the room | ![Previously empty chairs](evidence/seatedOldStart.jpg) | ![Suit at the left rear](evidence/seatedNewStart.jpg) |
| Walk toward the door | ![Previous aisle](evidence/seatedOldRow.jpg) | ![Clear aisle](evidence/seatedNewRow.jpg) |
| Turn left | ![Empty chair](evidence/seatedOldSide.jpg) | ![Seated clothing display](evidence/seatedNewSide.jpg) |

Both W walks began at (0, 2.100, 13.930) and ended at (0, 2.100, 11.187) in exhibit coordinates. The same mouse drag turned toward the recliner. No page or console errors were reported in the comparison walks.

| SwiftShader, 880 × 608 drawing buffer | Draws | Elapsed | Draws/s |
|---|---:|---:|---:|
| [Earlier sample](evidence/seatedOld.json) | 13 | 7.279 s | 1.79 |
| [Revised sample](evidence/seatedNew.json) | 13 | 7.712 s | 1.69 |

These are single short input intervals including browser scheduling. The revised sample was slower. Walking on this software renderer remains choppy. The test does not isolate the cost of the figure or measure GPU performance. JSON fields record browser milliseconds, cumulative draw count, camera position and drawing dimensions.

## Reproduce

Serve the repository root on localhost port 8158. In a disposable checkout from apollo with Python Playwright and /usr/bin/chromium run

```sh
git show 1b90ec9:Apollo11.html > ../chairsBefore.html
python recliner_test.py seatedOld chairsBefore.html
python recliner_test.py seatedNew
python journey_test.py
python immersion_test.py
```

The portable localhost run passed all chapters through splashdown, replay and the phone-width Moon shortcut. The separate interface test passed cue fade, hidden buttons, menu access, Escape and resume. Physical mobile devices and direct file loading remain unverified.

## Tailoring and room light

[The July 3 NASA photograph](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows a dark-edged collar, contrasting patches of blue, red and yellow against the pale garment and deep shading in the folds between the legs. The revised display uses original raised trim, bound cap edges, layered pockets, seams over the gloves and creases across the yellow shoe covers. The colored reliefs are invented and inert. The cap remains on an anonymous display form. No photograph is mapped onto the figure.

The fabric mesh carries cooler shading where the legs meet and below the arms. The room shader adds broad shadows behind both chair rows and under the padded armrests. This is a static approximation of ambient light. The silhouette remains simplified, some trim intersects the garment, and the display cannot reproduce the expression or movement of a person. See [credit and reuse notes](PREPARATION.md).

### From the aisle

Actual Chromium views with the cue faded. W moves from scene z 13.930 to 11.187 at a constant eye height of 2.100 in both captures. The final look is a mouse drag from the second position.

View | c19155c | Revised
---|---|---
First view | ![Earlier entrance](evidence/tailoringOldStart.jpg) | ![Revised entrance](evidence/tailoringNewStart.jpg)
After walking | ![Earlier aisle](evidence/tailoringOldRow.jpg) | ![Revised aisle](evidence/tailoringNewRow.jpg)
Turn left | ![Earlier garment](evidence/tailoringOldSide.jpg) | ![Revised garment](evidence/tailoringNewSide.jpg)

With the repository served on port 8158 run `python recliner_test.py check index.html` from apollo. The updated test also samples the drawing buffer during movement and waits for the original width on release. The lower moving resolution applies to software rendering inside the preparation room, extending the White Room approach. Stopped views show full detail. Hardware GPU settings are unchanged.

Software draw samples | c19155c | Revised
---|---|---
First | [9.50 s, 1.37 draws/s](evidence/tailoringOld.json) | [5.62 s, 2.49 draws/s](evidence/tailoringNew.json)
Repeat | [8.87 s, 1.47 draws/s](evidence/clothRepeatOld.json) | [6.19 s, 2.26 draws/s](evidence/clothRepeatNew.json)

The repeat on localhost port 8242 recorded 640 × 442 while walking, recovering to 880 × 608 on release. The earlier build stayed at 880 × 608. The measurements count application draws including the restored frame. They are short software runs and motion remains choppy. The capped animation step makes crossing time sensitive to draw speed.

A disposable copy built with pack.py passed journey_test.py --offline after initial localhost loading on port 8257, including restart and a phone-width lunar revisit. immersion_test.py and accessible_test.py passed too. Direct file access and hardware graphics were not tested.
