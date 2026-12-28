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

## From the pavement to the passenger seat

In [NASA S69-39956](archive/0-4.jpg) the open door frames gathered fabric on a rail, divided dark glazing and a circular picture below the red sign. The revised entrance picks up these shapes with individual curtain rings, a window divider and an original painted Earth and lunar landscape in the circular field. The landscape deliberately differs from the historic insignia. See the [NASA archive credit and terms](ARCHIVE.md). No new third-party media or audio were added.

Inside, shaped curtain edges, darker upholstery channels, a stepped ceiling lining, recessed trim and ribs under the lights continue into the ride. Cool window light falls across warm seating. On the parked van, reflected sightlines intersect simplified opposite wall and ceiling planes to suggest upholstery, curtains and overhead lights. These reflections move with the visitor but omit luggage and people. The bench layout, light colors and cabin details remain artistic estimates. The empty cabin, opaque parked windows and cut to the seated view are visible limitations.

### Walking comparison

Source Chromium screenshots after the cue fades. The camera starts at the steps, approaches using W and turns by mouse in the aisle. The step views differ by 0.021 scene units. The pavement, entry, aisle and side views match to three decimal places. The moving background in the seated ride is time dependent.

View | eb8ecb6 | Revised
---|---|---
Steps | ![Earlier Steps](evidence/cabinOldSteps.jpg) | ![Revised Steps](evidence/cabinNewSteps.jpg)
Pavement | ![Earlier Pavement](evidence/cabinOldPavement.jpg) | ![Revised Pavement](evidence/cabinNewPavement.jpg)
Entry | ![Earlier Entry](evidence/cabinOldEntry.jpg) | ![Revised Entry](evidence/cabinNewEntry.jpg)
Aisle | ![Earlier Aisle](evidence/cabinOldAisle.jpg) | ![Revised Aisle](evidence/cabinNewAisle.jpg)
Bench | ![Earlier Bench](evidence/cabinOldBench.jpg) | ![Revised Bench](evidence/cabinNewBench.jpg)
Ride | ![Earlier Ride](evidence/cabinOldRide.jpg) | ![Revised Ride](evidence/cabinNewRide.jpg)

### Measurement

Serve the root on port 8158 and run `python coach_test.py trial index.html` in apollo. The timed segment begins outside the doors and ends inside the aisle. The script records a sample inside the van while moving and waits for full width on release. The revised software renderer keeps the lower width cap through the doorway, reducing moving detail. Stopped captures are at the normal resolution. Separating left and right van geometry also allows off-camera batches to be skipped. The tests measure the combined changes.

Chromium software walk | eb8ecb6 | Revised
---|---|---
First | [10.98 s, 1.64 draws/s](evidence/cabinOld.json) | [8.80 s, 2.16 draws/s](evidence/cabinNew.json)
Repeat | [9.66 s, 1.86 draws/s](evidence/passageOld.json) | [6.99 s, 2.72 draws/s](evidence/passageNew.json)

The repeat on port 8328 sampled the same z of −0.426 at 880 × 608 before and 640 × 442 after, returning to 880 × 608 on release. These are short application draw counts including the restored frame. The step cap makes elapsed walking time sensitive to draw rate and the software view remains choppy.

In a disposable copy, pack.py generated a portable edition. On localhost port 8327 journey_test.py --offline passed all 22 chapters after initial loading, including restart and a phone-width Moon revisit. immersion_test.py and accessible_test.py passed. Direct file access, physical mobile and hardware GPU performance remain untested.
