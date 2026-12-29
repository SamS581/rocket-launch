# Light and upholstery in the preparation room

Compare the piping, compressed center and folds beside the sitter in [NASA KSC 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) with the two chair views below. NASA dates the photograph to the July 3, 1969 rehearsal. It supports the pale panels, soft upholstery, dark edging and broad armrests. The layout, lamp grilles, color balance, upholstery cuts and July 16 arrangement remain interpretations. [Source and reuse notes](PREPARATION.md) · [Existing wall material](LOUNGE.md). All new geometry and light data are original. No new external imagery was bundled.

## Chromium through index.html

| View | dca13d0 | Revised |
|---|---|---|
| Start | ![Earlier Start](evidence/LoungeOldStart.jpg) | ![Revised Start](evidence/LoungeFinalStart.jpg) |
| Chair | ![Earlier Chair](evidence/LoungeOldChair.jpg) | ![Revised Chair](evidence/LoungeFinalChair.jpg) |
| Second | ![Earlier Second](evidence/LoungeOldSecond.jpg) | ![Revised Second](evidence/LoungeFinalSecond.jpg) |
| Door | ![Earlier Door](evidence/LoungeOldDoor.jpg) | ![Revised Door](evidence/LoungeFinalDoor.jpg) |

The start and chair positions matched at (0, 2.100, 13.930). After walking with W both runs reached (0, 2.100, 11.868). The 1100 × 760 SwiftShader test recorded 11 draws in 5.11 seconds before and 5.27 seconds after, or 2.15 and 2.09 draws/s. The revised sample was slightly slower. Neither run demonstrates smooth motion.

## Construction

The runtime and Blender light bake share the same chair geometry. The revised cushions gather unevenly into a central depression. Piping follows the rising armrests. A first trial left gaps between the arms and sides. The selected version reshapes the cheek panels underneath and adds floor glides. Blender samples local occlusion and visibility toward the room lights from the floor and both walls. A small grayscale texture stores the results. The browser adds view-dependent floor highlights and a cooler spill at the open doorway. Overhead grilles surround a broad diffuser.

The chairs still share a common pattern, upholstery folds remain stylized and the sitter is a static reconstruction. The light bake is fixed. The diffuser loses detail at the brightest angle.

Run `sh bake_studio.sh` in apollo using Blender 4.3.2 and the existing walk dependencies, then `sh build.sh`. Serve the repository root on localhost port 8158. Run `python atelier_test.py Repeat index.html` with Playwright and Chromium.

The generated portable build passed all 22 chapters offline after loading via localhost, restart, a narrow-screen Moon revisit, minimalist interface and accessibility checks. The rebuilt source bundle matched the tested app.js byte for byte. Hardware GPU speed, physical phones and direct file opening remain unverified.
