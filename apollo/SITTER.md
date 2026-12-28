# The seated figure in the preparation room

[NASA KSC 69PC-365, July 3 rehearsal](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) · [NASA catalog](https://images.nasa.gov/details/69pc-365) · [Source context and usage](PREPARATION.md)

Look at the bent knees, relaxed elbows, gloves draped over padded arms, contrasting dark side panels of the cap and yellow footwear in the Kennedy Space Center photograph. These informed the pose and costume. The visitor sees a fictional adult based on the exhibit's original sculpt. The face was neither sampled from the photograph nor fit to an astronaut. No new likeness, recording, scan or photographic texture was imported.

| View | e4f5b01 | Revised |
|---|---|---|
| Starting point | ![Previous aisle](evidence/portraitOldStart.jpg) | ![New aisle](evidence/sitterFinalStart.jpg) |
| After walking and turning | ![Previous figure](evidence/portraitOldSecond.jpg) | ![New figure](evidence/sitterFinalSecond.jpg) |
| Looking toward the exit | ![Previous exit](evidence/portraitOldDoor.jpg) | ![New exit](evidence/sitterFinalDoor.jpg) |

## Treatment

The cap is a shaped shell with rolled dark binding, earpieces and fine curved trim. The figure has a longer lower face, shaded eyes and cheek and jaw contours. The sleeves and trousers retain the fabric sweeps with added seams. Knees, feet and wrists are offset, with contact patches following the boots. A slight glance follows progress through the aisle. The pose holds still when the visitor stops. Reduced motion holds the head at a constant angle.

Three.js generates the indexed meshes for the body and head. Blender casts 48 candidate directions per vertex against the assembled figure and records one byte of diffuse visibility per vertex. That shading stays attached to the cloth in the browser. The bake excludes the chair and uses a fixed pose, so it approximates the shading as the head turns. The two meshes share one material. The face, gloves, seams and shoe shapes still look sculpted at close range. There is no facial performance or simulated dialogue.

## Reproduce

With the existing walk dependencies installed, run from apollo. Blender 4.3.2 and Node are only needed to regenerate the visibility data after a geometry edit. The generated data is committed.

```sh
sh bake_fitting.sh
sh build.sh
python atelier_test.py comparisonOld 'index.html?plainSuit'
python atelier_test.py comparisonNew index.html
```

Serve the repository root on localhost port 8158 for the Chromium tests. Use a scratch checkout for the portable generator and replay tests, which write the portable page and evidence files.

## Browser measurements

Chromium software WebGL, 1100 × 760 viewport, 880 × 608 resting canvas. The compared views matched exactly at (0, 2.100, 13.930) and (0, 2.100, 11.868) with the same drag inputs. Each timing spans the W key walk.

| Render | Draws | Seconds | Draws per second |
|---|---:|---:|---:|
| Original e4f5b01 | 11 | 6.772 | 1.62 |
| New figure | 11 | 5.901 | 1.86 |
| Same build with plainSuit | 11 | 5.563 | 1.98 |

The revised figure was slower than the in-build control and faster than the original run. Single traversals are noisy and cannot establish a speedup. Both treatments remain choppy in software. No hardware GPU benchmark was performed. The visibility module adds 54,370 bytes before compression.

The regenerated portable page passed journey_test.py --offline through splashdown, restart and a phone-width Moon visit. immersion_test.py and accessible_test.py also passed. The portable page was served on localhost and disconnected after load. Direct file opening and physical mobile hardware were not tested.
