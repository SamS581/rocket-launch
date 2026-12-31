# The lagoon canopy

The inland view shows the difference best just above the road. The angular peaks have given way to low overlapping sprays, with brighter edges on the sunward side. Across the water the individual crowns break up the flat ground painting. Looking straight along the walkway, the change stays mostly at the sides.

## Evidence and interpretation

Compare the low dark land between waterways in NASA [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg). See the [NASA publication](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) and [archive register and usage terms](ARCHIVE.md). Those frames support the broad shape and contrast of the landscape only. Species, crown shapes, placement, density and morning illumination are inferred. All foliage artwork is original.

The renderer creates sixteen silhouettes from overlapping clusters of leaf marks. Each plant has three curved, intersecting textured sheets with varying orientations and a shared ground shadow. They stay fixed as the visitor walks. This reduces pointed outlines at distance but exposes some flat edges and intersections close up. The far horizon remains a low-detail painted surface.

## Five matching views

Open a capture for the full Chromium image. Both walks used the same exposure, gestures, 1080 × 760 viewport and eye height 1.590. Landing starts at depth 11.930, the three middle views are at 9.414 and Lagoon is at 6.672.

| View | c9d67b1 | New foliage |
| --- | --- | --- |
| Landing | ![Previous Landing](evidence/BanksLanding.jpg) | ![Selected Landing](evidence/SprayLanding.jpg) |
| Ahead | ![Previous Ahead](evidence/BanksAhead.jpg) | ![Selected Ahead](evidence/SprayAhead.jpg) |
| Inland | ![Previous Inland](evidence/BanksInland.jpg) | ![Selected Inland](evidence/SprayInland.jpg) |
| Coast | ![Previous Coast](evidence/BanksCoast.jpg) | ![Selected Coast](evidence/SprayCoast.jpg) |
| Lagoon | ![Previous Lagoon](evidence/BanksLagoon.jpg) | ![Selected Lagoon](evidence/SprayLagoon.jpg) |

## Runtime

The 880 × 619 SwiftShader walking sample took [3.553 seconds previously](evidence/MarshWalk.log) and [3.802 seconds now](evidence/SprayWalk.log) for 13 draws, dropping from 3.66 to 3.42 draws per second. Forward triangle count fell from 259,227 to 255,138. Overlapping transparent edges can cost extra pixel work. One short run cannot isolate that cost or predict hardware GPU speed. Software walking remains slow. Physical phones, hardware GPUs and direct file opening were untested.

Reproduce with the [existing commands](INLETS.md#verification) and a fresh capture prefix. Rebuilding the unchanged Blender ground maps is optional.

The portable localhost build passed [all 22 chapters offline after loading, restart and return to the lunar walk](evidence/SprayReplay.log), plus hidden interface, keyboard, emulated touch zoom and reduced motion checks.
