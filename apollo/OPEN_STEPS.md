# From the aisle to the apron

Look through the opening from the chairs, then look back from the pavement. The long walls used to conceal the waiting group and enclose the lower handrails. Shorter returns now let the front railings stand clear. The lights and rear brackets stay on the masonry. At the top, two static leaves frame the room with recessed wired glass, low satin plates, narrow rails and soft floor shadows.

NASA [S69-39956](archive/0-4.jpg) shows the recessed entrance and exposed railings. [KSC-69P-558](https://images.nasa.gov/details/KSC-69P-558) gives another view of the open edge. [KSC-69PC-365](https://images.nasa.gov/details/69pc-365) informs the room palette. See [NASA credits and dates](PREPARATION.md) and [media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). No new third-party assets. The direct room connection compresses the walk. The door style, hardware finishes, recess depth, lamp positions and lighting are inferred. The smooth plaster, simplified glazing and sculpted figures still look synthetic.

## Chromium at 1100 × 760

Same exposure and camera inputs. The [first door trial](evidence/PortalNewStart.jpg) hid the door faces almost edge-on and retained the enclosed steps. The selected angles open the sightline. Ten matching recorded eye positions and headings are shown below. The last stop in the interior script drifted by about 0.21 scene units and is omitted.

| View | f1d5d74 | Selected |
|---|---|---|
| Door | ![Earlier Door](evidence/PortalOldDoor.jpg) | ![Selected Door](evidence/PortalNowDoor.jpg) |
| Rail | ![Earlier Rail](evidence/OuterOldRail.jpg) | ![Selected Rail](evidence/OuterNowRail.jpg) |
| Entry | ![Earlier Entry](evidence/OuterOldEntry.jpg) | ![Selected Entry](evidence/OuterNowEntry.jpg) |
| Start | ![Earlier Start](evidence/PortalOldStart.jpg) | ![Selected Start](evidence/PortalNowStart.jpg) |
| Approach | ![Earlier Approach](evidence/PortalOldApproach.jpg) | ![Selected Approach](evidence/PortalNowApproach.jpg) |
| Between | ![Earlier Between](evidence/PortalOldBetween.jpg) | ![Selected Between](evidence/PortalNowBetween.jpg) |
| Glass | ![Earlier Glass](evidence/PortalOldGlass.jpg) | ![Selected Glass](evidence/PortalNowGlass.jpg) |
| Steps | ![Earlier Steps](evidence/OuterOldSteps.jpg) | ![Selected Steps](evidence/OuterNowSteps.jpg) |
| Pavement | ![Earlier Pavement](evidence/OuterOldPavement.jpg) | ![Selected Pavement](evidence/OuterNowPavement.jpg) |
| Treads | ![Earlier Treads](evidence/OuterOldTreads.jpg) | ![Selected Treads](evidence/OuterNowTreads.jpg) |

## Testing

Serve the repository root at localhost port 8158. In apollo run `sh build.sh`, then `python portal_test.py Repeat index.html` and `python threshold_test.py Outside index.html`. The earlier exterior pass served the committed f1d5d74 app.js via a Playwright route. An overlapping run hit a timeout, so exterior passes ran separately with a longer wait allowance.

SwiftShader measured 11 draws from the [old aisle](evidence/PortalOld.log) to the first stop at 1.20 draws/s versus [0.81 after](evidence/PortalNow.log). The 14-draw exterior walk measured [1.72 before](evidence/OuterOld.log) and [1.43 after](evidence/OuterNow.log). Both samples slowed. Host load varied and the earlier aisle test shared resources, so these single passes cannot isolate the cost. Movement is choppy on software rendering. Hardware acceleration, physical phones and file URLs remain untested.

The packed HTML served on localhost passed [offline chapter playback, restart and return to the lunar scene](evidence/PortalReplay.log). The immersion and accessibility scripts passed. These are selected automated checks.
