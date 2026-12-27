# Walkout and boarding study

[Updated White Room walking and boarding comparisons](WHITE_ROOM.md)

[Updated preparation bay, transfer van and portable movement comparisons](TRANSFER.md)

| Preparation area | At the exit |
|---|---|
| ![Room](evidence/suitroom.jpg) | ![Doorway](evidence/doorway.jpg) |
| ![Steps](evidence/van.jpg) | ![Cabin](evidence/inside.jpg) |
| ![White Room](evidence/whiteRoom.jpg) | ![Threshold](evidence/threshold.jpg) |

The route compresses spaces into one walk. The suit room did not directly open onto these steps. The ride uses imagined scenery. The rehearsal photograph precedes a cinematic ascent that opens directly onto the White Room walkway.

* NASA Kennedy Space Center [69PC-365](https://images-api.nasa.gov/search?nasa_id=69pc-365) shows a pale padded reclining chair against light cabinet doors during a demonstration. Our furniture, aisle, signs and lights are invented. [KSC-69P-558](https://images-api.nasa.gov/search?nasa_id=KSC-69P-558) shows the demonstration walkout. Both were consulted only, with no copies included.
* Compare [NASA S69-39956](archive/0-4.jpg) with the steps and brown doors. Rails, stairs and the dark exterior wall follow the visible features. The crowd and crew are absent.
* Compare [NASA 69HC704](archive/1-21.jpg) with the warm lights, hose shapes, pale walls and dark rim. The reference shows a rehearsal. The length and perspective are invented. See [archive register](ARCHIVE.md).

Run the [journey test](journey_test.py) from apollo with a server on port 8158. It uses real W presses to traverse both areas. A file URI can be supplied as its argument where local browsing is permitted. Managed Chromium here blocked that scheme before loading the page.

The threshold now frames a square render of the Smithsonian scan cropped by an imagined opening. This is a static inset. The perspective does not track lateral movement. Select the later Columbia chapter for the interactive museum view. The visible circular surround is a generic theatrical frame, with no claim to match the shape of Columbia's entrance.

## Across the Cape

[NASA's account of July 16](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) places the Astrovan between the crew quarters and Pad 39A, followed by assistance in the White Room. Only the event sequence is documented here. The 19-second ride is an authored impression. The passenger seat, changing light, road, water, vegetation, buildings and route are original scenery. No historical images are used as a window backdrop. The open van cuts to a seated view with closed rear doors. The end cuts to a labeled rehearsal photograph before the elevator ride.

| Departure | Midway | Arrival |
|---|---|---|
| ![Departure](evidence/roadStart.jpg) | ![Across the water](evidence/roadMid.jpg) | ![Approach](evidence/roadEnd.jpg) |

Use drag to turn or Continue to skip. Run `python ride_test.py` to test looking, skipping and replay. The full journey test waits for the timed transition.

### Passenger view comparison

| Early ride pass | Updated view | Turning toward the front |
|---|---|---|
| ![First pass](evidence/roadBefore.jpg) | ![Morning light](evidence/window.jpg) | ![Divider](evidence/aisle.jpg) |

The first two screenshots use the same seat and initial heading early in the ride (first pass near 4%, current pass near 22% after the cue fades). Capture timing varies with browser load. The earlier polygonal treeline gave an impression of distant hills. The revised version uses layered cutouts drawn from seeded shapes, with view-dependent highlights on the water and a slight window tint. The divider, pleated shades, upholstery and trim are period-inspired inventions. The silhouette layers repeat, the lighting is artistic and the van remains empty.

## Above the Cape

[NASA Marshall image 6900623](https://images-api.nasa.gov/search?nasa_id=6900623) shows the astronauts stepping **out** of the elevator after a demonstration. The [reference photograph](https://images-assets.nasa.gov/image/6900623/6900623~small.jpg) provides visual evidence for mesh, bracing, ribbed siding and the contrast of pale and dark surfaces. It is a black-and-white exterior view. No additional NASA asset is packaged here.

| Mid-ascent | Shoreline |
|---|---|
| ![Rising](evidence/rising.jpg) | ![Overlook](evidence/overlook.jpg) |
| ![Gate](evidence/landing.jpg) | ![Walking enabled](evidence/openGate.jpg) |
| ![Walkway](evidence/bridge.jpg) | ![White Room](evidence/whiteRoom.jpg) |

The reconstruction takes 15.5 seconds. The interior, view through the gate, colors, walkway, extent of travel and timing are imagined. The road scene cuts to a rehearsal still before this sequence. The lift stops in the same 3D world used for the walk. Look around by dragging, then hold the scene or press W to cross. Space skips the ride and starts at the open gate.

Run `python lift_test.py` from apollo with the repository served on port 8158 to pause, resume, turn and walk from the top. The full journey test uses the portable HTML and records the unsteered approach.

## Boarding Columbia

Continue from any walking position in the White Room chapter. The camera approaches the opening from the current eye position. The inset image is a fixed view into the preserved Columbia scan. When the frame fills the view, a matching camera takes over inside the scan. The view widens and turns before the liftoff photographs. The transition is invented for the exhibit. The empty black openings and museum condition are visible. Neither the opening nor the path between spaces is a surveyed reconstruction.

| Last inset frame | First live scan frame |
|---|---|
| ![Before](evidence/approachCut.jpg) | ![After](evidence/insideCut.jpg) |
| ![Entering](evidence/entering.jpg) | ![Looking around](evidence/aboard.jpg) |

Run `python boarding_test.py` from apollo with the repository root served on port 8158. The test opens the root page and captures the two adjacent canvas frames above without the interface. The timing of the test is affected by readback. ImageMagick `compare -metric MAE evidence/approachCut.jpg evidence/insideCut.jpg null:` reported 0.0164 normalized mean absolute difference across the saved JPEGs. This measures visual continuity only. Sampling and near-black color differences remain. See the [Smithsonian asset register](ARCHIVE.md) for provenance.
