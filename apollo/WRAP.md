# Eagle on the plain

In [AS11-40-5952](archive/AS11-40-5952.jpg), the distant module has broken bright edges, dark areas and copper highlights against gray soil. Compare the foreground texture of the nearby covered experiment in [AS11-40-5953](archive/AS11-40-5953.jpg). The earlier exhibit rendered large parts of the module as uninterrupted brown faces.

Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Source register and terms](ARCHIVE.md) · [NASA display mesh credit](README.md)

The new surface shares the exhibit's existing grayscale crop of folds from the experiment in 5953. This is a material analogy. The photo does not record the module's individual folds. Two scales of projected contrast vary the surface normals and tint across the display. Bright ground and dark sky reflections are approximated from viewing direction. Gray coverings get a more subdued treatment. Textured markings keep their original maps.

The foreground rim previously disappeared into a mound. Soil now blends into flatter patches with contact shading at the low points of the static display. The exhibit keeps its original object scale, compressed distances and walking boundaries. The folds are shading only. Straight outlines, repeated patterns, hard projection seams and simplified reflections remain visible. No physical contact or cloth simulation is involved.

## Walking in Chromium

| Approach | e1f42ec | Revised |
|---|---|---|
| Eagle at rest | ![Original distant view](evidence/wrapOldWide.jpg) | ![Distant folds](evidence/wrapNewWide.jpg) |
| Past the reflector | ![Original midway](evidence/wrapOldMid.jpg) | ![Midway](evidence/wrapNewMid.jpg) |
| Close view | ![Original near view](evidence/wrapOldClose.jpg) | ![Near view](evidence/wrapNewClose.jpg) |
| Tilt toward the soil | ![Former ground intersection](evidence/wrapOldBase.jpg) | ![New contact](evidence/wrapNewBase.jpg) |

The portable entry opens at #moon. V selects Eagle at rest. D steps around the reflector, W walks toward the display and Arrow Down tilts the view. The test records the eye position at each stop. Timing can shift where keyboard movement ends.

Serve the repository root on localhost port 8158. From apollo in a disposable checkout with Python Playwright and /usr/bin/chromium run

```sh
git show e1f42ec:Apollo11.html > ../wrapBefore.html
python wrap_test.py wrapOld wrapBefore.html
python wrap_test.py wrapNew Apollo11.html
python journey_test.py
python immersion_test.py
```

Both runs began at (-1.800, 1.432, 10.350) and ended at (-4.347, 1.548, 2.228) for the two close views. Midway the x coordinate was -2.600 before and -2.599 after, with y = 1.479 and z = 5.940 in both. These are virtual camera coordinates. No console or page errors were recorded on either completed walk.

The localhost portable build passed the chapter run through splashdown, replay and the phone-width Moon shortcut. Cue fade, hidden buttons, menu, Escape and resume checks passed. Hardware rendering, physical mobile devices and direct file loading remain unverified.
