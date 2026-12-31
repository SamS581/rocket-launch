# The Cape • looking across the water

In the elevated walkway scene, walk forward and look down to either side. The left image in each pair is from 6d60fbd. The right shows the new shading.

| Chromium | Before | After |
|---|---|---|
| Inland sound | ![Inland before](evidence/TideBeforeInland.jpg) | ![Inland after](evidence/TideLightInland.jpg) |
| Coast | ![Coast before](evidence/TideBeforeCoast.jpg) | ![Coast after](evidence/TideLightCoast.jpg) |
| Further along | ![Lagoon before](evidence/TideBeforeLagoon.jpg) | ![Lagoon after](evidence/TideLightLagoon.jpg) |

NASA [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show the low horizon, water, pale coastal strip and dark vegetation later in the morning. [NASA credits and use notes](ARCHIVE.md). The shoreline is compressed and inferred. The dawn light, wind and vegetation reflections are artistic interpretations. All new shading is original and reuses the existing [Blender landscape bake](estuary_bake.py).

The original inland water reads as a smooth blue sheet. The revision samples the same land mask along a reflected sightline to darken sheltered edges. Two scales of wind texture break up the reflected sky and sun. Less haze keeps the distant water visible. The surface remains flat, the highlights are static and somewhat speckled, and the broad wind patches are more conspicuous than in the photographs. The tree crowns still look repetitive.

## Recheck

Serve the repository root on localhost port 8158. From apollo run `sh build.sh` and `python estuary_test.py Fresh index.html`. The [earlier](evidence/TideBefore.log) and [selected](evidence/TideLight.log) runs matched at eye height 1.590 and z 9.414 on both headings. The translated pair differs by 0.021 scene units along the walkway (6.651 versus 6.672) due to keyboard release timing.

The 13-draw SwiftShader samples were 2.45 and 4.29 draws/s respectively. Browser workloads overlapped, so these figures do not demonstrate a speedup. Both were choppy. The material adds two texture samples without changing the 251,602 visible triangles at the first stop. No GPU hardware, physical phone or direct file opening was tested.

[Portable localhost replay](evidence/TideReplay.log) passed all 22 chapters offline after initial load, restart and chapter selection. The separate immersion and accessibility tests passed.
