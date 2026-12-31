# Walkout • shelter and courtyard at dawn

The [July 16 NASA color frame S69-39956](archive/0-4.jpg) shows deep blue shade across the drive, pale uprights and light catching the pavement. The [July 3 Kennedy rehearsal photograph KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) shows horizontal louvers, broad opaque panels and the sloping hood. See [archive credits](ARCHIVE.md), [rehearsal notes](PREPARATION.md) and [Poly Haven CC0 concrete credits and checksums](RIBBON.md).

The building now picks up cool light between the piers, with warmer light close to openings. Subdivided louvers carry a gradient from sky to doorway, short shadows at the uprights and narrow folded edges. Both sides remain one merged mesh. No new external media. The blue cast interprets a photograph, not a known paint specification. Bay positions, mirrored shelters and light distribution are inferred. The fins are still regular and their thin highlights can alias. The figures remain stylized.

| Chromium | 678b127 | Revised |
|---|---|---|
| Steps | ![Before Steps](evidence/CourtPriorSteps.jpg) | ![After Steps](evidence/CourtBlueSteps.jpg) |
| East | ![Before East](evidence/CourtPriorEast.jpg) | ![After East](evidence/CourtBlueEast.jpg) |
| Pavement | ![Before Pavement](evidence/CourtPriorPavement.jpg) | ![After Pavement](evidence/CourtBluePavement.jpg) |
| Across | ![Before Across](evidence/CourtPriorAcross.jpg) | ![After Across](evidence/CourtBlueAcross.jpg) |
| West | ![Before West](evidence/CourtPriorWest.jpg) | ![After West](evidence/CourtBlueWest.jpg) |
| Verge | ![Before Verge](evidence/CourtPriorVerge.jpg) | ![After Verge](evidence/CourtBlueVerge.jpg) |
| Return | ![Before Return](evidence/CourtPriorReturn.jpg) | ![After Return](evidence/CourtBlueReturn.jpg) |

Serve the repository root on localhost port 8158. From apollo run `sh build.sh` and `python court_test.py Fresh index.html`. [Before](evidence/CourtPrior.log) and [after](evidence/CourtBlue.log) matched at all three recorded eye positions. The 14-draw walk sampled 2.08 and 2.22 draws/s on Chromium SwiftShader. Both runs were slow and too short to establish a performance improvement. No hardware GPU or direct file opening tested.

[Portable localhost replay](evidence/CourtBlueReplay.log) passed 22 chapters offline after initial load, restart and chapter selection. The separate immersion and accessibility tests passed.
