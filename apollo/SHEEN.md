# Sunlight on the lunar exhibit

[AS11-40-5920 • surface detail](https://eol.jsc.nasa.gov/DatabaseImages/ISD/highres/AS11/AS11-40-5920.JPG) · [AS11-40-5928 • wider view](https://eol.jsc.nasa.gov/DatabaseImages/ISD/highres/AS11/AS11-40-5928.JPG) · [NASA Johnson Space Center credits and verification](ARCHIVE.md#foil-and-light-references)

Compare the narrow broken highlights, orange-brown shadow tones and dark contacts in 5920 with the base view. In 5928, the pale upper silhouette is visible even where the lower coverings are very dark. The display interprets those contrasts from another angle. It uses NASA's generic decorative model and original artistic folds. The color, pleating, light placement, surrounding relief and distances are approximations. The cabin and its existing transition into the surface chapter were retained.

| Interactive Chromium view | 6dd1811 | Revised |
|---|---|---|
| Across the site | ![Previous wide](evidence/sheenOldWide.jpg) | ![New wide](evidence/sheenFinalWide.jpg) |
| Midway | ![Previous middle](evidence/sheenOldMid.jpg) | ![New middle](evidence/sheenFinalMid.jpg) |
| Close | ![Previous close](evidence/sheenOldClose.jpg) | ![New close](evidence/sheenFinalClose.jpg) |
| Looking down | ![Previous contact](evidence/sheenOldBase.jpg) | ![New contact](evidence/sheenFinalBase.jpg) |

## What the visitor sees

The broad wrap gathers between edges. Smaller creases reflect a bright plain and black sky as the visitor turns. The shader uses the same low sun direction as the landscape. Folded surfaces on the nearby field display share the treatment. A shallow variation in distant relief breaks up the horizon without changing the floor of the walking area.

Blender Cycles rendered a [sample of the folded material](foil_sample.png) under a low light and a split dark and bright environment. The blue channel of the material map carries its luminance variation. Two slope channels bend the live highlights. The exhibit also reuses a small contrast sample from the existing NASA AS11-40-5953 photograph. Blender traced short visibility rays at the model vertices and upward from a plane beneath the display. The browser combines those visibility values with the live shadows. This approximation cannot capture every fold, ground irregularity or reflection. Some facets remain visible and sun-facing highlights can clip. The display is still a reconstruction.

## Rebuild and test

The generated assets are committed. From apollo with Blender 4.3.2 and the web build dependencies, regenerate with the commands below. The visibility data relies on the existing GLB vertex order. The comparison option restores the previous treatment. Serve the repository root on localhost port 8158 for the Chromium tests.

```sh
blender -b -t 4 --python-exit-code 1 -P sheen_bake.py
sh build.sh
python sheen_test.py prior 'index.html?oldFinish'
python sheen_test.py revised index.html
```

## Walking measurements

The test starts at the normal web entry with the Moon bookmark, selects the wide stop and holds D then W. The starting, close and downward views match at the displayed coordinates. The middle stop differs by 0.001 scene units along x. The camera ends at (−4.347, 1.580, 2.228). Each run used Chromium software WebGL at an 1100 × 760 viewport, 880 × 608 resting canvas, with 20 draws on the first W segment and 19 on the second.

| Run | First segment, draws/s | Second segment, draws/s |
|---|---:|---:|
| 6dd1811 | 3.13 | 3.33 |
| Revised | 3.02 | 3.17 |
| Same build, oldFinish | 3.22 | 2.79 |

Both segments were slower than the original baseline. Results vary between short runs. Software movement remains choppy, and hardware GPU performance is unknown.

The regenerated portable document passed journey_test.py --offline through the cabin, surface chapters, splashdown, restart and a phone-width Moon visit. immersion_test.py and accessible_test.py passed. The portable document loaded over localhost before the browser disconnected. Direct file opening and physical mobile devices were not tested.
