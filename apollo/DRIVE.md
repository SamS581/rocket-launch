# The walkout apron

Look down from the walkway and follow the paving toward the yellow strip. Previously the joints and paint were narrow raised bars on a single box. Individual concrete pours now have rounded edges above a recessed joint bed. The paint follows the surface, with a little of the concrete showing through. The asphalt across the line has a coarser broken surface under the canopy lights.

## Evidence and rights

[The July 16 NASA walkout photograph S69-39956](archive/0-4.jpg) shows a pale apron with a broad yellow marking beneath the group. [KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) provides a second view during rehearsal. [NASA credits](ARCHIVE.md) · [catalog notes](PREPARATION.md). The photographs do not establish the exact material, joint spacing, cracks or wear. The textures below are modern stand-ins.

Both sets by **Rob Tuytel** from Poly Haven are released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) per [Poly Haven's asset license](https://polyhaven.com/license). The 1K diffuse, OpenGL normal and ARM JPEGs are unmodified and matched the publisher's MD5 entries at download. The material uses diffuse luminance, tangent-space normals and the green roughness channel. Projection uses the stated coverage, with offsets between pours.

* [Concrete Floor 02](https://polyhaven.com/a/concrete_floor_02) · [2 m square](https://api.polyhaven.com/info/concrete_floor_02) · [files](https://api.polyhaven.com/files/concrete_floor_02)
* [Asphalt 02](https://polyhaven.com/a/asphalt_02) · [3 m square](https://api.polyhaven.com/info/asphalt_02) · [files](https://api.polyhaven.com/files/asphalt_02)

* [asphalt_02_diff.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/asphalt_02/asphalt_02_diff_1k.jpg) · `fa19772d4817754c3efab708c651f5a8`
* [asphalt_02_nor_gl.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/asphalt_02/asphalt_02_nor_gl_1k.jpg) · `338da8de636ea36133170578cac82e8e`
* [asphalt_02_arm.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/asphalt_02/asphalt_02_arm_1k.jpg) · `33820445f43af5e5ee484674b6939271`
* [concrete_floor_02_diff.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_floor_02/concrete_floor_02_diff_1k.jpg) · `1cfee53d2f82fa59726ab7ae6a2e8c09`
* [concrete_floor_02_nor_gl.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_floor_02/concrete_floor_02_nor_gl_1k.jpg) · `c2065fd81f571f4e39163ea5661128fb`
* [concrete_floor_02_arm.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_floor_02/concrete_floor_02_arm_1k.jpg) · `5995ee8efda4e7966a277b3d9049eb2b`

## Browser comparison

The [first trial](evidence/DriveNewApron.jpg) made the apron look chalky and the paint too patchy. Lower contrast and smaller areas of exposed aggregate keep the yellow marking distinct. The change is most visible when looking down. The building, vegetation and figures are unchanged and remain visibly modeled.

Both runs use the root index in Chromium at 1100 × 760 and the same exposure. From apollo, run `sh build.sh`, serve the repository root on port 8158 and use `python court_test.py MyWide index.html` and `python drive_material_test.py MyDetail index.html`. Choose fresh prefixes. Both scripts use W and mouse drags.

| View | fa844d0 | Selected |
| --- | --- | --- |
| West | ![Earlier West](evidence/PaveBeforeWest.jpg) | ![Selected West](evidence/PaveFastWest.jpg) |
| Pavement | ![Earlier Pavement](evidence/PaveBeforePavement.jpg) | ![Selected Pavement](evidence/PaveFastPavement.jpg) |
| Steps | ![Earlier Steps](evidence/PaveBeforeSteps.jpg) | ![Selected Steps](evidence/PaveFastSteps.jpg) |
| East | ![Earlier East](evidence/PaveBeforeEast.jpg) | ![Selected East](evidence/PaveFastEast.jpg) |
| Verge | ![Earlier Verge](evidence/PaveBeforeVerge.jpg) | ![Selected Verge](evidence/PaveFastVerge.jpg) |
| Across | ![Earlier Across](evidence/PaveBeforeAcross.jpg) | ![Selected Across](evidence/PaveFastAcross.jpg) |
| Return | ![Earlier Return](evidence/PaveBeforeReturn.jpg) | ![Selected Return](evidence/PaveFastReturn.jpg) |
| Walk | ![Earlier Walk](evidence/DriveOldWalk.jpg) | ![Selected Walk](evidence/DriveFastWalk.jpg) |
| Apron | ![Earlier Apron](evidence/DriveOldApron.jpg) | ![Selected Apron](evidence/DriveFastApron.jpg) |

All seven wide views match at recorded positions 7.332, 4.589 and 2.527. Walk matches at 7.332. The additional downward Apron comparison is approximate at depths 4.568 and 4.589. The texture can repeat across the asphalt. The terrain reads most convincingly close to the illuminated group.

[Original walk](evidence/PaveBefore.log), [first filtering pass](evidence/PaveAfter.log) and [selected walk](evidence/PaveFast.log) took 5.47, 6.38 and 5.74 seconds for 14 draws respectively on SwiftShader. Moving width was 640 pixels, recovering to 880. Rendering the paving after foreground geometry and reducing anisotropic filtering retained visible detail in the test views. The final 2.44 draws per second remains slow compared with 2.56 previously. One sample per build is insufficient to attribute the difference. Exclude the secondary down-facing tests from timing comparisons because the first two detail captures overlapped. No hardware GPU, physical phone or file URL testing.

The localhost portable build passed [22 chapters offline after loading, restart and phone-width return](evidence/PaveReplay.log). The separate immersion and accessibility checks passed including keyboard, hidden interface, touch magnification and reduced motion.
