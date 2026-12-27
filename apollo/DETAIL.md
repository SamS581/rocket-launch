# Columbia and Tranquility Base

Chromium screenshots from the same authored views. Prior images come from 7e3d564. The passenger shot is sampled during motion, so the tower position can vary.

| View | Prior | Revised |
| --- | --- | --- |
| Seated | ![](evidence/seatedPrior.jpg) | ![](evidence/seated.jpg) |
| Museum | ![](evidence/columbiaLeftPrior.jpg) | ![](evidence/columbiaLeft.jpg) |
| Suit | ![](evidence/visorBeforeCloth.jpg) | ![](evidence/visor.jpg) |
| Soil | ![](evidence/dustBeforeCloth.jpg) | ![](evidence/dust.jpg) |
| Flag | ![](evidence/flagPrior.jpg) | ![](evidence/flag.jpg) |

The scan now resolves trim and small fittings around the windows. It still shows the museum interior with missing material near openings and black space outside in inspection mode. The passenger scene adds invented scenic lighting and motion. The suit uses a gathered torso with seams following the folds, but the pack, gloves and chest are still rigid. The ground has intersecting scuffs, with repeated tread shapes visible at close range. See [source and rights notes](ARCHIVE.md).

## Recheck

Use the committed assets or rebuild the cabin via sh cabin.sh. Run sh build.sh and python pack.py here. Serve the repository root with python -m http.server 8158. From apollo run these separately with Python Playwright and Chromium installed.

    python passenger_test.py
    python journey_test.py
    python verify.py Apollo11.html#moon
    python movement_test.py
    python audio_test.py

The 22-chapter portable replay, desktop return to the start and phone-sized Moon jump ran with the new cabin. The later suit and terrain changes were checked separately in the portable Moon route, including sideways walking, photo comparison and arm movement. Portable testing used localhost HTTP. Direct local-file loading and actual phone hardware remain unverified. The embedded build exceeds GitHub's suggested 50 MiB file size.

In the separate SwiftShader walking sample at 880 × 676, 14 renders took 4.61 seconds (3.04 per second, previously 3.59). This short measurement is sensitive to shared CPU load and does not establish hardware GPU performance. See [movement](evidence/movement.json) and [audio RMS](evidence/audio.json).
