# Across the Cape from the passenger seat

[NASA’s July 16 history](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) · [Walkout photograph S69-39956](archive/0-4.jpg) · [Tower photographs S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) · [Individual source credits and usage terms](ARCHIVE.md)

The existing NASA photographs show the transfer vehicle, dark coastal ground, low horizon, water and pale paved areas. The tower photographs were taken later in the morning. They do not establish the exact view from the van, the roadside buildings, vegetation, weather or illumination. All new scenery is original. The ride condenses geography and time into a short moving exhibit.

The prior windows looked out over a straight strip of water followed by six identical blocks. The new scene places individual blades of grass along the verge and clumps of reeds at different distances into the lagoon. A rippled reflection samples the far tree line. The more distant shore moves slowly against the passing foreground. Near arrival, a paved apron separates the water from a line of low buildings with recessed entrances, window divisions and projecting roof edges.

## Browser comparison

| Ride progress | 52864eb | Revised |
| --- | --- | --- |
| 28% | ![Previous lagoon](evidence/shoreOldLagoon.jpg) | ![Lagoon](evidence/shoreNewLagoon.jpg) |
| 49% | ![Previous bank](evidence/shoreOldBank.jpg) | ![Reed beds](evidence/shoreNewBank.jpg) |
| 71% | ![Previous approach](evidence/shoreOldApproach.jpg) | ![Approach](evidence/shoreNewApproach.jpg) |
| 90% | ![Previous arrival](evidence/shoreOldArrival.jpg) | ![Arrival](evidence/shoreNewArrival.jpg) |

These 1200 × 800 images use the ordinary portable start page. The test advances to the ride, turns the passenger view with the same mouse drag and samples the moving scenery with Playwright’s browser clock. This makes the four positions repeatable on a software renderer. These are translated passenger views, not walking views or a frame-rate measurement.

Serve the repository root on port 8158. From apollo with Python Playwright and Chromium installed, run

    git show 52864eb:Apollo11.html > ../shorePrevious.html
    python shore_test.py shoreOld shorePrevious.html
    python shore_test.py shoreNew Apollo11.html
    python ride_test.py
    python immersion_test.py
    python journey_test.py

Both clocked runs reported exactly 0.280, 0.490, 0.710 and 0.900. The separate real-time tests passed free look, replay, skipping, fading cues, hidden controls, the 22 chapters, restart and phone-width lunar shortcut. The tree line remains a repeated flat silhouette. Reflections approximate the far bank and omit nearby reed detail. Chromium used SwiftShader over localhost. Hardware performance and direct file opening were not verified.
