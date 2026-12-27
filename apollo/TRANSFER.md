# Walkout to the transfer van

[July 16, 1969, NASA S69-39956](archive/0-4.jpg) shows the exterior steps, handrails and open rear door. The dark inset, gathered fabric on the window, bright edging and small red sign informed the door treatment. The photograph also shows white equipment carried by the crew. See [NASA's history](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) and the [archive credit and use record](ARCHIVE.md). No additional media were imported. NASA insignia on the photographed door were omitted from the modeled scenery.

The equipment bags, buckles, trolley, empty helmet and chair hardware are original artistic props. The photograph does not document the room layout, seat trim, interior lighting or where any gear was placed. The walk compresses separate spaces into one continuous aisle. The ride retains the same furnishings, with a cut to a seated viewpoint. The dark glazing uses a view-dependent approximation of reflected lights. Soft floor contact shading is painted procedurally. These effects do not reproduce measured illumination.

| View | 70e8ff5 | Revised |
| --- | --- | --- |
| Preparation bay | ![Earlier prep](evidence/originalPrep.jpg) | ![Revised prep](evidence/detailPrep.jpg) |
| Open rear doors | ![Earlier doors](evidence/originalDoors.jpg) | ![Revised doors](evidence/detailDoors.jpg) |
| Aisle | ![Earlier aisle](evidence/originalAisle.jpg) | ![Revised aisle](evidence/detailAisle.jpg) |
| Turn toward bench | ![Earlier bench](evidence/originalBench.jpg) | ![Revised bench](evidence/detailBench.jpg) |

## Recheck

Serve the repository root on port 8158. From apollo with Python Playwright and Chromium installed, run these commands separately. Keep the temporary HTML outside version control.

    git show 70e8ff5:Apollo11.html > ../beforeTransfer.html
    python transfer_test.py original beforeTransfer.html
    python transfer_test.py detail
    python ride_test.py

The test starts each portable file at the beginning, advances through breakfast and the walkout, holds W to two position thresholds, drags to look across the bench and advances to the moving passenger view. The camera can travel a little beyond each threshold before key release. Screenshots use a 1100 × 760 browser viewport in software Chromium. The old and new images use the same headings and field of view.

| Camera position in scene units (x, y, z) | Earlier | Revised |
| --- | --- | --- |
| Prep | 0, 2.100, 13.930 | 0, 2.100, 13.930 |
| Doors | 0, 1.627, 5.278 | 0, 1.630, 5.291 |
| Aisle and bench | 0, 2.200, −0.866 | 0, 2.200, −0.837 |

The second test checked [looking through the window](evidence/window.jpg), [turning back](evidence/aisle.jpg), reaching Pad 39A, replaying the ride and skipping ahead to the White Room. The checks used localhost HTTP. Direct file opening, mobile devices and physical GPU hardware were not tested. Some shadow edges remain coarse and the scene lacks the people visible in the historical photograph.
