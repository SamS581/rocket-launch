# Across the coastal scrub

On the elevated walkway turn right and look down over the water. A sharp pale line used to mark the edge of the backdrop. The extended water now fades into the same haze as the lower sky. Look inland at the clumps between the road and the irregular shore. Separate crowns project above the ground painting and cast long soft shadows away from the morning light. Forward-facing views change less.

## Historical limits

NASA [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show broad water, dark low ground and pale paved areas in later light. [NASA publication](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) · [credits and educational media terms](ARCHIVE.md). No new photographic material is distributed. Neither frame resolves individual shrubs. The compressed shoreline, thickets, colors, haze and shadows are original scenic interpretations. They do not depict surveyed geography.

## Direct browser captures

Chromium via the repository entry point. The same keyboard walk and mouse turns reached matching recorded eye positions at 11.930, 9.414 and 6.672 along the walkway, with eye height 1.590 and unchanged exposure. The test also paused and resumed the preceding cinematic segment.

| View | 0adfb9b | Selected |
|---|---|---|
| Coast | ![Earlier Coast](evidence/CanopyOldCoast.jpg) | ![Selected Coast](evidence/CanopyCCoast.jpg) |
| Inland | ![Earlier Inland](evidence/CanopyOldInland.jpg) | ![Selected Inland](evidence/CanopyCInland.jpg) |
| Lagoon | ![Earlier Lagoon](evidence/CanopyOldLagoon.jpg) | ![Selected Lagoon](evidence/CanopyCLagoon.jpg) |
| Landing | ![Earlier Landing](evidence/CanopyOldLanding.jpg) | ![Selected Landing](evidence/CanopyCLanding.jpg) |
| Ahead | ![Earlier Ahead](evidence/CanopyOldAhead.jpg) | ![Selected Ahead](evidence/CanopyCAhead.jpg) |

The [first pass](evidence/CanopyAInland.jpg) had conspicuous bright, rounded shapes. A [denser textured trial](evidence/CanopyBInland.jpg) used 286,002 triangles in the forward view. The selected single batch reuses the marsh map, drops the bottom ring and culls back faces. It brings that frame to 257,967 triangles from 212,082 originally. Scrub silhouettes remain angular, ground behind them softens, and the far shore still fades into a finite scenic background.

The 13-draw SwiftShader walk took [3.78 seconds before](evidence/CanopyOld.log) and [3.99 seconds after](evidence/CanopyC.log), about 5% lower throughput in this short sample. Both runs were choppy. No hardware GPU or physical phone measurement was made.

To reproduce, serve the repository root at localhost port 8158. From apollo run `sh build.sh` and `python estuary_test.py Repeat index.html` with Chromium and Playwright. Use separate prefixes for the two checkouts.

The portable build on localhost passed journey_test.py --offline for 22 chapters, restart and return to the Moon. immersion_test.py and accessible_test.py passed the menu, cue, keyboard, touch, magnification and reduced-motion checks. Opening directly from disk was untested.
