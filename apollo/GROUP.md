# Waiting by the van

[NASA S69-39956](archive/0-4.jpg) shows dark figures near the diamond sign beside a pale attendant and an open van. The [rehearsal photograph KSC-69P-558](https://images.nasa.gov/details/KSC-69P-558) shows a short-sleeved shirt with dark trousers along the screened edge. See the [archive](ARCHIVE.md) and [rehearsal credit](PREPARATION.md). The exhibit leaves the walking lane open and reduces the gathering to four anonymous figures. Faces, exact positions, colors and gestures are artistic choices.

The earlier white-clad attendant remains. Three new static Blender figures share his fabric shading. A shorter visitor clasps his hands below jacket lapels, a photographer braces with staggered feet and a taller bystander folds his arms. Each has a different cut of clothing, head angle and build. Blender baked local occlusion and overhead shade into the mesh colors. The pavement adds soft contact shading at the shoes. These are approximations. The hands can intersect clothing, hair and skin still look sculpted and the group holds perfectly still.

## Matched Chromium views

| View | a7dbb0f | New group |
|---|---|---|
| Group | ![Earlier Group](evidence/CrowdBaseGroup.jpg) | ![Revised Group](evidence/CrowdFinalGroup.jpg) |
| Side | ![Earlier Side](evidence/CrowdBaseSide.jpg) | ![Revised Side](evidence/CrowdFinalSide.jpg) |
| Passing | ![Earlier Passing](evidence/CrowdBasePassing.jpg) | ![Revised Passing](evidence/CrowdFinalPassing.jpg) |
| Close | ![Earlier Close](evidence/CrowdBaseClose.jpg) | ![Revised Close](evidence/CrowdFinalClose.jpg) |
| Stance | ![Earlier Stance](evidence/CrowdBaseStance.jpg) | ![Revised Stance](evidence/CrowdFinalStance.jpg) |
| Steps | ![Earlier Steps](evidence/CrowdBaseSteps.jpg) | ![Revised Steps](evidence/CrowdFinalSteps.jpg) |
| Pavement | ![Earlier Pavement](evidence/CrowdBasePavement.jpg) | ![Revised Pavement](evidence/CrowdFinalPavement.jpg) |

The same keyboard walk and mouse turns reached matching camera positions in both runs. At 640 moving pixels wide SwiftShader drew 14 frames in [5.76 seconds before](evidence/CrowdBase.json) and [4.99 seconds after](evidence/CrowdFinal.json), or 2.43 and 2.81 draws/s. Both are slow. One sample per version cannot establish a speedup. The three meshes total 25,396 triangles.

The generated portable page served over localhost passed journey_test.py --offline after initial loading through all 22 chapters, restart and a narrow-screen Moon revisit. immersion_test.py and accessible_test.py passed including fading cues, menu access, touch, reduced motion and magnification. Direct file opening, hardware GPU performance and physical phones remain unverified.

## Source and reproduction

Head, neck and hand surfaces derive from MakeHuman HM08, CC0 1.0, Data Collection AB, Joel Palmius and Jonas Hauquier. See [pinned mesh, license and download command](ATTENDANT.md). Clothes, coloring, hair and accessories are original. The bake checks the source digest. From apollo with that download and Blender 4.3.2, serve the repository root on localhost port 8158 and run

```sh
blender -b -t 2 --python-exit-code 1 -P crowd_bake.py -- /tmp/mhbase.obj
sh build.sh
python onlookers_test.py Repeat index.html
```
