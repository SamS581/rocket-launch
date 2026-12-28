# At the crater rim

Compare the angular fragments in the upper left of [NASA AS11-40-5953](archive/AS11-40-5953.jpg) and the scattered patches in [AS11-40-5952](archive/AS11-40-5952.jpg). The new rocks use contrast extracted from the dust beside the boot impression in [AS11-40-5878](archive/AS11-40-5878.jpg) for fine shading. Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Source register and terms](ARCHIVE.md).

The meshes are original artistic studies. The 13 Blender shapes combine uneven clipped planes, weathered edges and broken ledges. Vertex shading darkens recesses and the bases of the rocks. The largest nearby stones use the most detailed shapes. Small and distant pieces retain the simpler geometry. The new groups sit on the same sampled triangles as the walking view and contribute to the contact layer and directional shadows. The distributions and crater shapes are inferred. The photos do not establish these placements or rock types.

## Actual walking views

The earlier captures are from [3a15eec](FRAGMENTS.md). The first three camera positions match exactly. The final two are after a W walk, about 0.13 scene units farther in the new captures. Both runs used Chromium at 1100 × 760 through index.html#moon.

| View | Earlier | Revised |
|---|---|---|
| Plain | ![Earlier Plain](evidence/LoamFinalPlain.jpg) | ![Revised Plain](evidence/RimCutPlain.jpg) |
| Field | ![Earlier Field](evidence/LoamFinalField.jpg) | ![Revised Field](evidence/RimCutField.jpg) |
| Flag | ![Earlier Flag](evidence/LoamFinalFlag.jpg) | ![Revised Flag](evidence/RimCutFlag.jpg) |
| Near | ![Earlier Near](evidence/LoamFinalNear.jpg) | ![Revised Near](evidence/RimCutNear.jpg) |
| Low | ![Earlier Low](evidence/LoamFinalLow.jpg) | ![Revised Low](evidence/RimCutLow.jpg) |

## Rebuild

From apollo run `blender -b -t 2 -P rim_bake.py` using Blender 4.3.2 then `sh build.sh`. Serve the root at localhost port 8158. Run `python plain_test.py RimCut index.html` and `python rim_motion.py` with the earlier Git history available. The generated data ships inside the browser bundle. No runtime Blender install is needed.

## Walking cost and limits

An initial [2.99 draws/s](evidence/RimCutMotion.json) compared with the [previous checkpoint’s 4.39](evidence/LoamFinalMotion.json) prompted a paired run. With the same start, end and 640 × 492 moving resolution, 14 SwiftShader draws took [4.459 seconds previously](evidence/RimEarlierMotion.json) and [4.478 seconds now](evidence/RimCurrentMotion.json), about 0.4% longer. That small difference is inconclusive. Software motion remains slow and GPU performance is unknown.

Some small stones still have obvious facets. Fine texture is photographic dust applied to modeled shapes. The distribution is denser near the viewing route and the distant ground still loses detail.

The portable generator ran in memory on localhost. All 22 chapters played offline after loading, followed by restart, phone-width Moon revisit, minimal interface and accessibility checks. Direct file opening and physical mobile devices were not tested.
