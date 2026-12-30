# Looking along the drive

Turn toward the waiting group from the pavement, then cross to the van and look the other way. The formerly flat window bays now have a shaded walk, recessed glazing, a bench, partitions, blinds and warm ceiling strips behind the glass. The opposite view shows the low wing beyond the shrubs. The [first version](evidence/GalleryTryOpposite.jpg) blocked too much of the sky. Moving the wing aside retained a glimpse of dawn and made the drive less enclosed. The forward view from the steps changes very little.

NASA [S69-39956](archive/0-4.jpg) shows the early light and dark elevation. NASA Kennedy Space Center [KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) shows the horizontal windows and projecting canopy during rehearsal. See [source notes](PREPARATION.md) and [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). These are visual references only. All added geometry and shading are original.

The photographs do not document this lobby, furnishings, distant buildings or exact dimensions. These are interpretive extensions at pedestrian scale. The glass uses a simplified reflection, shadows are painted into the geometry, and repeated windows, the flat treeline and stiff people remain visible. The additions are scenery outside the walking path.

## Ten raw comparisons

Chromium at 1100 × 760 with unchanged exposure. Identical turns and three walking stops recorded in the [old](evidence/GalleryOld.log) and [selected](evidence/GallerySet.log) logs. View names are camera labels.

| View | 286eea2 | Selected |
|---|---|---|
| Opposite | ![Earlier Opposite](evidence/GalleryOldOpposite.jpg) | ![Selected Opposite](evidence/GallerySetOpposite.jpg) |
| West | ![Earlier West](evidence/GalleryOldWest.jpg) | ![Selected West](evidence/GallerySetWest.jpg) |
| Lobby | ![Earlier Lobby](evidence/GalleryOldLobby.jpg) | ![Selected Lobby](evidence/GallerySetLobby.jpg) |
| East | ![Earlier East](evidence/GalleryOldEast.jpg) | ![Selected East](evidence/GallerySetEast.jpg) |
| Gallery | ![Earlier Gallery](evidence/GalleryOldGallery.jpg) | ![Selected Gallery](evidence/GallerySetGallery.jpg) |
| Across | ![Earlier Across](evidence/GalleryOldAcross.jpg) | ![Selected Across](evidence/GallerySetAcross.jpg) |
| Steps | ![Earlier Steps](evidence/GalleryOldSteps.jpg) | ![Selected Steps](evidence/GallerySetSteps.jpg) |
| Pavement | ![Earlier Pavement](evidence/GalleryOldPavement.jpg) | ![Selected Pavement](evidence/GallerySetPavement.jpg) |
| Verge | ![Earlier Verge](evidence/GalleryOldVerge.jpg) | ![Selected Verge](evidence/GallerySetVerge.jpg) |
| Return | ![Earlier Return](evidence/GalleryOldReturn.jpg) | ![Selected Return](evidence/GallerySetReturn.jpg) |

## Reproduction

Serve the repository root on localhost port 8158. In apollo run `sh build.sh` followed by `python gallery_test.py Repeat index.html`. The steps-to-pavement walk recorded 14 draws in 7.52 seconds before and 8.65 seconds after. SwiftShader slowed from 1.86 to 1.62 draws/s in these short samples. Both runs were choppy. A single pair cannot isolate the cost. Hardware GPU, physical mobile devices and direct file opening remain untested.

The portable HTML served on localhost passed [all 22 chapters offline after loading, restart and return to the Moon](evidence/GalleryReplay.log). The immersion and accessibility scripts passed their automated checks.
