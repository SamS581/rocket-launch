# Morning crossing

Look through the rails as the lift opens. Sunlit uprights and the walkway roof now cast shadows on the deck. A layered cloud field replaces the plain orange gradient. Cooler distance haze separates the water from the marsh and a low sun warms the side facing the coast.

## Photographic context

NASA [S69-39961](archive/0-6.jpg) and [S69-39959](archive/0-7.jpg) show the low blue horizon, streaks of cloud, patches of darker water and lighter roads from the tower. See the [archive credits and use terms](ARCHIVE.md) and [landscape study](CAPE.md). These are later liftoff views. Cloud positions, colors, sun angle, the view from the crossing and the compressed geography are artistic estimates. The procedural cloud field is original and static. The moving lift is excluded from the static walkway shadow pass. The distant buildings remain simple and hard shadow edges can show stair steps. No new external media.

## Portable browser comparisons

| View | 14660d1 | Morning study |
|---|---|---|
| Gate | ![Prior gate](evidence/outlookOldGate.jpg) | ![New gate](evidence/outlookNewGate.jpg) |
| Walk forward | ![Prior crossing](evidence/outlookOldWalk.jpg) | ![Daylight on the deck](evidence/outlookNewWalk.jpg) |
| Turn to the coast | ![Prior coast](evidence/outlookOldCoast.jpg) | ![Coast through ribs](evidence/outlookNewCoast.jpg) |
| Preparation room | ![Prior entry](evidence/roomOldStart.jpg) | ![Indexed entry](evidence/roomNewStart.jpg) |
| Approach door | ![Prior row](evidence/roomOldRow.jpg) | ![Indexed row](evidence/roomNewRow.jpg) |
| Turn toward chair | ![Prior seated display](evidence/roomOldSide.jpg) | ![Indexed seated display](evidence/roomNewSide.jpg) |

The bridge walk started at z = 11.930 and stopped at 8.557 before and 8.486 after. Keyboard timing shifted the last two views by 0.071 scene units. Preparation walks both went from z = 13.930 to 11.187. All three pairs of preparation captures had identical decoded RGB pixels. The new batches retain shared vertices and separate dense furnishings by location so the renderer can skip rows behind the camera. The display resolution, silhouettes and materials are unchanged.

## Measured walking intervals

| Walk | Before | After |
|---|---|---|
| Preparation | [13 draws in 3.802 s](evidence/roomOld.json) · 3.42/s | [13 draws in 3.403 s](evidence/roomNew.json) · 3.82/s |
| Bridge | [35 draws in 2.903 s](evidence/outlookOld.json) · 12.06/s | [37 draws in 2.831 s](evidence/outlookNew.json) · 13.07/s |

The original workspace disconnected. Both columns were rerun on the same replacement computer using headless Chromium 131 from @sparticuz/chromium 131.0.1, SwiftShader requested, 1100 × 760 viewport, 880 × 608 canvas. The browser is a test dependency only. Do not compare these figures directly with earlier reports from the previous computer. Each cell is a short single run including browser input latency. Both samples improved, but scheduling noise and the visual changes prevent attributing a stable gain to any one edit. The preparation walk is still choppy. A separate depth-only pass tested on the previous machine slowed the sample and was discarded.

Serve the repository root on localhost port 8158. In a disposable checkout from apollo with Python Playwright and Chromium installed, run the following. For a nonstandard Chromium path replace /usr/bin/chromium in the test scripts with that executable.

```sh
git show 14660d1:Apollo11.html > ../outlookOld.html
python outlook_test.py outlookOld outlookOld.html
python recliner_test.py roomOld outlookOld.html
python outlook_test.py outlookNew
python recliner_test.py roomNew
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

## Portable and web checks

The comparative walks used the full single-file packer before compression. The repository web entry also completed the crossing via index.html and produced a byte-identical gate JPEG. This additional run overlapped other tests and was excluded from the timings.

The portable generator now gzip-compresses both embedded museum models, checks lossless restoration against their original bytes and uses the browser's DecompressionStream API to unpack them. This reduced the tested build from 79,057,692 to 61,010,136 bytes. A current WebGL 2 browser is required. The root HTML download in Git remains the previous release because the GitHub connection could not transfer the new large file. Run the following from the repository root to regenerate the current version locally.

```sh
cd apollo && python3 pack.py
```

Both portable runs passed the 22 chapters after disabling networking following initial loading on localhost, through splashdown, restart and the phone-width Moon shortcut. Direct file loading, hardware acceleration and physical phones remain untested.

The separate portable interface tests passed menu access, hidden buttons, cue fade, Escape and resume. Chromium touch emulation enlarged the archive image to 1236 CSS pixels in a 390-pixel viewport, dismissed it and verified the reduced-motion pose stayed still.
