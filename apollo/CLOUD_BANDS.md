# Earth through the windows

The original crop enlarged a narrow band at the edge of Earth until most of the weather disappeared. In Earth and Side, look for the long cloud bands below the blue horizon and dark sky through the higher opening. Both openings see one rotated photograph. The image keeps its square proportions on the rectangular scenic backdrop. The high sky fades first and cool reflected light spreads across the surrounding walls.

[Original NASA weather photograph](archive/0-12.jpg) · [NASA publication](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) · [AS11-36-5298 scan](archive/AS11-36-5298.jpg) · [Archive register and Smithsonian credits](ARCHIVE.md) · [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/)

The source is the existing NASA-credited 450-pixel publication image. The larger scan served as a visual cross-check. No new media was imported. The weather photograph comes from later in the mission. Its placement, orientation, apparent size, timing and reflected light are artistic choices. The early sky remains a gradient. The backdrop is flat and the image edges soften at oblique angles. The scan remains visibly rough at close range.

## Five browser comparisons

Each pair uses identical authored camera motion, framing and exposure. The capture harness holds browser animation timestamps at the same beats for direct 1080 × 720 Chromium screenshots. Turn to Open includes the existing short seated camera translation. Earth and Side use the settled position with a drag for the latter. There is no free walking in this segment. The [brighter trial](evidence/LimbFrameEarth.jpg) lost detail in the surrounding surfaces.

| Beat | dec2492 | Selected |
|---|---|---|
| Earth | ![Earlier Earth](evidence/LimbOldEarth.jpg) | ![Selected Earth](evidence/LimbSelectEarth.jpg) |
| Side | ![Earlier Side](evidence/LimbOldSide.jpg) | ![Selected Side](evidence/LimbSelectSide.jpg) |
| Fade | ![Earlier Fade](evidence/LimbOldFade.jpg) | ![Selected Fade](evidence/LimbSelectFade.jpg) |
| Open | ![Earlier Open](evidence/LimbOldOpen.jpg) | ![Selected Open](evidence/LimbSelectOpen.jpg) |
| Turn | ![Earlier Turn](evidence/LimbOldTurn.jpg) | ![Selected Turn](evidence/LimbSelectTurn.jpg) |

## Playback

A separate real-time test used ordinary keyboard and menu actions, verified pause and resume, reached the next archival scene and restarted. The observed passenger frame updates from seconds 11–20 on Chromium SwiftShader at 880 × 586 were [3.01/s before](evidence/LimbOld.log) and [3.34/s after](evidence/LimbSelect.log). These are short single runs with no reliable speedup inference. Both are slow. No physical phone or hardware GPU was tested.

Serve the repository root on localhost port 8158. From apollo run the following with Playwright and Chromium. For matched images run the capture script against each served checkout with different prefixes. The playback test can substitute the previous bundle from git.

```sh
sh build.sh
python limb_test.py Repeat
python limb_playback.py dec2492
python limb_playback.py
```

The portable localhost build passed journey_test.py --offline through all 22 chapters, restart and lunar return. immersion_test.py and accessible_test.py passed the cue, menu, keyboard, touch, zoom and reduced-motion checks. Direct file opening was untested.
