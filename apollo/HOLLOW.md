# Sunlight across the hollow

Look at the back wall across the depression in **Lip**, especially the small comb-shaped shadows just below the skyline. In the earlier build the shadow map sampled the same ground that it shaded. The new bake separates ground visibility from the live shadows of objects. The stripes have largely disappeared and more intermediate hollows read against the light. Some stretching remains on the closest flank. The skyline geometry and walking heights are unchanged.

## Photographic comparison

The [NASA Johnson Space Center panorama JSC2008E040725](https://images-assets.nasa.gov/image/jsc2008e040725/jsc2008e040725~medium.jpg) shows an irregular dark hollow, a shallow skyline and patches of darker soil beyond the rim. [AS11-40-5952](archive/AS11-40-5952.jpg) shows the variation in fragment density. The shader reuses contrast from the existing patch of [AS11-40-5878](archive/AS11-40-5878.jpg) with different projections across sloping ground. Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Credit and modification record](ARCHIVE.md). No new photographic files were imported. The landscape and light are artistic approximations without geographic registration.

## Chromium views from the lunar walk

| Position | df2eb10 | Revised |
|---|---|---|
| Lip | ![Earlier Lip](evidence/ShelfFinalLip.jpg) | ![Revised Lip](evidence/SunStudyLip.jpg) |
| Plain | ![Earlier Plain](evidence/ShelfFinalPlain.jpg) | ![Revised Plain](evidence/SunStudyPlain.jpg) |
| Near | ![Earlier Near](evidence/ShelfFinalNear.jpg) | ![Revised Near](evidence/SunStudyNear.jpg) |
| Flag | ![Earlier Flag](evidence/ShelfFinalFlag.jpg) | ![Revised Flag](evidence/SunStudyFlag.jpg) |

Flag and Plain match exactly. Keyboard timing moved Near by 0.017 scene units and Lip by 0.050. The [earlier run](APRON.md) took 2.31 seconds for ten draws between Plain and Near. The revised 1100 × 760 SwiftShader run took 2.97 seconds for ten draws (3.37 draws/s). Both are slow and short. The additional material samples and 836 KiB texture have a cost.

## Build and checks

Run `sh sunlight.sh` in apollo using the existing walk dependencies, Node, Blender 4.3.2 and Python with Pillow. Then run `sh build.sh`. Serve the repository root at localhost port 8158 and run `python apron_test.py Repeat index.html` with Playwright and Chromium.

The bake exports the same seeded Three.js grid the visitor walks on. Blender casts vertical rays into its triangles, adds uneven clusters of sub-grid fragments to the sampled heights and sweeps the surface for oblique sun visibility. Small clumps affect shading only. The browser applies this map to the ground and stones and keeps the other objects' shadows live. Terrain occlusion on raised rocks is approximate, the map fades in the distance and it must be regenerated after changes to the terrain or sunlight.

The generated portable build passed all 22 chapters offline after loading on localhost, restart, narrow-screen Moon revisit, immersion and accessibility checks. Physical phones, direct file opening and hardware GPU performance were not verified.
