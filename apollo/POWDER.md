# Low light on disturbed soil

Open the portable exhibit at **Moon walk**, press V twice to reach **Tracks in the dust**, then walk forward and look down.

| NASA AS11-40-5878 | NASA AS11-40-5875 |
| --- | --- |
| ![Individual tread and displaced soil](archive/AS11-40-5878.jpg) | ![Disturbed area near the flag](archive/AS11-40-5875.jpg) |

Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Original sources and usage terms](ARCHIVE.md). Both photographs are existing exhibit scans. No new external media were added.

The isolated impression shows transverse ridges, a broken lip and deep shade inside one edge. Multiple overlapping marks in the foreground of the flag photograph give a wider context. The original rendering darkened the soil under a print but used its color as a proxy for slope. The revision separates tone from relief. It adds shallow bowls and clumps, raised tread edges and directional shadows below the rim. The new layer sits over the existing photographic grain extracted from bare soil in AS11-40-5878.

The original paths remain staged. The images support the appearance of disturbed ground near the flag, not individual footfall locations. Visitor marks are interactive additions. Heights and illumination are estimates. The shading does not displace the terrain mesh. The NASA close-up has sharper ridges and more irregular displaced soil. The simulated stones still show polygon edges.

## Matched portable browser renders

| View | 1e10897 | Revised |
| --- | --- | --- |
| Flag | ![Before at flag](evidence/dustOldFlag.jpg) | ![After at flag](evidence/dustNewFlag.jpg) |
| Tracks | ![Earlier trail](evidence/dustOldTrail.jpg) | ![Relief on the trail](evidence/dustNewTrail.jpg) |
| After walking | ![Earlier step](evidence/dustOldStep.jpg) | ![Revised step](evidence/dustNewStep.jpg) |
| Looking down | ![Earlier tread](evidence/dustOldBoot.jpg) | ![Shadowed tread](evidence/dustNewBoot.jpg) |

The 1100 × 760 Chromium captures matched camera positions to three decimals in both runs. Flag (0, 1.415, 6.350), tracks (−2.160, 1.458, 4.170), after W and looking down (−2.003, 1.456, 3.255). New impressions update a 64 × 64 patch of the existing texture. The additional CPU height field uses 4 MiB. No extra material texture lookup is required.

Serve the repository root over localhost on port 8158. Run from apollo with Python Playwright and Chromium.

    git show 1e10897:Apollo11.html > ../dustPrevious.html
    python dust_test.py dustOld dustPrevious.html
    python dust_test.py dustNew Apollo11.html
    python tracks_test.py
    python journey_test.py

## Visitor impression

The separate return test uses keyboard tilt to avoid triggering sustained-press walking on a slow renderer. It asserts the same flag camera position before walking and after resetting the view. The new impression persists near the upper edge, left of the small stone.

| Before walking | After returning |
| --- | --- |
| ![Undisturbed patch](evidence/clean.jpg) | ![Visitor footprint](evidence/walked.jpg) |

The portable journey regression completed all 22 chapters, return to Before dawn and the phone-width lunar shortcut without browser errors. Tests used SwiftShader on localhost. Hardware performance and direct file opening were not measured.
