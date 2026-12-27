# Leaving tracks at Tranquility Base

| Before walking | After walking and returning to the same view |
| --- | --- |
| ![Clear patch](evidence/clean.jpg) | ![New print](evidence/walked.jpg) |

NASA Johnson Space Center identifies [AS11-40-5878](https://images-api.nasa.gov/search?nasa_id=AS11-40-5878) as a bootprint photographed during the Apollo 11 surface visit. Compare [the NASA frame](https://images-assets.nasa.gov/image/as11-40-5878/as11-40-5878~small.jpg) with the images above. The transverse ridges and dark impression are visible in both. The photograph shows displaced soil and a much stronger lip shadow. The [revised material](POWDER.md) shades tread relief and local rim shadows while following terrain slope. It does not displace grains. The full JSC scan is available in the surface menu at the tracks viewpoint. See [credits](ARCHIVE.md).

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

The [walking sample](evidence/movement.json) counts 14 scene renders during held D at 880 × 676 on SwiftShader. The portable baseline at 1178894 delivered 5.47 renders/s. The denser ground mesh and persistent tracks delivered 3.89 in an earlier run and 4.25 in the earlier visor build. The close detail pass measured 3.42 and the lighting and articulated suit pass measured 3.02. All samples are sluggish. These are browser submissions on a shared CPU, with no display timing or hardware GPU measurement. The tiled terrain and partial track upload sample measured 3.59. Cache and load variation can exceed the difference between short samples.

## Close suit comparison

![Lunar suit study](evidence/visor.jpg)

Use View Eagle and advance through the surface views to See suit. [NASA JSC AS11-40-5903](https://images-api.nasa.gov/search?nasa_id=AS11-40-5903) identifies Aldrin on the surface. [See the original photograph](https://images-assets.nasa.gov/image/as11-40-5903/as11-40-5903~small.jpg) for the folds, dark fittings, reflected ground and bent arm. Open the suit photograph from Options for the full JSC scan. Our anonymous articulated mannequin has simpler fabric and joint shapes, a different pose and no photographer in the reflection. The scene captures its surroundings once from helmet height, so later visitor tracks do not appear in the visor.

## Close detail comparison

| Earlier pass | New pass at the same viewpoint |
|---|---|
| ![Earlier soil](evidence/dustPrior.jpg) | ![Soil and tracks](evidence/dust.jpg) |
| ![Earlier suit](evidence/visorPrior.jpg) | ![Fabric and rim](evidence/visor.jpg) |

Compare NASA Johnson Space Center's [window photograph AS11-37-5458](https://images-assets.nasa.gov/image/as11-37-5458/as11-37-5458~small.jpg) with [stereo close-up AS11-45-6709](https://images-assets.nasa.gov/image/as11-45-6709/as11-45-6709~small.jpg). The first shows scattered, irregular fragments and patches of relatively clear soil. The second shows smaller grains embedded in rock. Both are study references only. The two exposures and camera heights are different from our walking view.

The new render varies fragment profiles and shades their bases. The tread shading responds to light through a normal perturbation. The suit has more folds, woven surface relief and a gathered hood. These are original approximations. The tread remains a surface effect, the largest stones still have faceted edges and the mannequin's cloth remains rigid.

## Light, dust and an articulated suit

| Previous lighting | Revised lighting at the same position |
|---|---|
| ![Previous flag](evidence/flagBaseline.jpg) | ![Flag](evidence/flag.jpg) |
| ![Previous dust](evidence/dustBaseline.jpg) | ![Tracks](evidence/dust.jpg) |
| ![Previous reverse](evidence/returnBaseline.jpg) | ![Looking away from the Sun](evidence/return.jpg) |
| ![Previous suit](evidence/visorBaseline.jpg) | ![Cuffs and gloves](evidence/visor.jpg) |

Compare the [original NASA frame](assets/as11-40-5875.jpg) with the initial view. Less blue fill and a stronger simulated contribution from light reflected off the soil shift the shaded side toward gray. The soil shader mixes diffuse shading with a view-dependent approximation of single scattering. The reverse view brightens as the observer looks along the incoming sunlight. The result is artistic and has no photometric calibration. A rotated second texture layer adds fine grain without importing another asset. Rock distribution and trails still repeat.

| Glove raised | Glove lowered |
|---|---|
| ![Raised](evidence/gesture.jpg) | ![Lowered](evidence/lowered.jpg) |

Press V four times from the initial flag view to see the short gesture. It is original movement by the anonymous suit exhibit. It makes no historical claim about the actions of any specific person. The articulated shoulders, elbows and wrists carry the sleeves and gloves. Fingers are individually modeled in a fixed curve. Boots stay planted, and the torso and cloth have no dynamic deformation. Reduced motion disables this gesture. The flight photographs remain still.

Run `python verify.py Apollo11.html#moon` in apollo to collect the comparison and pose frames. The script waits for the arm to lift and lower. `python accessible_test.py` checks reduced motion and two-finger zoom under Chromium touch emulation.

## Rendering cost

The surface uses the same 256 × 256 grid divided into 64 independently culled tiles with shared attributes. At this earlier checkpoint boot impressions updated a 48 × 48 region of a 2,048 × 2,048 texture. The GPU still regenerates its mipmaps. Compared with [54048f5](https://github.com/SamS581/rocket-launch/commit/54048f5c9cc2a55452a5e66a756ab2b2b3f1a179), the saved flag JPEG had zero pixel difference and the new-track view had normalized mean absolute error 0.000063. The latter includes timing variation during real keyboard input.

To compare a render against the preceding build, from apollo run

```sh
git show 54048f5:apollo/evidence/flag.jpg > /tmp/previous-flag.jpg
compare -metric MAE /tmp/previous-flag.jpg evidence/flag.jpg null:
```

Substitute walked.jpg for both source paths to examine the new print.

## Photographic detail in the walk

| Original procedural pass | With AS11-40-5878 grain |
|---|---|
| ![Ground before](evidence/dustPreFilm.jpg) | ![Ground after](evidence/dust.jpg) |
| ![Flag before](evidence/flagPreFilm.jpg) | ![Flag after](evidence/flag.jpg) |
| ![Suit before](evidence/visorPreFilm.jpg) | ![Suit after](evidence/visor.jpg) |

[grains.js](grains.js) reads a 1,660-pixel square starting at (235, 2100) in the NASA JSC scan of the boot impression. It removes broad illumination variation and blends the edges before projecting the resulting detail into the modeled soil. The texture changes the shading, with no new elevation measurements. Baked dark specks in the photograph and tile repetition can still show. The angle of illumination, visible horizon and foreground placement remain estimates.

| Flag and horizon | Boot impression | Suit |
|---|---|---|
| ![Scan](evidence/scan5875.jpg) | ![Scan](evidence/scan5878.jpg) | ![Scan](evidence/scan5903.jpg) |

From the flag, tracks and suit views, tap or use Escape to inspect the corresponding full film scan. The photographs remain fixed during inspection. Tap to return. Run `python surface_film_test.py` to open each scan from the portable build. [Credits](ARCHIVE.md)
