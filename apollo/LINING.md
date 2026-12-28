# Window light and folded canvas

In [NASA AS11-36-5390](archive/0-15.jpg), the bright window picks out pale folds against gray-green walls. See the [NASA source and usage register](ARCHIVE.md). The picture was taken during the crossing. It suggests a palette and the character of the fabric. It cannot establish where a bag hung later. The wall lining, sloping padded border, webbing, pouch, reflections and light are original stage dressing. No new photographs or recordings were imported. The museum scan and the historical stills remain separate and unaltered.

Three Blender cloth studies use pinched fabric at the bands, uneven hems and wrapped edges. The bake samples open directions above each vertex to darken creases. The browser bends those surfaces around the scenic walls and combines the fabric into one mesh. Fine stitching fades as its projected size shrinks. The glass uses faint angle-dependent highlights. It does not trace actual reflections of the room. Surface folds and seam placement remain stylized, particularly at the corners.

## Browser comparisons

Chromium at 1200 × 800 through the root Moon shortcut, then Back three times. The first three pairs are direct WebGL captures on matching camera leans within 0.15 seconds of the same playback phase. The last pair uses a mouse turn on a second visit and is approximate.

| View | 9537318 | Revised |
|---|---|---|
| Wide | ![Earlier Wide](evidence/CabinBaseWide.jpg) | ![Revised Wide](evidence/CabinSelectedWide.jpg) |
| Lean | ![Earlier Lean](evidence/CabinBaseLean.jpg) | ![Revised Lean](evidence/CabinSelectedLean.jpg) |
| Low | ![Earlier Low](evidence/CabinBaseLow.jpg) | ![Revised Low](evidence/CabinSelectedLow.jpg) |
| Turn | ![Earlier Turn](evidence/CabinBaseTurn.jpg) | ![Revised Turn](evidence/CabinSelectedTurn.jpg) |

## Rebuild and test

From apollo run `blender -b -t 2 -P cabin_cloth.py` in Blender 4.3.2 then `sh build.sh`. Serve the repository root on localhost port 8158. Run `python lining_test.py CabinBase` with 9537318 available locally, then `python lining_test.py CabinSelected`. Each run shifts sideways, reaches Tranquility Base, walks on the Moon, returns to the cabin, turns and advances again.

[Timing and eye positions](evidence/CabinTiming.txt) record the normalized playback phase, lateral lean, scene updates and browser time in milliseconds. Between the first and third captures, the earlier run recorded 39 updates in 13.14 seconds and the revised run recorded 37 in 13.44 seconds. This is a roughly 7% drop from 2.97 to 2.75 updates/s on SwiftShader. These single samples include capture overhead and measure changes to the scene clock after rendering, not monitor refresh or sustained GPU performance. Both lunar walks reached the same eye position. The scene remains slow in software.

The portable generator was served from memory over localhost. All 22 chapters passed offline after initial loading, followed by restart, a phone-width return to the Moon, immersion and accessibility tests. Direct local file opening and physical mobile devices remain untested.
