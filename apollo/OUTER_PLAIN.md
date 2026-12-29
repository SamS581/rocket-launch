# Across the lunar plain

The former horizon had a repeated rising and falling profile. A bright, rough band surrounded the nearest bowl. Compare the quieter skyline behind the flag in [AS11-40-5875](archive/AS11-40-5875.jpg), the low distant relief in [AS11-40-5952](archive/AS11-40-5952.jpg) and the fine broken ground in [AS11-40-5953](archive/AS11-40-5953.jpg). Images courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. See the [source and usage register](ARCHIVE.md). These are visual references only. No new third-party assets were imported.

Outside the central walking area the terrain now blends into broad low swells. The Blender relief pass adds interrupted crater rims and overlapping depressions. A second Blender pass samples the revised mesh and bakes the effect of smaller pits under oblique light. The material compresses bright highlights toward the horizon. The small pits affect shading alone. The landscape is invented and the photographs do not cover all these directions.

| View | 7e0bd39 | Revised |
|---|---|---|
| Flag | ![Earlier Flag](evidence/BasinBeforeFlag.jpg) | ![Revised Flag](evidence/BasinAfterFlag.jpg) |
| Plain | ![Earlier Plain](evidence/BasinBeforePlain.jpg) | ![Revised Plain](evidence/BasinAfterPlain.jpg) |
| Near | ![Earlier Near](evidence/BasinBeforeNear.jpg) | ![Revised Near](evidence/BasinAfterNear.jpg) |
| Field | ![Earlier Field](evidence/BasinBeforeField.jpg) | ![Revised Field](evidence/BasinAfterField.jpg) |
| Low | ![Earlier Low](evidence/BasinBeforeLow.jpg) | ![Revised Low](evidence/BasinAfterLow.jpg) |

## Reproduce

Serve the repository root on localhost port 8158. From apollo run

```sh
blender -b -t 3 --python-exit-code 1 -P apron_bake.py
sh sunlight.sh
sh build.sh
python mare_test.py Repeat index.html
```

The root Moon walk entry, view shortcuts, mouse turn and W walk were exercised in Chromium SwiftShader at 1100 × 760. The eye coordinates matched to three decimals in all five captures. The ten-draw segment took [5.40 seconds before](evidence/BasinBefore.log) and [4.71 seconds after](evidence/BasinAfter.log), 1.85 versus 2.12 draws/s. Both are slow. Single short runs do not demonstrate a repeatable speedup. Direct file opening, hardware GPU and physical handset behavior remain untested.

The revised skyline can look too straight, fine relief softens with distance and some near rocks remain angular. The central terrain and its conspicuous nearby bowl retain more contrast than the archival views.

The portable HTML served over loopback passed journey_test.py --offline after initial load through all 22 chapters, restart and phone-width lunar return. immersion_test.py and accessible_test.py passed cue fading, menu dismissal, touch, zoom and reduced motion.
