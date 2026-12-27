# From the access walkway to Columbia

[NASA photograph 69HC704](archive/1-21.jpg) shows an Apollo 11 rehearsal. The looped lines with red ties, pale round-faced cabinet, paired ribbed ducts, fluorescent lighting and red folding stand informed this scene. The [NASA original](https://www.nasa.gov/wp-content/uploads/2023/03/450111main_69HC704_full.jpg) matched the repository copy byte for byte. See [archive and rights notes](ARCHIVE.md) for NASA's educational media terms and the Smithsonian public-domain Columbia scan. No additional media were imported.

The arrangement, dimensions, fabric surround, steps, trim, shadows and color balance are artistic estimates. The staff and crew in the source photo are absent from the reconstructed room. The fittings are scenery. The visitor looks through a circular projection into a separately scaled museum scan. Its black openings and the change in texture sharpness at the cut remain visible. The aperture does not establish the shape of the historical hatch.

## First-person comparison

| View | c283dca | Revised |
| --- | --- | --- |
| Walkway entrance | ![Prior corridor](evidence/priorWhiteGallery.jpg) | ![Entrance](evidence/newWhiteGallery.jpg) |
| Inside | ![Prior room](evidence/priorWhiteRoom.jpg) | ![Work area](evidence/newWhiteRoom.jpg) |
| Threshold | ![Prior rim](evidence/priorWhiteRim.jpg) | ![Fabric and trim](evidence/newWhiteRim.jpg) |

| Looking left | Looking right |
| --- | --- |
| ![Loosely bundled lines](evidence/newWhiteCabinet.jpg) | ![Stand and ribbed fabric](evidence/newWhiteStand.jpg) |

| Last projected frame | First museum frame |
| --- | --- |
| ![Projection](evidence/approachCut.jpg) | ![Inside](evidence/insideCut.jpg) |

## Reproduce

Serve the repository root on port 8158. With Playwright and Chromium, run from apollo. Keep the temporary baseline out of version control.

    git show c283dca:Apollo11.html > ../whiteBefore.html
    python white_room_test.py priorWhite whiteBefore.html
    python white_room_test.py newWhite
    python boarding_test.py
    python lift_test.py

The first two runs use the portable page at 1100 × 760 in Chromium with SwiftShader. They advance via the existing menu, walk with W, wait for text to disappear and enter the seated sequence. The revised run adds two mouse drags and a return to the original heading. The last two runs use the repository root to check the cut and the elevator handoff independently.

Both runs printed “Inside and seated” after crossing into the scan and starting the seated scene. Recorded camera positions follow. The first two views are close comparisons because key release can lag by one render. The threshold positions match exactly.

| View | Earlier eye (x, y, z) | Revised eye (x, y, z) |
| --- | --- | --- |
| Entrance | 0, 1.590, 3.148 | 0, 1.590, 3.043 |
| Work area | 0, 1.590, 0.178 | 0, 1.590, 0.300 |
| Threshold | 0, 1.590, −1.630 | 0, 1.590, −1.630 |

Tests used localhost HTTP. This pass does not establish direct local-file playback, hardware GPU performance or full-route timing.

The served root passed the adjacent-frame capture and paused elevator tests. After the gate opened, the eye moved from (0, 1.590, 11.930) to (0.309, 1.590, 9.370) following a mouse drag and forward input.
