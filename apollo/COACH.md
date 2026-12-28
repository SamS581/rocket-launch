# Boarding the transfer van

[![NASA walkout photograph](archive/0-4.jpg)](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/)

NASA **S69-39956**, July 16, 1969. [Individual credit and source](ARCHIVE.md) · [Earlier reconstruction notes](TRANSFER.md)

The near door shows a light gathered curtain, dark brown inset, bright edging and a small red sign. The image also records the step edge and handrails. It does not resolve the seating arrangement or interior lighting. The exhibit uses the existing NASA image for reference and original scenery throughout. No insignia, new recordings or external assets were added.

The folded door fabric now continues as window curtains in the walking and seated scenes. Shallow channels and dimples shape the cushions around the buttons. The benches have a stronger sheen than the curtains. Framed diffusers, a second pool of warm light, ribbed step surfaces and mottled pavement replace flat surfaces in the earlier reconstruction.

The facing benches, curtain layout, light levels, wood finish and placement of carry cases are artistic estimates. The van was empty in this early study. The change to a seated view and the compressed road sequence remain cinematic cuts.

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

Inside, shaped curtain edges, darker upholstery channels, a stepped ceiling lining, recessed trim and ribs under the lights continue into the ride. Cool window light falls across warm seating. On the parked van, reflected sightlines intersect simplified opposite wall and ceiling planes to suggest upholstery, curtains and overhead lights. These reflections move with the visitor but omit luggage and people. The bench layout, light colors and cabin details remain artistic estimates. The then-empty cabin, opaque parked windows and cut to the seated view are visible limitations.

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

## Sharing the ride

