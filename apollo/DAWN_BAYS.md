# Before sunrise across the drive

Look past the van from the steps. The upper windows now show partially lowered blinds, with a second layer of light behind them. Walk down to the pavement and turn right. Warm pools under the canopy break up the long blue wall and continue across the asphalt.

## Historical basis

NASA Kennedy Space Center [KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) shows screening, a sloping cover and windows during the July 3 rehearsal. The departure photograph [NASA S69-39956](archive/0-4.jpg) shows localized light against deep shade. See the [catalog notes](PREPARATION.md), [archive register](ARCHIVE.md) and [NASA educational media terms](https://www.nasa.gov/nasa-brand-center/images-and-media/). No new archival material is distributed.

The far building is an interpretation. The photographs do not establish the placement of these lamps, illuminated rooms or blinds. The original hood and diffuser meshes share their spacing with the painted light on the screen and pavement. The glazing uses projected interior layers with different apparent depths. The rooms are shallow illusions, the light pools have regular outlines and the nearby people still look sculpted.

## Browser captures

[The first window study](evidence/DawnBaySteps.jpg) left little visible change at ground level. The selected version keeps the van bright and adds local light along the drive. Verge and Return face away from the new work. All three eye positions matched to three decimals with identical exposure and turns in Chromium at 1100 × 760.

| View | 2ca7dcc | Selected |
| --- | --- | --- |
| Steps | ![Earlier Steps](evidence/DawnOldSteps.jpg) | ![Selected Steps](evidence/PorchLightSteps.jpg) |
| Pavement | ![Earlier Pavement](evidence/DawnOldPavement.jpg) | ![Selected Pavement](evidence/PorchLightPavement.jpg) |
| East | ![Earlier East](evidence/DawnOldEast.jpg) | ![Selected East](evidence/PorchLightEast.jpg) |
| West | ![Earlier West](evidence/DawnOldWest.jpg) | ![Selected West](evidence/PorchLightWest.jpg) |
| Across | ![Earlier Across](evidence/DawnOldAcross.jpg) | ![Selected Across](evidence/PorchLightAcross.jpg) |
| Verge | ![Earlier Verge](evidence/DawnOldVerge.jpg) | ![Selected Verge](evidence/PorchLightVerge.jpg) |
| Return | ![Earlier Return](evidence/DawnOldReturn.jpg) | ![Selected Return](evidence/PorchLightReturn.jpg) |

From Steps to Pavement, 14 SwiftShader draws took [6.93 seconds before](evidence/DawnOld.log) and [7.05 seconds after](evidence/PorchLight.log) at 640 pixels moving width. That is 2.02 versus 1.99 draws per second in one short sample. Both runs were choppy. No physical phone, hardware GPU or direct file opening was tested.

Serve the repository root on localhost port 8158. From apollo run the following with the existing dependencies.

```sh
sh build.sh
python court_test.py Local index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The localhost portable build passed [22 chapters offline after loading, restart and return to the lunar walk](evidence/PorchLightReplay.log), plus keyboard, hidden interface, emulated touch zoom and reduced motion checks.
