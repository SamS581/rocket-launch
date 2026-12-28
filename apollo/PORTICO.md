# Before sunrise at the transfer van

In [NASA Kennedy Space Center photograph KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) the light-colored uprights interrupt a band of recessed windows above a sloped canopy. This July 3 rehearsal view supplied the visual rhythm. The blue shade and the brighter pavement at the doorway come from the July 16 [NASA walkout photograph S69-39956](archive/0-4.jpg). See [source context](PREPARATION.md) and [media terms](ARCHIVE.md). No new archival imagery was embedded.

The view out from the steps is an interpretation. The distant trees, palmettos, rose light near the horizon, lit blinds and wall proportions are artistic choices. The photographs leave these areas partly or entirely out of frame. The scene does not reproduce a mapped location or a measured sky.

## Matched walking views

Chromium through index.html, two chapter advances, W from the doorway and a series of mouse turns after the visitor cues faded. The following are unretouched 1100 × 760 browser captures.

| View | f0cdfdf | Revised |
|---|---|---|
| Steps | ![Earlier Steps](evidence/PorticoBaseSteps.jpg) | ![Revised Steps](evidence/PorticoMatchSteps.jpg) |
| Sky | ![Earlier Sky](evidence/PorticoBaseSky.jpg) | ![Revised Sky](evidence/PorticoMatchSky.jpg) |
| West | ![Earlier West](evidence/PorticoBaseWest.jpg) | ![Revised West](evidence/PorticoMatchWest.jpg) |
| Side | ![Earlier Side](evidence/PorticoBaseSide.jpg) | ![Revised Side](evidence/PorticoMatchSide.jpg) |
| Pavement | ![Earlier Pavement](evidence/PorticoBasePavement.jpg) | ![Revised Pavement](evidence/PorticoMatchPavement.jpg) |
| Ground | ![Earlier Ground](evidence/PorticoBaseGround.jpg) | ![Revised Ground](evidence/PorticoMatchGround.jpg) |
| Corner | ![Earlier Corner](evidence/PorticoBaseCorner.jpg) | ![Revised Corner](evidence/PorticoMatchCorner.jpg) |

## Reproduction

From apollo run `blender -b -t 2 -P portico_bake.py` with Blender 4.3.2 then `sh build.sh`. Serve the repository root on localhost port 8158 and run `python frontage_test.py PorticoMatch index.html`. Use f0cdfdf with the same test script and the label PorticoBase for the earlier views.

The Blender script builds a relief study and samples 28 rays per point for ambient shade. A single JPEG holds aggregate, occlusion and streaks in separate channels. The visitor sees angle-dependent simulated glazing, raised trim, seams, a painted sky cylinder and foreground leaf geometry. The glass does not reflect individual people. The distant canopy has no internal parallax, and the foliage loses detail at close range.

## Walking and replay

[Earlier walk](evidence/PorticoBase.json) and [matched repeat](evidence/PorticoMatch.json) both went from (0, 2.100, 7.332) to (0, 1.590, 4.589). The repeat releases W when the browser reports the target position to avoid an extra input round trip. Both sampled 14 draws at 640 pixels moving width. SwiftShader measured 3.15 and 3.21 draws/s respectively. The [first revised pass](evidence/PorticoNew.json) with ordinary key release stopped 0.227 scene units earlier at 2.82 draws/s. These short runs do not demonstrate a reliable speed change. Walking remains slow on software rendering.

The generated portable edition served from memory on localhost passed the offline journey after initial loading, all 22 chapters, restart, phone-width Moon return, cue fade and accessibility tests. Physical phones, direct file opening and hardware graphics were not verified.
