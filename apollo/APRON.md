# Beyond the crater lip

Compare the interrupted shadow at the edge of the hollow and the subdued skyline in [NASA JSC panorama JSC2008E040725](https://images-assets.nasa.gov/image/jsc2008e040725/jsc2008e040725~medium.jpg). The closer [AS11-40-5952](archive/AS11-40-5952.jpg) and [5953](archive/AS11-40-5953.jpg) show irregular groups of fragments with comparatively quiet ground between them. [NASA image sources and credits](ARCHIVE.md). This is an original visual interpretation. No new photographic material was embedded. The craters, distances and lighting are invented, with no registration to a surveyed landscape.

The earlier build had a broad, almost white band beyond the nearby crater. The revised view breaks it up with overlapping hollows and uneven lips. Blender samples the same nonuniform grid as the walking scene, adding relief, variations in dust tone and directional shadow from the added layer. The first trial looked too rugged. The selected bake retains 57% of that extra height. The original foreground stays in place. Farther out the visitor's eye follows the same triangles used to place the rocks. There are no additional terrain triangles or runtime shadow passes.

## Chromium at walking height

| View | 6bb1f90 | Revised |
|---|---|---|
| Plain | ![Earlier Plain](evidence/ShelfOldPlain.jpg) | ![Revised Plain](evidence/ShelfFinalPlain.jpg) |
| Near | ![Earlier Near](evidence/ShelfOldNear.jpg) | ![Revised Near](evidence/ShelfFinalNear.jpg) |
| Lip | ![Earlier Lip](evidence/ShelfOldLip.jpg) | ![Revised Lip](evidence/ShelfFinalLip.jpg) |
| Flag | ![Earlier Flag](evidence/ShelfOldFlag.jpg) | ![Revised Flag](evidence/ShelfFinalFlag.jpg) |

The first two fixed viewpoints (Flag and Plain) matched exactly. Keyboard release timing shifted Near by 0.017 scene units and Lip by 0.126 horizontally. The 1100 × 760 SwiftShader walk from Plain to Near recorded ten draws in 3.42 seconds before and 2.31 after. The baseline overlapped other browser checks, so these runs cannot establish a speedup. Both are slow. The fixed shadow approximation only sees the new layer. The far ground still loses fine texture and steep slopes show streaks.

## Reproduce

From apollo with Blender 4.3.2 run `blender -b -t 2 --python-exit-code 1 -P apron_bake.py`, then `sh build.sh`. Serve the repo root on port 8158 and run `python apron_test.py Repeat index.html` with Playwright and Chromium. The comparison used the earlier app.js from Git served at the same URL. The existing oldPlain option disables the additional relief too.

The portable build passed all 22 chapters offline after loading on localhost, restart, a narrow-screen lunar revisit, immersion and accessibility tests. Direct file opening, physical phones and hardware GPUs were not tested.
