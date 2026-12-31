# Between the lagoon and the Atlantic

From the elevated walkway look across the road toward the rising sun. The first dark water is the lagoon. A low sandy strip separates it from the brighter Atlantic. Turn inland for a wider reach of water behind the scrub. The coast and inland views show the largest changes. The view straight down the passage changes very little.

## What the photographs establish

NASA [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show broad water and low bands of dark coastal vegetation, seen from above in different light. [NASA publication](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) · [archive register](ARCHIVE.md) · [educational media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). These are visual references only. Both maps and the shading are original.

The view compresses geography for the exhibit. The lagoon outline, islands, beach profile, shoreward bend of the painted road, plant distribution, surf and early morning colors are artistic inferences. The cameras do not reproduce the archival viewpoints.

Blender generates the land painting and a second map for shallows, shelter and surface variation. Low ridges cast shadows into the painting. A raised strip on the ground mesh gives the beach a crest. The water shading combines cooler open water, interrupted pale breakers, sun glints and distance haze. The first trial left gaps in the beach and the inland water ran abruptly to the map edge. The selected version keeps a continuous strip of sand and closes the inland margin.

## Whole browser frames

| View | cccd11d | Selected |
| --- | --- | --- |
| Inland | ![Earlier Inland](evidence/ShelfOldInland.jpg) | ![Selected Inland](evidence/SoundFinalInland.jpg) |
| Coast | ![Earlier Coast](evidence/ShelfOldCoast.jpg) | ![Selected Coast](evidence/SoundFinalCoast.jpg) |
| Lagoon | ![Earlier Lagoon](evidence/ShelfOldLagoon.jpg) | ![Selected Lagoon](evidence/SoundFinalLagoon.jpg) |
| Landing | ![Earlier Landing](evidence/ShelfOldLanding.jpg) | ![Selected Landing](evidence/SoundFinalLanding.jpg) |
| Ahead | ![Earlier Ahead](evidence/ShelfOldAhead.jpg) | ![Selected Ahead](evidence/SoundFinalAhead.jpg) |

Run the [estuary comparison commands](INLETS.md#verification) from apollo with a fresh image prefix. Both Chromium runs use the same 1080 × 760 viewport, exposure and drag inputs. [Before](evidence/SoundPrior.log) and [after](evidence/SoundFinal.log) match at recorded depth 11.930 for Landing and 9.414 for Ahead, Inland and Coast. Lagoon follows another walk, reaching 6.672 before and 6.688 after. Eye height is 1.590 throughout.

On SwiftShader, 13 draws at 880 × 619 took 3.002 seconds before and 3.048 seconds after (4.33 and 4.27 draws per second). Forward triangles fell from 255,138 to 251,602. This is a single brief sample and software walking is choppy. Hardware GPUs, physical phones and direct file opening were untested.

The foam is a fixed pattern and the reflection shifts with viewpoint. The far land is still painted, the horizon fades heavily and nearby foliage can look like overlapping cutouts. The straight road edges and boxy buildings remain conspicuous.

The generated portable build passed [all 22 chapters offline after localhost loading](evidence/SoundReplay.log), restart and the phone-width jump. The separate immersion and accessibility checks passed, including hidden controls, keyboard input, touch zoom and reduced motion.