The passenger study uses [NASA S69-39956](archive/0-4.jpg) for the light clothing, dark head coverings, clear bubbles and ochre shoe covers seen on the walk to the van. [KSC-69PC-365](https://images.nasa.gov/details/69pc-365) informs the way fabric gathers over a bent knee. See the [archive register](ARCHIVE.md) and [rehearsal credits and usage](PREPARATION.md). These photographs do not establish a seating chart. No additional photographs, recordings or external models are included.

Two anonymous exhibit figures share the facing benches. The hand positions, eyes, posture and staggered glances are original staging. They do not portray named crew members. One case moved toward the entrance to leave space on the bench. The head movements use the existing ride clock and stop under the reduced-motion preference. The figures keep the same seats when the view cuts from standing to sitting.

The suits adapt the [preparation display](SEATED_SUIT.md) to the lower ceiling and shorter bench. Each body and each head uses a merged mesh with baked fabric tones. Glass highlights are an approximation. The figures remain mannequin-like close up, with fixed eyes and hands. Cloth can intersect the cushion, and the simple reflections in the parked windows omit the passengers. The aisle has no body collision model.

### Walking and looking across

Chromium screenshots from the root web entry. The test walks with W and turns by mouse. The stops through the aisle match to three decimals, including the eye height change from 1.590 to 2.200 scene units. The later look across the aisle also matches at z −2.051. The road background is time dependent.

View | 588446c | Occupied van
---|---|---
Steps | ![Earlier Steps](evidence/companyOldSteps.jpg) | ![Revised Steps](evidence/companyNewSteps.jpg)
Pavement | ![Earlier Pavement](evidence/companyOldPavement.jpg) | ![Revised Pavement](evidence/companyNewPavement.jpg)
Entry | ![Earlier Entry](evidence/companyOldEntry.jpg) | ![Revised Entry](evidence/companyNewEntry.jpg)
Aisle | ![Earlier Aisle](evidence/companyOldAisle.jpg) | ![Revised Aisle](evidence/companyNewAisle.jpg)
Bench | ![Earlier Bench](evidence/companyOldBench.jpg) | ![Revised Bench](evidence/companyNewBench.jpg)
Across | ![Earlier Across](evidence/companyOldAcross.jpg) | ![Revised Across](evidence/companyNewAcross.jpg)
Ride | ![Earlier Ride](evidence/companyOldRide.jpg) | ![Revised Ride](evidence/companyNewRide.jpg)
Mid-ride | ![Earlier ride](evidence/companyOldGlance.jpg) | ![Revised ride](evidence/companyNewGlance.jpg)

Run `python coach_test.py companyNew index.html` from apollo with the repository root on port 8158. The saved pair used port 8338 with sequential runs of both bundles and the same test script. An earlier overlapping run was excluded.

For the same 3.877 scene units from door to aisle, the [empty van](evidence/companyOld.json) took 7.44 seconds and the [occupied van](evidence/companyNew.json) took 8.86 seconds. Both recorded 19 draws including the restored frame, with 640 × 442 moving and 880 × 608 stopped. That is 2.55 versus 2.14 draws/s in a short Chromium software run. Motion is choppy and this sample cannot predict hardware performance.

A temporary portable build from pack.py on localhost port 8337 passed journey_test.py --offline through splashdown, restart and the phone-width lunar revisit after initial loading. immersion_test.py and accessible_test.py passed too. Direct file access and physical mobile hardware were not tested.

## Through the clear helmets

The [NASA walkout photograph S69-39956](archive/0-4.jpg) shows the crew's faces through clear helmet bubbles. The dark cap at the temples is especially visible in the [KSC-69PC-365 rehearsal photograph](https://images.nasa.gov/details/69pc-365). See the [archive register](ARCHIVE.md) and [rehearsal source notes](PREPARATION.md). These are visual references for clothing and light. Both faces are original anonymous sculptures. No portraits, audio or new external media were used.

Earlier eyes and lips were small separate pieces above an oval. The new continuous mesh shapes the jaw, socket, cheek, nose and upper lip. Skin colors follow those contours into shadow under the brow and cap. Softer reflections keep more of the face visible during the head turns. The figures still look stylized. The eyes and hands remain fixed, and the visor uses approximate highlights.

The parked scene now batches the courtyard separately. Opaque seats and figures draw before covered wall layers, and the renderer omits the courtyard when all four camera corner rays point forward into the closed cabin. Turning toward the open doors restores the exterior. The mesh detail, moving and stopped resolution caps and shadow settings are unchanged outside the face revision.

### Matched browser views

Run `python coach_test.py trial index.html` from apollo with the repository root served on port 8158. The camera walks through the doors, turns to the bench, steps farther inside and looks across the aisle. It then turns back toward the entrance before the ride. The cue has faded in these captures. The road view depends on playback time.

View | b253ef2 | Revised
---|---|---
Across | ![Earlier Across](evidence/portraitOldAcross.jpg) | ![Revised Across](evidence/portraitNewAcross.jpg)
Aisle | ![Earlier Aisle](evidence/portraitOldAisle.jpg) | ![Revised Aisle](evidence/portraitNewAisle.jpg)
Entry | ![Earlier Entry](evidence/portraitOldEntry.jpg) | ![Revised Entry](evidence/portraitNewEntry.jpg)
Bench | ![Earlier Bench](evidence/portraitOldBench.jpg) | ![Revised Bench](evidence/portraitNewBench.jpg)
Behind | ![Earlier Behind](evidence/portraitOldBehind.jpg) | ![Revised Behind](evidence/portraitNewBehind.jpg)
Ride | ![Earlier Ride](evidence/portraitOldRide.jpg) | ![Revised Ride](evidence/portraitNewRide.jpg)
Glance | ![Earlier Glance](evidence/portraitOldGlance.jpg) | ![Revised Glance](evidence/portraitNewGlance.jpg)
Steps | ![Earlier Steps](evidence/portraitOldSteps.jpg) | ![Revised Steps](evidence/portraitNewSteps.jpg)
Pavement | ![Earlier Pavement](evidence/portraitOldPavement.jpg) | ![Revised Pavement](evidence/portraitNewPavement.jpg)

The first pair supplies the walking views at matching stops. The reverse view comes from a second pair at the same z of −2.051. In that repeat the first aisle stops differed by 0.227 scene units, so compare the identical moving sample instead of the final stop.

### Software measurements

Chromium, 1100 × 760 viewport, 640 × 442 moving buffer and 880 × 608 after release in both builds. Application draw counts include the restored frame for a complete walk.

Segment | b253ef2 | Revised
---|---|---
Door to aisle, z 2.754 to −1.123 | [19 draws in 9.51 s](evidence/portraitOld.json) | [19 draws in 7.40 s](evidence/portraitNew.json)
Repeat to moving sample, z 2.754 to −0.442 | [15 draws in 6.03 s](evidence/profileOld.json) | [15 draws in 5.15 s](evidence/profileNew.json)

Separating and ordering geometry alone took 9.36 s in a preliminary trial. The retained build also skips the hidden courtyard. These are short runs subject to CPU load and input timing. The second pair on port 8348 records submitted triangle counts after the buffer dimensions. The revised moving sample still submits slightly more triangles (277,182 versus 275,078) with the denser faces. The timing does not isolate the cause of the improvement. Walking remains choppy.

A temporary build generated with pack.py on localhost port 8348 passed journey_test.py --offline after initial loading, including all chapters, restart and a phone-width Moon revisit. immersion_test.py and accessible_test.py passed too. Direct file access, physical mobile devices and hardware GPU performance remain untested.
