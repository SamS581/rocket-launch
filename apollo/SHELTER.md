# The sheltered walkout

Turn to the side near the foot of the steps. The opening between the white pier and the distant façade now has an angled bank of louvers and a folded metal canopy. The slats overlap as the viewer passes. Turn back from the pavement to see warmer lamp spill, streaking on the pale plaster and the soft shadows beneath the rails.

## Evidence and interpretation

The [NASA KSC rehearsal photograph KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) shows a short run of horizontal louvers to the left, a tall pale pier, a sloping cover and screening behind the group. [NASA S69-39956](archive/0-4.jpg) shows deeper shade and local lighting on departure morning. [Catalog notes](PREPARATION.md) · [Archive credits](ARCHIVE.md) · [NASA educational media terms](https://www.nasa.gov/nasa-brand-center/images-and-media/).

I combined those architectural cues into two matching scenic walls. Their symmetry, proportions, finishes, spacing and position relative to the stair are inferred. No new media was imported. The louvers and hoods are static geometry with shadow gradients baked into vertex colors in one combined mesh. The wall shader uses the existing surface texture and estimates rail shadows. The return walls remain unusually uniform and the handrail shadows are fixed. The forward view changes little.

## Browser comparison

Direct Chromium JPEG captures, 1100 × 760, with unchanged exposure, keyboard movement and drags. East and West label views, without geographic registration. The [first trial](evidence/GlassTestVerge.jpg) flattened the slats into an almost solid pale panel. The selected version shades each blade toward the recess and reduces the lip thickness.

| View | c80c32c | Selected |
|---|---|---|
| East | ![Earlier East](evidence/GlassBaseEast.jpg) | ![Selected East](evidence/GlassShadeEast.jpg) |
| Verge | ![Earlier Verge](evidence/GlassBaseVerge.jpg) | ![Selected Verge](evidence/GlassShadeVerge.jpg) |
| Return | ![Earlier Return](evidence/GlassBaseReturn.jpg) | ![Selected Return](evidence/GlassShadeReturn.jpg) |
| Across | ![Earlier Across](evidence/GlassBaseAcross.jpg) | ![Selected Across](evidence/GlassShadeAcross.jpg) |
| Steps | ![Earlier Steps](evidence/GlassBaseSteps.jpg) | ![Selected Steps](evidence/GlassShadeSteps.jpg) |
| Pavement | ![Earlier Pavement](evidence/GlassBasePavement.jpg) | ![Selected Pavement](evidence/GlassShadePavement.jpg) |
| West | ![Earlier West](evidence/GlassBaseWest.jpg) | ![Selected West](evidence/GlassShadeWest.jpg) |

All logged positions match to three decimals. The 14-draw SwiftShader walk from steps to pavement took [6.35 seconds before](evidence/GlassBase.log) and [7.02 seconds after](evidence/GlassShade.log) with 640-pixel moving width. This was about 10% lower throughput in one short sample. Both runs were slow. No hardware GPU or physical phone was measured.

Serve the repository root at localhost port 8158. From apollo run `sh build.sh` and `python court_test.py Repeat index.html` with Chromium and Playwright. Use a separate prefix for the previous checkout.

The portable localhost build passed journey_test.py --offline across all 22 chapters, restart and return to the lunar walk. immersion_test.py and accessible_test.py passed menu, cue dismissal, keyboard, touch, zoom and reduced-motion checks. Direct file opening was untested.
