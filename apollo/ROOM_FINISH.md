# Before dawn • light across the chair row

The old shading put dark creases at the same height across unrelated furniture. The merged Blender set now carries a finish attribute. The crease treatment is restricted to the soft furnishings. Upholstery picks up a broken highlight from the overhead strips, cloth stays diffuse and metal keeps narrower reflections. Cool doorway and warm floor light are artistic approximations layered over baked shading.

[NASA KSC 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg), July 3 rehearsal, informs the pale piped pads, taupe upholstery and brown floor. See [room references](PREPARATION.md) and [asset notes](ATELIER.md). The photograph is reference only. Vinyl, grain size, room layout and light distribution are inferred. No claim of an exact launch-day room.

[Leather Red 02 by Rob Tuytel, Poly Haven](https://polyhaven.com/a/leather_red_02) • [CC0](https://polyhaven.com/license). The unchanged [1K OpenGL normal map](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/leather_red_02/leather_red_02_nor_gl_1k.jpg) is assets/upholstery_grain.jpg, MD5 6edef21f3d06f4acff1f567d9908f42d against the [file manifest](https://api.polyhaven.com/files/leather_red_02). Only relief is borrowed, projected at 0.6 scene units per repeat.

## Browser evidence

Serve the repository root on port 8158. From apollo run `sh build.sh` and `python furniture_views.py Fresh index.html`. Chromium screenshots at 1100 × 760, internal buffer 880 × 608. Identical logged positions to three decimals. Compare [prior](evidence/SoftPrior.log) and [selected](evidence/SoftRoom.log). Overlapping software runs preclude speed comparisons. Selected SwiftShader walking sampled 1.34–1.55 draws/s. No physical GPU or direct file opening tested.

The armrest and footrest show the clearest change. The wide shot is subtle. Grain can look speckled at grazing angles, the repeated chairs and static figure remain synthetic, and the highlights approximate reflections.

| View | e2b8346 | New finishes |
|---|---|---|
| Seat | ![Earlier Seat](evidence/SoftPriorSeat.jpg) | ![Selected Seat](evidence/SoftRoomSeat.jpg) |
| Start | ![Earlier Start](evidence/SoftPriorStart.jpg) | ![Selected Start](evidence/SoftRoomStart.jpg) |
| Approach | ![Earlier Approach](evidence/SoftPriorApproach.jpg) | ![Selected Approach](evidence/SoftRoomApproach.jpg) |
| Row | ![Earlier Row](evidence/SoftPriorRow.jpg) | ![Selected Row](evidence/SoftRoomRow.jpg) |
| Counter | ![Earlier Counter](evidence/SoftPriorCounter.jpg) | ![Selected Counter](evidence/SoftRoomCounter.jpg) |
| Return | ![Earlier Return](evidence/SoftPriorReturn.jpg) | ![Selected Return](evidence/SoftRoomReturn.jpg) |

[Portable localhost replay](evidence/SoftReplay.log) passed all 22 chapters offline after loading, restart and chapter jump. The separate immersion and accessibility tests also passed.
