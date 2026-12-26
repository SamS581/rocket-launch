# Leaving tracks at Tranquility Base

| Before walking | After walking and returning to the same view |
| --- | --- |
| ![Clear patch](evidence/clean.jpg) | ![New print](evidence/walked.jpg) |

NASA Johnson Space Center identifies [AS11-40-5878](https://images-api.nasa.gov/search?nasa_id=AS11-40-5878) as a bootprint photographed during the Apollo 11 surface visit. Compare [the NASA frame](https://images-assets.nasa.gov/image/as11-40-5878/as11-40-5878~small.jpg) with the images above. The transverse ridges and dark impression are visible in both. The photograph shows displaced soil and a much stronger lip shadow. Our original canvas drawing only changes the soil color and follows terrain slope. It does not displace grains. No copy of this additional reference is distributed. See [credits](ARCHIVE.md).

The scene keeps new tracks within about 12 metres of the flag along each axis until reload. Reset restores the camera. The existing trails and visitor's stride are invented. No tracks or exhibits are shown during the cinematic approach.

| NASA comparison | Initial view | Moved right |
| --- | --- | --- |
| ![NASA](evidence/archive.jpg) | ![Initial](evidence/flag.jpg) | ![Translated](evidence/translated.jpg) |

The horizon and relative placement are approximated. The suit is much more rigid than the photograph. The flag and suit shift by different amounts against the horizon as the eye moves. Neither the rocks nor the craters are mapped from a survey.

![Cinematic approach](evidence/descent.jpg)

## Repeat the checks

Serve the repository root on port 8158 and use Python Playwright with Chromium at /usr/bin/chromium. From apollo run the following commands individually.

```sh
python movement_test.py
python tracks_test.py
python verify.py 'Apollo11.html#moon'
python journey_test.py
python journey_test.py index.html
```

The [walking sample](evidence/movement.json) counts 14 scene renders during held D at 880 × 676 on SwiftShader. The portable baseline at 1178894 delivered 5.47 renders/s. The denser ground mesh and persistent tracks delivered 3.89 in an earlier run and 4.25 in the current visor build. Both are sluggish. These are browser submissions on a shared CPU, with no display timing or hardware GPU measurement. Prioritize separate distant terrain detail levels and smaller dirty texture uploads before increasing density again.

## Close suit comparison

![Lunar suit study](evidence/visor.jpg)

Use View Eagle and advance through the surface views to See suit. [NASA JSC AS11-40-5903](https://images-api.nasa.gov/search?nasa_id=AS11-40-5903) identifies Aldrin on the surface. [See the original photograph](https://images-assets.nasa.gov/image/as11-40-5903/as11-40-5903~small.jpg) for the folds, dark fittings, reflected ground and bent arm. The original is linked for study only. Our anonymous stationary mannequin has simpler fabric and joint shapes, a different pose and no photographer in the reflection. The scene captures its surroundings once from helmet height, so later visitor tracks do not appear in the visor.
