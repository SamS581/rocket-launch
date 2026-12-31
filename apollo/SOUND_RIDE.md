# Dawn from the passenger seat

Look out the side windows in Across the Cape. A lower dark line of scrub passes in front of a taller, more distant stand of palms. Haze is strongest toward the bright part of the sky. The water breaks the reflected silhouettes into short bands of light.

NASA [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show the broad contrast between water and low dark land. [NASA publication](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) · [archive and reuse notes](ARCHIVE.md). These are elevated photographs in different light. The passenger view, tree heights, spacing, species, water and dawn colors are invented. No external media was added.

## Matching browser views

Serve the root on 8158. Run `sh build.sh` then `python shore_test.py FreshName index.html` in apollo. Chromium uses the same drag and fixed playback clock at 1200 × 800. Each successive capture moves the scenery past the seat. This checks visual continuity, with no measurement of hardware speed.

| Ride | 813894c | Selected |
| --- | --- | --- |
| Lagoon | ![Earlier Lagoon](evidence/DawnPriorLagoon.jpg) | ![Selected Lagoon](evidence/DawnLayerLagoon.jpg) |
| Bank | ![Earlier Bank](evidence/DawnPriorBank.jpg) | ![Selected Bank](evidence/DawnLayerBank.jpg) |
| Approach | ![Earlier Approach](evidence/DawnPriorApproach.jpg) | ![Selected Approach](evidence/DawnLayerApproach.jpg) |
| Arrival | ![Earlier Arrival](evidence/DawnPriorArrival.jpg) | ![Selected Arrival](evidence/DawnLayerArrival.jpg) |

The [earlier](evidence/DawnPrior.log) and [selected](evidence/DawnLayer.log) runs matched at 28%, 49%, 71% and 90%, with the next chapter verified. The effect is strongest over the lagoon and mostly hidden at arrival. The tree layers are still cutouts, the water pattern is static in the landscape and the roadside buildings remain blocky.

## Roadside office walls • source study

Source preparation only. Use the existing [Approach](evidence/DawnLayerApproach.jpg) and [Arrival](evidence/DawnLayerArrival.jpg) frames from b4f3a5c as baselines. The flat wall and equally dark window surrounds merge into one band through the passenger window.

Reuse [Poly Haven Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004), photographed by Charlotte Baglioni and processed by Dario Barresi, under [CC0](https://polyhaven.com/license). Both local JPEGs match the [publisher's 1K checksums](https://api.polyhaven.com/files/concrete_wall_004). See [the material ledger](RIBBON.md#surface-credit) for file names and hashes. This modern sample is a proxy. [NASA KSC-69P-558](PREPARATION.md) supports pale piers and divided windows elsewhere at Kennedy. The roadside elevations are invented.

In wetlands.js, replace the flat office fronts with inset openings, deep side returns and projecting roof edges. In road.js, map the 2 m square material in local wall coordinates so it travels with the scenery. Offset the sample per bay. Darken the underside of each projection and keep the sky-facing edges cool against the warm horizon. Batch the opaque walls together.

Compare the same full frames at 71% and 90% with shore_test.py. Look for changing overlap between jambs and glass, stable surface grain and grounded wall bases. Reject swimming textures or a brighter facade that obscures the dawn silhouettes. Check the earlier lagoon frames and offline replay before selection.

## Roadside office comparison

The selected interpretation uses separate concrete heads, jambs and aprons in front of a recessed core. The glass sits behind the wall face with shades at different heights. The two existing CC0 maps travel with the wall, with muted relief, cool ambient light and warm end faces. Contact shading is analytic. The roof overhang is retained. The buildings remain simple rectangular volumes, the window interiors are opaque and the effect occupies only part of the passenger view. No specific office or road layout is claimed.

| Ride | Earlier | Selected |
| --- | --- | --- |
| Approach 71% | ![Earlier approach](evidence/DawnLayerApproach.jpg) | ![New approach](evidence/OfficeRowApproach.jpg) |
| Arrival 90% | ![Earlier arrival](evidence/DawnLayerArrival.jpg) | ![New arrival](evidence/OfficeRowArrival.jpg) |

[Recorded positions](evidence/OfficeRow.log) match the four baseline samples. Lagoon and Bank were byte-identical to the earlier JPEGs. The test now allows 15 seconds of virtual clock headroom before the ride to avoid racing a slow browser. Ride timing, exposure and camera input are unchanged. Use the reproduction command above. These fixed-clock SwiftShader captures cannot measure hardware performance.
