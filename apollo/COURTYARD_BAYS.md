# Across the walkout courtyard

In [NASA KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) a wide band of wall separates the pitched canopy from the windows. The earlier set had windows directly above the canopy and narrow vertical ribs. The new set uses wide panels, a higher recessed band of glazing, individual mullions, transoms, projecting sills and chamfered piers. The cooler shade comes from the [July 16 walkout image, NASA S69-39956](archive/0-4.jpg). The first photograph records the July 3 rehearsal. See [source dates and credits](PREPARATION.md) and [media terms](ARCHIVE.md). No new archival pixels are included.

Blender traces occlusion around the new relief and packs it with concrete aggregate and weathering into the existing material atlas. In the browser an idealized opposite roofline shifts across the glass with the eye, separately from the blinds behind it. The light spill, blinds, reflected buildings and dimensions are inferred. The facade repeats and the sky and vegetation remain painterly. The visitors and van have not changed.

| View | deacf83 | Revised |
|---|---|---|
| Steps | ![Earlier Steps](evidence/BayOldSteps.jpg) | ![Revised Steps](evidence/BayLeanSteps.jpg) |
| West | ![Earlier West](evidence/BayOldWest.jpg) | ![Revised West](evidence/BayLeanWest.jpg) |
| Sky | ![Earlier Sky](evidence/BayOldSky.jpg) | ![Revised Sky](evidence/BayLeanSky.jpg) |
| Side | ![Earlier Side](evidence/BayOldSide.jpg) | ![Revised Side](evidence/BayLeanSide.jpg) |
| Pavement | ![Earlier Pavement](evidence/BayOldPavement.jpg) | ![Revised Pavement](evidence/BayLeanPavement.jpg) |
| Corner | ![Earlier Corner](evidence/BayOldCorner.jpg) | ![Revised Corner](evidence/BayLeanCorner.jpg) |
| Ground | ![Earlier Ground](evidence/BayOldGround.jpg) | ![Revised Ground](evidence/BayLeanGround.jpg) |

## Reproduce

Serve the repository root on localhost port 8158. From apollo run

```sh
blender -b -t 2 --python-exit-code 1 -P portico_bake.py
sh build.sh
python frontage_test.py Repeat index.html
```

The seven screenshots per build match at the logged coordinates (three decimals), using a 1100 × 760 Chromium viewport, 880 × 608 resting buffer and 640-pixel moving width. The SwiftShader segment covered 14 draws in each run.

| Version | Seconds | Draws/s |
|---|---:|---:|
| [Baseline](evidence/BayOld.json) | 6.23 | 2.25 |
| [First bake with extra bevels](evidence/BayNew.json) | 8.10 | 1.73 |
| [Selected](evidence/BayLean.json) | 7.06 | 1.98 |

The selected version omits small bevels on distant panels and window trim. Compare [the trial view](evidence/BayNewWest.jpg) to West above. The final run was about 12% slower than baseline. These short software runs include scheduling variability. No hardware GPU, direct file opening or physical phone tests.

The portable HTML served on loopback passed journey_test.py --offline after initial load including all 22 chapters, restart and a phone-width lunar return. immersion_test.py and accessible_test.py passed cue fading, menu dismissal, touch, magnification and reduced motion.
