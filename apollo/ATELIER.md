# Light in the preparation room

[Original color photograph, NASA Kennedy Space Center 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) · [Rights and alterations](ARCHIVE.md#preparation-room-wall-material) · [Historical context](PREPARATION.md)

In the July 3 rehearsal photograph, look behind the chair at the pale vertical panels, narrow metallic lines and dark recessed fitting, then below the gloves at the brown floor. The visitor room keeps the chair as the scale reference. The wall finish uses a blank rectangle in the photograph (63–80.8% from the left, 1.8–13.2% from the top). The material is remapped and lit again. The dark flooring is an original visual interpretation. The photograph does not establish the layout, exact colors, floor pattern, ceiling, door or number of chairs on July 16.

| Browser view | 5c76cc9 | New room |
|---|---|---|
| Aisle | ![Previous aisle](evidence/atelierOldStart.jpg) | ![Relit aisle](evidence/atelierFinalStart.jpg) |
| Nearest chair | ![Previous chair](evidence/atelierOldChair.jpg) | ![Relit chair](evidence/atelierFinalChair.jpg) |
| After walking forward | ![Previous second chair](evidence/atelierOldSecond.jpg) | ![Relit second chair](evidence/atelierFinalSecond.jpg) |
| Exit | ![Previous exit](evidence/atelierOldDoor.jpg) | ![Relit exit](evidence/atelierFinalDoor.jpg) |

## What changes while walking

Blender Cycles lights a room with proxies for the chairs, trolleys and surrounding architecture. Two warm overhead banks and a cooler opening cast diffuse shadows into the tile joints and across the panels. The two baked maps replace expensive per-pixel lighting on these surfaces. One panel strip is reused across the aisle. Fourteen rounded panel fronts share a draw call and a floor mesh retains a reflection that moves with the viewer. The live furniture remains three dimensional. The room has new rolled edges at the upper returns and base. The new pass skips the hidden row of boxes behind each wall.

The repeated finish, static shadows, imperfect proxy contacts and synthetic helmet and gloves are still visible. The figure is the existing anonymous seated display. No new people or audio were introduced.

## Reproduction

From this directory with Blender 4.3.2, download the NASA JPEG linked above. The script verifies its SHA-256 before rendering. The committed maps are sufficient for web and portable builds.

```sh
blender -b -t 4 --python-exit-code 1 -P atelier.py -- /tmp/69pc-365.jpg /tmp/atelier-output
cp /tmp/atelier-output/atelier_maps.js .
sh build.sh
```

Serve the repository root on port 8158. Run the following in this directory with Chromium and Python Playwright. Use a scratch checkout for portable tests because the generator and tests write output files. The plainPrep option restores the previous lining, lamps and floor.

```sh
python atelier_test.py compare index.html
python atelier_test.py control 'index.html?plainPrep'
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

## Measured walkthrough

Chromium software WebGL with 1100 × 760 viewport, resting canvas 880 × 608. Each run used two menu advances, a camera drag, a W walk and another drag. All four pairs match at eye height 2.100, x = 0.000, z = 13.930 before walking and 11.868 afterward. The timed interval runs from before keydown through keyup.

| Run | Draws | Elapsed | Draws per second |
|---|---:|---:|---:|
| Previous source 5c76cc9 | 11 | 4.969 s | 2.21 |
| Revised source | 11 | 4.997 s | 2.20 |
| Revised build with plainPrep | 11 | 5.634 s | 1.95 |

These short single traversals show considerable variability. There is no demonstrated speedup. Software rendering is choppy. Hardware GPU performance was not tested. The two embedded maps add about 612 KiB before compression.

The portable build passed the offline journey through splashdown, restart and a phone-width return to the Moon. The immersion and accessibility tests passed. The portable document was served on localhost and disconnected after loading. Direct file opening was not tested.
