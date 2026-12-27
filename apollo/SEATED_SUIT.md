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
