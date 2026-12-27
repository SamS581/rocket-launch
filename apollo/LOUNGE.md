# Inside the astronaut preparation room

The first walkable stop after the archival walkout recreates a room inside Kennedy Space Center. Turn left at the start, then face the exit and walk about two scene units to compare the two chairs.

[NASA Kennedy Space Center photograph 69PC-365](https://images.nasa.gov/details/69pc-365) · [Color reference](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) · [Source and rights notes](PREPARATION.md)

The July 3, 1969 rehearsal photograph shows a soft head cushion with creases fanning out to dark piping, pale arms and dark gloves with contrasting cuffs. The exhibit uses the photograph for visual reference only. It introduces no new archival media or audio.

The earlier chair back and leg rest turned sideways. The back cut diagonally through the pillows. Both now recline in the vertical plane. The cushions use a continuous grid across the fabric, with gathered corners, shallow depressions and edge piping following the folds. The revised lighting includes a cooler overhead bounce, darkening near joined surfaces and soft painted contact shadows. The gloves are original static props. The photograph shows them worn, not left on a seat.

The room remains empty. The furnishings, color, light placement and spacing are interpretations of the rehearsal setting. The visible door to the van compresses the walkout. The folds are still regular in places and the shadows approximate indirect light.

| First-person view | e280d5a | Revised |
| --- | --- | --- |
| Entry | ![Original room](evidence/loungeOldStart.jpg) | ![Revised room](evidence/loungeNewStart.jpg) |
| Left at entry | ![Intersecting chair back](evidence/loungeOldChair.jpg) | ![Recliner and gloves](evidence/loungeNewChair.jpg) |
| After walking | ![Original second chair](evidence/loungeOldSecond.jpg) | ![Second recliner](evidence/loungeNewSecond.jpg) |
| Facing exit | ![Old exit view](evidence/loungeOldDoor.jpg) | ![New exit view](evidence/loungeNewDoor.jpg) |

## Reproduce

Serve the repository root on port 8158. From apollo with Python Playwright and Chromium installed, run

    git show e280d5a:Apollo11.html > ../loungePrevious.html
    python lounge_test.py loungeOld loungePrevious.html
    python lounge_test.py loungeNew Apollo11.html
    python journey_test.py

The 1100 × 760 localhost Chromium captures started at (0, 2.100, 13.930) in both builds. After W, camera Z was 11.868 before and 11.847 after. The small difference reflects keyboard release timing. Both runs use the same two mouse drags and wait for the cue to disappear.

The final portable build passed all 22 chapters, splashdown, restart and the phone-width lunar shortcut without browser errors. Tests used SwiftShader over localhost. Direct file opening and physical device performance were not verified.
