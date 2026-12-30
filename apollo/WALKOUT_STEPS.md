# Looking back from the walkout

Turn around on the pavement to see the biggest difference. The strip of sky that showed through the building has been closed. A tall recess now surrounds the dark stair and metal rails. Inside the doorway, the ceiling lights no longer blow out the rear wall.

## Historical basis

[NASA S69-39956, July 16, 1969](archive/0-4.jpg) shows the deep entrance, pale returns, dark steps edged with light strips, high light and metal railings. See [NASA’s account](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) and the [archive register](ARCHIVE.md). The new interior return continues the [panel material from NASA KSC 69PC-365](ARCHIVE.md#preparation-room-wall-material), a July 3 rehearsal view. The existing photographs are credited to NASA under its [media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). All additional geometry and shading are original. No endorsement implied.

The museum compresses the route. Looking directly into the preparation room from the steps is an exhibit convention. The lamp pair, spacing of panels, lighting falloff, tread pattern and dimensions are interpretations. The real photograph is oblique and crowded. These views leave the steps empty for walking.

## Matched browser captures

1100 × 760 Chromium JPEGs from index.html. Steps and Rail share (0, 2.100, 7.332). W takes the eye to Pavement (0, 1.590, 4.589), then to (0, 1.590, 2.527) for the two reverse views. Click the images for full resolution.

| View | 0a94c02 | Selected |
|---|---|---|
| Entry | ![Earlier Entry](evidence/PorchOldEntry.jpg) | ![Revised Entry](evidence/PorchFinalEntry.jpg) |
| Treads | ![Earlier Treads](evidence/PorchOldTreads.jpg) | ![Revised Treads](evidence/PorchFinalTreads.jpg) |
| Steps | ![Earlier Steps](evidence/PorchOldSteps.jpg) | ![Revised Steps](evidence/PorchFinalSteps.jpg) |
| Rail | ![Earlier Rail](evidence/PorchOldRail.jpg) | ![Revised Rail](evidence/PorchFinalRail.jpg) |
| Pavement | ![Earlier Pavement](evidence/PorchOldPavement.jpg) | ![Revised Pavement](evidence/PorchFinalPavement.jpg) |

## Tradeoffs and reproduction

The plaster uses the existing cast-stone texture with local light pools, rail shade and corner darkening. The opaque returns draw early to hide the courtyard. The new back panels share the enamel map. Lighting is approximate and static. The view is still unusually symmetrical, and the handrails and people look synthetic.

The 14-draw SwiftShader walk from Steps to Pavement ran at [1.67 draws/s before](evidence/PorchOld.json) and [1.52 after](evidence/PorchFinal.json), about 9% slower. The [first trial](evidence/PorchNew.json) with full lighting on the plaster measured 1.23 draws/s. These short samples include the resolution change from 640 moving pixels back to 880 at rest. All were choppy. No hardware GPU, physical handset or direct file opening was tested.

Serve the repository root on localhost port 8158. With walk dependencies installed, run from apollo.

```
sh build.sh
python threshold_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The portable build served from memory at localhost port 8398 passed the 22-chapter replay offline after loading, restart and phone-width lunar jump. Cue fade, menu dismissal, touch magnification and reduced motion passed separately.
