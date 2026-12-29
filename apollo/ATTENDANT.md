# The attendant at the van

[NASA S69-39956](archive/0-4.jpg) shows a short-brimmed pale cap, loose white work clothes, darker shoes and an attendant standing just outside the open van. See [NASA publication and media terms](ARCHIVE.md). The figure here is an anonymous composite. The pose, colors, round patch and tailoring are invented. No face, insignia or identity was taken from the photograph.

## Source and reuse

The head, neck and hands are adapted from the [MakeHuman HM08 mesh](https://github.com/makehumancommunity/makehuman/blob/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/3dobjs/base.obj). The mesh header records its September 2020 CC0 release and names Data Collection AB, Joel Palmius and Jonas Hauquier as copyright holders at release. [CC0 1.0 Universal, upstream asset terms](https://github.com/makehumancommunity/makehuman/blob/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/LICENSE.ASSETS.md). No MakeHuman application code or third-party skin maps are included.

The Blender script checks the input SHA-256, extracts exposed regions and poses them. The clothing, cap, eyes, shoes and skin coloring are original. The renderer uses a shared fabric texture generator and an indexed mesh with ambient occlusion and overhead shading baked in Blender. The attendant casts a shadow onto the pavement. Self-shading is baked to avoid speckling on folds.

## Rebuild

Run in apollo using Blender 4.3.2 and the existing build dependencies.

```sh
curl -fsSL https://raw.githubusercontent.com/makehumancommunity/makehuman/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/3dobjs/base.obj -o /tmp/mhbase.obj
blender -b -t 2 --python-exit-code 1 -P attendant_bake.py -- /tmp/mhbase.obj
sh build.sh
```

## Walking comparisons

Serve the repository root on localhost port 8158, then run `python attendant_test.py AttendantFinal index.html` from apollo. Run the same script with label AttendantOld against the 1dc039d build to reproduce the earlier column. The test enters from the root page, advances to the van, walks down the steps, turns and moves along the edge of the walking area. Both 1100 × 760 Chromium runs reached the same five eye positions to three decimals. No menu or text was removed from the screenshots.

| View | 1dc039d | Revised |
|---|---|---|
| Close | ![Earlier Close](evidence/AttendantOldClose.jpg) | ![Revised Close](evidence/AttendantFinalClose.jpg) |
| Passing | ![Earlier Passing](evidence/AttendantOldPassing.jpg) | ![Revised Passing](evidence/AttendantFinalPassing.jpg) |
| Side | ![Earlier Side](evidence/AttendantOldSide.jpg) | ![Revised Side](evidence/AttendantFinalSide.jpg) |
| Pavement | ![Earlier Pavement](evidence/AttendantOldPavement.jpg) | ![Revised Pavement](evidence/AttendantFinalPavement.jpg) |
| Steps | ![Earlier Steps](evidence/AttendantOldSteps.jpg) | ![Revised Steps](evidence/AttendantFinalSteps.jpg) |

The selected mesh uses 11,077 vertices and 21,339 triangles. An earlier wardrobe trial was rejected for sleeve distortion and a dark patch across the pocket. The final bake follows the chest surface with the pocket fabric, adjusts the bend in the sleeve and reduces the first version’s 43,920 triangles by about half.

The walk from (0, 2.100, 7.332) to (0, 1.590, 4.589) took [4.96 seconds before](evidence/AttendantOld.json) and [4.63 seconds after](evidence/AttendantFinal.json) for 14 draws each at a moving width of 640. That is 2.82 versus 3.03 draws/s in SwiftShader. These are short runs, not evidence of a sustained speedup. Software rendering remains slow. Real GPU behavior is unmeasured.

The attendant is static. Hands and facial shading still look sculpted near the walking boundary. The other three onlookers retain the earlier simplified geometry.

The portable generator served this bundle from memory over localhost. All 22 chapters passed offline after loading, followed by restart, a phone-width Moon revisit, immersion and accessibility checks. Direct file opening and physical phones were not tested.
