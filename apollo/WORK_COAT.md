# Beside the van

The white-clad attendant stands between the photographer and the van door. Compare Passing for the silhouette and shadow, Close for the head turn and sleeve, and Stance for the resting hand. The change is small from the steps.

[NASA S69-39956](archive/0-4.jpg) shows a light jacket hanging over trousers, a brimmed cap and an arm down alongside the body. See the [archive credit and media terms](ARCHIVE.md). I used these broad cues for a fictional visitor-facing figure. The stance, tailoring, badge, complexion and facial features are interpretations. No likeness or new image was extracted. The figure reuses the [CC0 MakeHuman source and credits](ATTENDANT.md). I checked the source header and the bake verifies the pinned SHA-256.

In Blender I shifted weight to one side, tilted the shoulders, lowered the forearm and narrowed the finger spread. The jacket hangs over the waistband, with folds concentrated at the elbow and turned cuff. A curved peak and a slight forward lean change the outline. The Blender bake preserves a single indexed mesh with local shadowing. The existing pavement shadow follows its geometry.

I rejected the [first jacket fit](evidence/ShadeFormStance.jpg) because the trousers cut across the lower edge. The selected result still has a visible sleeve joint, smooth skin, angular fingers and a rigid cap. All four onlookers remain static.

## Chromium captures

Direct 1100 × 760 browser JPEGs with unchanged exposure and camera settings. All seven pairs match at the precision logged after ordinary keyboard and mouse input. [Previous log](evidence/ShadeOld.log) · [Selected log](evidence/Porter.log)

| View | 9af1da4 | Selected |
|---|---|---|
| Passing | ![Earlier Passing](evidence/ShadeOldPassing.jpg) | ![Selected Passing](evidence/PorterPassing.jpg) |
| Close | ![Earlier Close](evidence/ShadeOldClose.jpg) | ![Selected Close](evidence/PorterClose.jpg) |
| Stance | ![Earlier Stance](evidence/ShadeOldStance.jpg) | ![Selected Stance](evidence/PorterStance.jpg) |
| Group | ![Earlier Group](evidence/ShadeOldGroup.jpg) | ![Selected Group](evidence/PorterGroup.jpg) |
| Side | ![Earlier Side](evidence/ShadeOldSide.jpg) | ![Selected Side](evidence/PorterSide.jpg) |
| Pavement | ![Earlier Pavement](evidence/ShadeOldPavement.jpg) | ![Selected Pavement](evidence/PorterPavement.jpg) |
| Steps | ![Earlier Steps](evidence/ShadeOldSteps.jpg) | ![Selected Steps](evidence/PorterSteps.jpg) |

The timed steps-to-pavement segment took 7.069 s before and 7.217 s after for 14 draws each on SwiftShader. The moving canvas dropped to 640 pixels wide in both runs. The selected run was about 2% slower. Both were choppy and one short sample cannot isolate the cost of the mesh. Hardware GPU and physical phone performance remain unmeasured.

To repeat, use the Blender 4.3.2 rebuild in [ATTENDANT.md](ATTENDANT.md), serve the repository root at localhost port 8158 and run `python onlookers_test.py Repeat index.html` in apollo. Use a different capture prefix for the previous checkout.

The portable build served over localhost passed journey_test.py --offline across all 22 chapters, restart and lunar return. immersion_test.py and accessible_test.py passed the keyboard, cue dismissal, menu, touch, zoom and reduced-motion checks. Direct file opening was untested.
