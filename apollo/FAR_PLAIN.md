# Beyond the lunar hollows

Look just below the skyline in Outer. A broad pale strip used to separate the nearby pits from the black sky. Shallow dark hollows and interrupted highlights now cross that strip. Compare Beyond to Outer after walking, then Rim and East after turning. The foreground in Field and the flag view change little.

## Historical context

[AS11-40-5952](archive/AS11-40-5952.jpg) shows patchy shadows continuing upslope. [AS11-40-5875](archive/AS11-40-5875.jpg) shows the low, quiet horizon behind the flag. Photographs courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Credits and existing soil derivative](ARCHIVE.md) · [JSC terms](https://eol.jsc.nasa.gov/FAQ/#terms) · [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/).

The new map is original. Blender samples the existing landscape across three times the width of the inner bake, adds clusters of worn depressions and scattered raised edges, then calculates slope lighting and shade with the same low sun. The shader blends in this ground-fixed layer outside the walking core. The positions, scale, brightness and shapes are artistic estimates. The darker distant patches can look exaggerated. This shading adds no new silhouette or physical depth to individual pits. The close shadows still show abrupt edges.

## Browser evidence

Unedited Chromium screenshots from the root Moon link at 1100 × 760. The [earlier](evidence/DustBase.log) and [selected](evidence/ScatterFar.log) eye coordinates match to the recorded precision in all nine views. Same exposure, keyboard walk and turns.

| View | c5b0482 | New outer plain |
| --- | --- | --- |
| Outer | ![Earlier Outer](evidence/DustBaseOuter.jpg) | ![Selected Outer](evidence/ScatterFarOuter.jpg) |
| Beyond | ![Earlier Beyond](evidence/DustBaseBeyond.jpg) | ![Selected Beyond](evidence/ScatterFarBeyond.jpg) |
| Near | ![Earlier Near](evidence/DustBaseNear.jpg) | ![Selected Near](evidence/ScatterFarNear.jpg) |
| Plain | ![Earlier Plain](evidence/DustBasePlain.jpg) | ![Selected Plain](evidence/ScatterFarPlain.jpg) |
| Rim | ![Earlier Rim](evidence/DustBaseRim.jpg) | ![Selected Rim](evidence/ScatterFarRim.jpg) |
| East | ![Earlier East](evidence/DustBaseEast.jpg) | ![Selected East](evidence/ScatterFarEast.jpg) |
| South | ![Earlier South](evidence/DustBaseSouth.jpg) | ![Selected South](evidence/ScatterFarSouth.jpg) |
| Flag | ![Earlier Flag](evidence/DustBaseFlag.jpg) | ![Selected Flag](evidence/ScatterFarFlag.jpg) |
| Field | ![Earlier Field](evidence/DustBaseField.jpg) | ![Selected Field](evidence/ScatterFarField.jpg) |

The new JPEG adds 1,219,135 bytes. Ten SwiftShader draws from Plain to Near took 2.892 seconds before and 3.057 after, or 3.46 versus 3.27 draws per second. Both runs were slow. One sample cannot establish a repeatable cost. Hardware GPUs, physical phones and direct file opening were untested.

With the repository root served on localhost port 8158, run from apollo with Blender 4.3.2 and the existing build dependencies.

```sh
sh sunlight.sh --outer
sh build.sh
python skyline_test.py Local index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The portable build served from memory on localhost passed [all 22 chapters offline after loading, restart and return to the lunar walk](evidence/ScatterFarReplay.log). Hidden interface, keyboard, emulated touch zoom and reduced motion checks passed.
