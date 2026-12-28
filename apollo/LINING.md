# Transfer van • from the steps to the passenger seat

[Walkout, July 16, NASA S69-39956](archive/0-4.jpg) · [NASA history](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) · [Image credits](ARCHIVE.md)

The light gathered curtain, bright borders and warm brown door panel are visible in the photograph. It does not document the inside of this van. The headlining, ties, upholstery and light distribution are original interpretations for this exhibit. The anonymous seated figures remain stylized.

| Chromium view | 1fc3a9a | Revised |
|---|---|---|
| Entry | ![Earlier Entry](evidence/LinenOldEntry.jpg) | ![Revised Entry](evidence/LinenFinalEntry.jpg) |
| Aisle | ![Earlier Aisle](evidence/LinenOldAisle.jpg) | ![Revised Aisle](evidence/LinenFinalAisle.jpg) |
| Bench | ![Earlier Bench](evidence/LinenOldBench.jpg) | ![Revised Bench](evidence/LinenFinalBench.jpg) |
| Across | ![Earlier Across](evidence/LinenOldAcross.jpg) | ![Revised Across](evidence/LinenFinalAcross.jpg) |
| Behind | ![Earlier Behind](evidence/LinenOldBehind.jpg) | ![Revised Behind](evidence/LinenFinalBehind.jpg) |
| Ride | ![Earlier Ride](evidence/LinenOldRide.jpg) | ![Revised Ride](evidence/LinenFinalRide.jpg) |
| Glance | ![Earlier Glance](evidence/LinenOldGlance.jpg) | ![Revised Glance](evidence/LinenFinalGlance.jpg) |

The same curved headlining and rolled cushions appear while boarding and riding. A vertex gradient follows the three ceiling strips. The curtains narrow around oval bindings with rolled edges. The upholstery channels now flank the button rows. A soft highlight moves across the vinyl with the viewer. Seat shading uses fixed contact gradients for the bags and passengers in place of the sharply cut shadow of the roof spotlight. Those gradients cannot respond to motion. The exterior in the traveling shots moves with playback time.

## Reproduction

From apollo run `sh build.sh`. Serve the repository root on localhost port 8158. Run `python coach_test.py check index.html`. This enters through the root redirect, advances twice, walks forward, looks across the bench and back through the doors, then enters the moving scene. Captures wait for the interaction cue to disappear.

The two screenshot runs matched eye coordinates to three decimals. From the pavement to the aisle the first measured walk fell from [2.43 draws/s](evidence/LinenOld.json) to [1.94](evidence/LinenFinal.json). A second pass through the aisle in reverse test order, serving the respective bundles through Playwright request interception, measured [2.68 before](evidence/LinenRepeatOld.json) and [2.67 after](evidence/LinenRepeatFinal.json). The first pair ended at 272,246 and 263,814 submitted triangles. The timing varies too much to establish a sustained speed change. SwiftShader at 1100 × 760 remains slow.

The portable generator output was served from memory on localhost. All 22 chapters passed after disconnection following initial load, including restart and a phone-size lunar revisit. immersion_test.py and accessible_test.py passed. Actual mobile devices, hardware GPU performance and direct file opening remain untested.
