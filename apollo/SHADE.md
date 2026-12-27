# Dust in the shadow of Eagle

In [NASA AS11-40-5875](archive/AS11-40-5875.jpg) the bright suit stands clear of a long, dark band across disturbed soil. [AS11-40-5952](archive/AS11-40-5952.jpg) shows the abrupt edges of equipment shadows against patchy gray ground. The green cast in these scans extends into the sky, so matching their RGB values literally would give a misleading surface color.

The revised ground uses the existing high-frequency soil sample from [AS11-40-5878](archive/AS11-40-5878.jpg) at three scales. An oblique layer varies the fine contrast over broader clumps. The material suppresses the former brown cast and strengthens small normal variations. A low directional light still casts the silhouettes. A weak fill on the props and a slope-dependent reflected-light approximation on dust reveal texture under them. The fill represents scattered light from nearby surfaces. It is an artistic estimate with no atmospheric scattering or measured photometry.

Image courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Source links and usage notes](ARCHIVE.md). No additional media. The figures, prop placement, terrain and illumination remain reconstructions. The previous [ground contact and relief](PLAIN.md) geometry is unchanged.

## First-person Chromium captures

| View | 13a401c | Revised |
|---|---|---|
| Flag and shadow | ![Flag before](evidence/plainNewFlag.jpg) | ![Flag after](evidence/lightFlag.jpg) |
| Reflector and tread | ![Field before](evidence/plainNewField.jpg) | ![Field after](evidence/lightField.jpg) |
| Turn across the plain | ![Plain before](evidence/plainNewPlain.jpg) | ![Plain after](evidence/lightPlain.jpg) |
| Walk forward | ![Walk before](evidence/plainNewNear.jpg) | ![Walk after](evidence/lightNear.jpg) |
| Look down | ![Soil before](evidence/plainNewLow.jpg) | ![Soil after](evidence/lightLow.jpg) |

The first three camera positions match. Holding W from (-2.370, 1.470, 8.640) stopped at (-4.353, 1.579, 8.758) previously and (-4.202, 1.573, 8.749) this time. Frame timing shifts the final two views slightly.

In the flag frame a fixed shadow crop went from mean grayscale 17.7 to 41.9 with standard deviation rising from 2.7 to 5.4. A lit patch went from 82.1 to 97.7 with standard deviation falling from 18.8 to 17.3. These are 8-bit JPEG measurements of visible variation, including compression noise. The elevated shadow floor can look too even in deep hollows. Some distant ridges approach white and angular stone outlines remain visible.

## Reproduce

Serve the repository root with `python3 -m http.server 8158`. From apollo in a disposable checkout with Chromium, Playwright and Pillow run

```sh
python plain_test.py light Apollo11.html
python shade_check.py
python plain_motion.py Apollo11.html light
python journey_test.py
python immersion_test.py
```

The [new walking sample](evidence/lightMotion.json) took 4.16 seconds for 14 draws at 880 × 676 versus [4.01 seconds](evidence/plainNewMotion.json) previously. That is 3.36 versus 3.49 draws per second on SwiftShader. Short runs with differing start offsets cannot isolate the material cost. Software walking remains choppy. Hardware rendering and direct file loading were not tested.

Both localhost regressions passed through all 22 chapters, replay, the phone-width Moon shortcut, cue fade, options and resume. Compare the [brief text](evidence/cue.jpg) and [clear view](evidence/quiet.jpg).
