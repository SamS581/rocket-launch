# Boarding the transfer van

[![NASA walkout photograph](archive/0-4.jpg)](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/)

NASA **S69-39956**, July 16, 1969. [Individual credit and source](ARCHIVE.md) · [Earlier reconstruction notes](TRANSFER.md)

The near door shows a light gathered curtain, dark brown inset, bright edging and a small red sign. The image also records the step edge and handrails. It does not resolve the seating arrangement or interior lighting. The exhibit uses the existing NASA image for reference and original scenery throughout. No insignia, new recordings or external assets were added.

The folded door fabric now continues as window curtains in the walking and seated scenes. Shallow channels and dimples shape the cushions around the buttons. The benches have a stronger sheen than the curtains. Framed diffusers, a second pool of warm light, ribbed step surfaces and mottled pavement replace flat surfaces in the earlier reconstruction.

The facing benches, curtain layout, light levels, wood finish and placement of carry cases are artistic estimates. The van remains empty. The change to a seated view and the compressed road sequence remain cinematic cuts.

## Portable walking comparison

| View | bcfa66b | Revised |
| --- | --- | --- |
| Building steps | ![Old approach](evidence/coachOldSteps.jpg) | ![New approach](evidence/coachNewSteps.jpg) |
| Pavement | ![Old pavement](evidence/coachOldPavement.jpg) | ![New pavement](evidence/coachNewPavement.jpg) |
| Boarding | ![Old door](evidence/coachOldEntry.jpg) | ![New door](evidence/coachNewEntry.jpg) |
| Aisle | ![Old aisle](evidence/coachOldAisle.jpg) | ![New aisle](evidence/coachNewAisle.jpg) |
| Looking right | ![Old bench](evidence/coachOldBench.jpg) | ![New bench](evidence/coachNewBench.jpg) |
| Seated ride | ![Old ride](evidence/coachOldRide.jpg) | ![New ride](evidence/coachNewRide.jpg) |

Serve the repository root on port 8158. From apollo, using Python Playwright and Chromium, run

    git show bcfa66b:Apollo11.html > ../coachPrevious.html
    python coach_test.py coachOld coachPrevious.html
    python coach_test.py coachNew
    python journey_test.py

The comparison uses W through the same four walking thresholds and a mouse drag at 1100 × 760. It waits for the text cue to fade, then captures each view. The ride image is sampled during motion. Its passing scenery varies with timing.

The paired walking cameras matched to three decimal places. Their Z positions were 7.353 at the steps, 4.837 on the pavement, 2.775 at the entry and −0.875 for the aisle and bench. These are local scene coordinates. The moving passenger camera uses a separate authored viewpoint.

The hard shadow across the bench, repeated pleats and bright ceiling hotspots still look synthetic. The curtain hems touch the window trim in places. The moving backdrop is a simplified landscape.

The portable build completed all 22 chapters, restart and the phone-width lunar shortcut without browser errors. Tests used Chromium SwiftShader on localhost. Physical mobile devices and direct file opening were not tested.
