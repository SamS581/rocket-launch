# Morning over the marsh

In Above the Cape, let the doors open. Walk toward the White Room and drag to look down toward either shore. The last pair below comes from farther along the crossing.

## Evidence and boundaries

[NASA S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show the contrast between light foreground pavement, dark broad tracts of ground, water and low blue distance at a later moment. See [individual image credits](ARCHIVE.md), the [NASA history article](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) and [media guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/). They don't resolve the vegetation at walking scale. This is an original compressed scenic landscape. Pools, shorelines, scrub patterns, roads, buildings and morning colors are interpretive. No geographic survey or new third-party imagery was used.

The previous canvas used overlapping ellipses and strokes of constant width. The new 2048² Blender image uses several scales of correlated variation for sand, vegetation density and height. The bake samples occlusion toward the low morning sun. A blue separation marks water in the source texture. The browser cuts out those regions for a separate surface with small ripples, warm reflected light and distance haze. A coarse land mesh lifts darker vegetation patches slightly. Individual leaves and waves are not modeled.

## Browser comparison

Chromium via the root index.html at 1080 × 760. Raw JPEG frames with identical keyboard thresholds and pointer drags.

| Eye position | f8b5c94 | Revised |
|---|---|---|
| Coast | ![Previous Coast](evidence/MarshBeforeCoast.jpg) | ![Revised Coast](evidence/MarshFinalCoast.jpg) |
| Inland | ![Previous Inland](evidence/MarshBeforeInland.jpg) | ![Revised Inland](evidence/MarshFinalInland.jpg) |
| Lagoon | ![Previous Lagoon](evidence/MarshBeforeLagoon.jpg) | ![Revised Lagoon](evidence/MarshFinalLagoon.jpg) |
| Ahead | ![Previous Ahead](evidence/MarshBeforeAhead.jpg) | ![Revised Ahead](evidence/MarshFinalAhead.jpg) |
| Landing | ![Previous Landing](evidence/MarshBeforeLanding.jpg) | ![Revised Landing](evidence/MarshFinalLanding.jpg) |

The landing is at z = 11.930. Ahead, Coast and Inland are at 9.414. Lagoon is at 6.672. The clearest changes appear inland where the old even loop gives way to inlets and pools, and in the nearer coastal view where shadows break up the verge. An earlier trial made the road ripple with the vegetation. The selected version excludes a band around both road paths from the height adjustment. The buildings remain repetitive, scrub still reads as a textured surface up close, and the water highlights are static.

## Performance and reproduction

The first 13 canvas draws during the walk measured 3.60 draws/s before and 3.52 after (about 2.4% lower). These short SwiftShader samples are too short to establish a reliable difference. Both were slow. The first walking endpoint rose from 186,540 to 212,082 submitted triangles. The extra JPEG is about 1.3 MiB. Hardware GPU, actual phone and direct file opening remain untested.

Raw output, earlier then selected. Arrays give elapsed browser milliseconds, frame counter, eye, buffer dimensions and triangle count.

```text
landing eye 0.000,1.590,11.930
walk eye 0.000,1.590,9.414
[32996.59999999404, 1, '0.000,1.590,11.930', 880, 619, 187252] [36605, 14, '0.000,1.590,9.414', 880, 619, 186540] 3.602704799905367
far eye [48071.80000001192, 31, '0.000,1.590,6.672', 880, 619, 186540]
landing eye 0.000,1.590,11.930
walk eye 0.000,1.590,9.414
[39787.40000000596, 2, '0.000,1.590,11.930', 880, 619, 212794] [43484, 15, '0.000,1.590,9.414', 880, 619, 212082] 3.5167451171403346
far eye [55178.09999999404, 32, '0.000,1.590,6.672', 880, 619, 212082]
```

From apollo with the repository root on localhost port 8158 and walk dependencies installed

```sh
blender -b -t 2 --python-exit-code 1 -P estuary_bake.py
sh build.sh
python estuary_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The selected portable build was generated in memory and served from localhost port 8398. All 22 chapters passed after disconnecting Chromium following the initial load, including restart and a narrow-screen jump back to the Moon. Separate interface and accessibility runs passed cue fading, dismissal, resume, touch magnification and reduced motion.
