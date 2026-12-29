# Walking above the Cape

Let the lift open, walk forward with W, then turn toward either shore by dragging. The handrail catches a narrow highlight along its curved surface. The ribbed ceiling, sleeves and edge trim cast shadows across the crossing. A Blender bake replaces the flat stripes underfoot.

## Matched browser views

Chromium at 1080 × 760 via the repository root index.html. Both captures start after the automatic handoff and use the same forward walk and pointer drags. Camera positions matched to three decimals in exhibit coordinates (y = 1.590). The images are original browser JPEGs.

| Eye position | 29b88fd | New crossing |
|---|---|---|
| Landing z = 11.930 | ![Old exit](evidence/DeckBeforeLanding.jpg) | ![New exit](evidence/DeckAfterLanding.jpg) |
| Forward z = 9.414 | ![Old forward](evidence/DeckBeforeAhead.jpg) | ![New forward](evidence/DeckAfterAhead.jpg) |
| Coast z = 9.414 | ![Old coast](evidence/DeckBeforeCoast.jpg) | ![New coast](evidence/DeckAfterCoast.jpg) |
| Inland z = 9.414 | ![Old inland](evidence/DeckBeforeInland.jpg) | ![New inland](evidence/DeckAfterInland.jpg) |

## Evidence and interpretation

NASA [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show a low blue horizon, water and pale ground from above at a later moment. [NASA credits and source links](ARCHIVE.md) · [NASA media guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/). Those photographs do not establish this walkway. The crossing is original scenery. Its proportions, ochre paint, ceiling, grating pattern and wear are invented. The geography and light are compressed for the exhibit. No new outside assets or audio.

Blender samples a patch of rounded intersecting bars against a recessed backing, tracing local visibility and a directional highlight. The resulting single channel tile uses mipmaps in the browser. The recesses have no parallax. The curved rails and ceiling detail share one merged mesh. Shadow edges still stair-step, some repeating shapes are conspicuous and the low buildings below remain simple blocks.

## Timing

Each run counted 13 canvas draws from the landing to the second position, with 880 × 619 buffers at both endpoints. SwiftShader measured 3.59 draws/s before and 3.99 after. The endpoint rose from 172,950 to 186,540 submitted triangles. These short samples do not establish a sustained speedup. Neither was smooth. No hardware GPU or physical phone measurement.

```text
landing eye 0.000,1.590,11.930
walk eye 0.000,1.590,9.414
[38077.80000001192, 2, '0.000,1.590,11.930', 880, 619, 173662] [41700.59999999404, 15, '0.000,1.590,9.414', 880, 619, 172950] 3.5883846748548542
landing eye 0.000,1.590,11.930
walk eye 0.000,1.590,9.414
[39484.19999998808, 2, '0.000,1.590,11.930', 880, 619, 187252] [42741.59999999404, 15, '0.000,1.590,9.414', 880, 619, 186540] 3.990912998089339
```

Raw rows above contain browser milliseconds, draw count, eye, width, height and triangles. Regenerate from apollo with the repository served on port 8158 and walk dependencies installed.

```sh
blender -b -t 2 --python-exit-code 1 -P deck_bake.py
sh build.sh
python passage_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The portable tests passed on a memory-backed build served on localhost port 8398. Chromium disconnected after loading for the 22-chapter replay, restart and narrow-screen return to the Moon. Separate interface and accessibility checks passed including cue fade, Escape, touch zoom and reduced motion. Direct file opening was not tested.
