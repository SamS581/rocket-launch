# The view through Eagle’s window

[LROC • What Armstrong Saw](https://lroc.im-ldi.com/images/1115) distinguishes the surviving 16 mm film in Aldrin’s right window from a later reconstruction of Armstrong’s view. The irregular black border, pale rim and dark opposite slope in the illustration credited to NASA/GSFC/Arizona State University (NAC M131494509L) informed the composition. The article also explains why later imagery shows equipment and paths. No LROC image, video, elevation data or reconstructed camera path was imported.

Compare the sloping reveal and bright opening in [NASA AS11-36-5390](archive/AS11-36-5390.jpg) with the wider frame below, and the broken low-contrast soil and long shadows in [AS11-40-5952](archive/AS11-40-5952.jpg) with the lower view. Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Archive register and usage](ARCHIVE.md).

The earlier chapter now has a separate original terrain mesh and dedicated lighting. It shares only base surface materials with the walk. There is no connection to the later bootprint layer, equipment, contact maps or crew. The old terrain hid the exhibits but retained the equipment occlusion map. The broad depression, small overlapping pits and scattered stones are invented. The steeper framing is an artistic camera choice. This does not reproduce a real location, path or exact window geometry.

| Browser capture | b69475a | Revised |
|---|---|---|
| Wide | ![Before Wide](evidence/VistaBeforewindowWide.jpg) | ![After Wide](evidence/VistaFinalwindowWide.jpg) |
| Lean | ![Before Lean](evidence/VistaBeforewindowLean.jpg) | ![After Lean](evidence/VistaFinalwindowLean.jpg) |
| Low | ![Before Low](evidence/VistaBeforewindowLow.jpg) | ![After Low](evidence/VistaFinalwindowLow.jpg) |
| Turn | ![Before Turn](evidence/VistaBeforewindowTurn.jpg) | ![After Turn](evidence/VistaFinalwindowTurn.jpg) |

## Reproduction and limits

Serve the repository root on localhost port 8158. From apollo run `sh build.sh` then `python vista_test.py VistaFinal`. Use `python vista_test.py VistaBefore` in a clone with b69475a available to substitute the earlier bundle. [Recorded phases and eye positions](evidence/VistaChecks.txt) come from 1200 × 800 Chromium SwiftShader through index.html#moon. The runs used the same visitor actions at approximately matched playback phases. Low comes directly from WebGL. The turn deliberately looks away from the glass to check the seam with the surrounding interior.

Large stones still show facets and the cabin surfaces remain simplified. The captures establish framing and interaction, not sustained frame rate or hardware GPU performance.

The portable generator was served from memory on localhost with this bundle. The offline journey passed all 22 chapters after loading, restart and a phone-width return to the Moon. The immersion and accessibility scripts passed, including fading cues, menu access, reduced motion and magnification. Direct file opening and physical mobile devices remain untested.
