# Fragments on the Sea of Tranquility

In [AS11-40-5952](archive/AS11-40-5952.jpg), loose fragments and their narrow shadows interrupt much finer soil. The old walking view had similar broad contours but ran together at close range. The new layer adds small uneven clusters with clearer gaps between them.

Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Archive credits and terms](ARCHIVE.md). The new material derives fine contrast and cluster density from the 1660 × 1660 patch left of the boot impression in [AS11-40-5878](archive/AS11-40-5878.jpg), starting at pixel (235, 2100). Neither photograph gives a height map. All fragment shapes, dimensions and locations are inferred.

## Matched Chromium views

The first three pairs use identical camera positions. The last two follow a W walk with stops about 0.017 scene units apart. Each column uses the same input sequence from the root Moon shortcut at 1100 × 760.

| View | bee5dd8 | Revised |
|---|---|---|
| Flag | ![Earlier Flag](evidence/LoamBaseFlag.jpg) | ![Revised Flag](evidence/LoamFinalFlag.jpg) |
| Field | ![Earlier Field](evidence/LoamBaseField.jpg) | ![Revised Field](evidence/LoamFinalField.jpg) |
| Plain | ![Earlier Plain](evidence/LoamBasePlain.jpg) | ![Revised Plain](evidence/LoamFinalPlain.jpg) |
| Near | ![Earlier Near](evidence/LoamBaseNear.jpg) | ![Revised Near](evidence/LoamFinalNear.jpg) |
| Low | ![Earlier Low](evidence/LoamBaseLow.jpg) | ![Revised Low](evidence/LoamFinalLow.jpg) |

## Construction and checks

From apollo run the following on Linux with Blender 4.3.2, Python with NumPy, SciPy and Pillow, and the existing walk dependencies.

```sh
blender -b -t 2 -P chip_profiles.py
python chip_bake.py
sh build.sh
```

Blender shapes and ray samples 48 irregular stone meshes. The baker scatters their profiles in small fans, softens the edges and computes low-angle shadows aligned with the scene light. One 2560 × 2560 grayscale JPEG covers 24 scene units across, fading before its edges. The shader attenuates the new detail in deep shade and dark tread marks. This costs one additional texture lookup and about 1.4 MiB in the source download. The fragments have no independent parallax. Larger rocks still show planar faces, and the ground near the horizon has less detail.

Serve the repository root at localhost port 8158. Run `python plain_motion.py index.html LoamFinal` and `python plain_test.py LoamFinal index.html` in apollo. The [earlier](evidence/LoamBaseMotion.json) and [revised](evidence/LoamFinalMotion.json) SwiftShader walks measured 3.34 and 4.39 draws/s over 14 draws each at 640 × 492 moving resolution. The timing intervals started about 0.23 scene units apart. These short runs cannot establish an improvement in speed. Software rendering remains slow and hardware GPU performance was not measured.

The generated portable edition served from memory on localhost passed all 22 chapters offline after initial load, restart, a phone-width Moon revisit, immersion and accessibility checks. Direct file opening and physical mobile devices were not tested.
