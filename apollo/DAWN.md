# Under the canopy at Kennedy

[NASA S69-39956](archive/0-4.jpg) shows the pale cap and long white sleeves against darker onlookers, a blue wall in deep shade and a bright band of light on the pavement. See the [NASA archive credit and use notes](ARCHIVE.md) and [July 3 rehearsal reference](PREPARATION.md). The visitor looks out from the steps, opposite the photographer. The figures are anonymous. Their poses, the panel widths, trim and illumination are artistic estimates. All changed geometry and shading are original. No additional photographs were embedded.

The original spotlight overwhelmed the attendant’s shirt. A broader falloff now leaves the folds visible. The sleeve follows a curved line through the elbow with compression around the bend. Color and shading vary across the vertices at the collar, under the arms and near the hems. The four figures share a material. Two narrow contact shadows follow the attendant’s shoe positions. The wall return has inset panels and a raised base.

| Chromium view | b7868b2 | Revised |
|---|---|---|
| Steps | ![Earlier steps](evidence/DawnBaseSteps.jpg) | ![Revised steps](evidence/DawnFinalSteps.jpg) |
| Curb | ![Earlier curb](evidence/DawnBasePavement.jpg) | ![Revised curb](evidence/DawnFinalPavement.jpg) |
| Turn left | ![Earlier group](evidence/DawnBaseSide.jpg) | ![Revised group](evidence/DawnFinalSide.jpg) |

Serve the repository root on localhost port 8158. From apollo run `sh build.sh` then `python witnesses_test.py DawnFinal index.html`. The test enters through the root page, advances twice, holds W down the steps and turns left after the text fades.

The 1100 × 760 SwiftShader runs started at the same eye position and finished 0.017 scene units apart. Both rendered 14 draws over the sampled interval at a moving width of 640. [Before](evidence/DawnBase.json) measured 3.72 draws/s and [after](evidence/DawnFinal.json) measured 3.99. One short run per version cannot establish a speedup. Motion remains slow in software. The supporting figures are static and their faces and hands remain simplified. The shallow contact shadows are approximations, especially around the darker group.
