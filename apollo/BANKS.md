# Across the marsh clearings

From the elevated walkway look down to the viewer's left for the transition between paved ground, cut grass and dark brush. Look right across the lagoon and walk forward to see the breaks in the far canopy.

NASA [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show the contrast between broad dark lowlands, water and pale cleared ground in much stronger light. See the [NASA article](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) and [image credits and usage terms](ARCHIVE.md). Neither photograph resolves individual plants. The grass widths, pavement, clumps, shadows and warm early light are artistic choices in a compressed landscape. No new archival pixels or third-party artwork were imported.

Blender builds a relief field of overlapping uneven crowns with gaps between thickets. It traces low-angle shade over this field and saves the result in the existing ground and water textures. The scene layers graded shoulders and worn pavement on that painting. The dense canopy is baked, so only scattered foreground bushes show individual parallax. Those bushes still have angular outlines.

## Walking comparisons

Chromium captures at 1080 × 760, unchanged exposure and camera gestures. The earlier frames are from the previous checkpoint. Open each frame for full size.

| View | 3136b79 | Selected |
| --- | --- | --- |
| Inland | ![Earlier Inland](evidence/TidalTryInland.jpg) | ![Selected Inland](evidence/BanksInland.jpg) |
| Coast | ![Earlier Coast](evidence/TidalTryCoast.jpg) | ![Selected Coast](evidence/BanksCoast.jpg) |
| Lagoon | ![Earlier Lagoon](evidence/TidalTryLagoon.jpg) | ![Selected Lagoon](evidence/BanksLagoon.jpg) |
| Landing | ![Earlier Landing](evidence/TidalTryLanding.jpg) | ![Selected Landing](evidence/BanksLanding.jpg) |
| Ahead | ![Earlier Ahead](evidence/TidalTryAhead.jpg) | ![Selected Ahead](evidence/BanksAhead.jpg) |

The strongest change is in the side views. Distinct sunlit clearings and groups of brush replace the evenly mottled ground. The forward view still mostly frames the walkway. An earlier trial left bright yellow verges crossing a paved junction. The selected version darkens those margins and draws the pavement over them. The shoulders remain quite regular.

## Reproduction and timing

Use the [lagoon rebuild and test commands](INLETS.md#verification) with a fresh capture name. Both runs recorded eye height 1.590 and depths 11.930, 9.414 and 6.672. In Chromium SwiftShader, 13 draws at 880 × 619 took [4.046 seconds before](evidence/TidalTry.log) and [3.553 seconds after](evidence/MarshWalk.log), or 3.21 and 3.66 draws per second. The forward view fell from 261,390 to 259,227 triangles. A single short sample cannot establish a reliable speedup. Movement is still slow on software rendering. No physical phone, hardware GPU or file URL was tested.

The localhost portable build passed [22 chapters offline after loading, restart and return to the lunar walk](evidence/MarshReplay.log). Hidden interface, keyboard, emulated touch zoom and reduced motion checks passed.
