# Morning in the preparation room

[NASA Kennedy Space Center 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) · [Photo source and reuse notes](ARCHIVE.md#preparation-room-wall-material) · [Earlier material study](ATELIER.md)

The July 3 rehearsal photograph shows a dark floor under pale furnishings and creases radiating inward from the edge of the cushion. Those contrasts guided this study. The arrangement, ceiling panels, light levels, wax sheen and exact upholstery are artistic choices. This room compresses the walk to the outside steps. The original anonymous seated figure is unchanged.

## First-person comparison

Raw Chromium JPEG captures from the root index.html at 1100 × 760. Starting eye (0, 2.100, 13.930), then the same W walk to (0, 2.100, 11.868). Both runs used identical pointer drags.

| View | 91fc965 | Revised |
|---|---|---|
| Aisle | ![Earlier aisle](evidence/HallOldStart.jpg) | ![New aisle](evidence/HallFinalStart.jpg) |
| Nearest recliner | ![Earlier recliner](evidence/HallOldChair.jpg) | ![New recliner](evidence/HallFinalChair.jpg) |
| After walking | ![Earlier seated view](evidence/HallOldSecond.jpg) | ![New seated view](evidence/HallFinalSecond.jpg) |
| Toward the exit | ![Earlier doorway](evidence/HallOldDoor.jpg) | ![New doorway](evidence/HallFinalDoor.jpg) |

## Materials

A Blender Python bake uses four original height fields with asymmetrical pulls, compressed seams and local occlusion. The existing curved cushions retain their previous silhouette and lighting. A surface-normal mask softens the projected folds at the edges. The aisle uses a darker brown finish and a blurred approximation of the chair and cart rows at four heights. Wall highlights follow the eye. A procedural ceiling texture combines recess shading and fluorescent spill. The source photograph is used for observation here. No new archive pixels are embedded.

The aisle and exit views show less warm glare around the ceiling fixture, stronger floor contrast and cool spill from the door. Close views show finer creases near the piping. The floor still looks smooth. The reflections are broad estimates without individual human silhouettes. The figure, glove fingers, repetitive furniture spacing and trolley edges remain visibly synthetic.

## Timing

Eleven draws over the same walk in Chromium SwiftShader measured 1.23 draws/s before and 1.50 after. Both runs were slow. This sample does not establish a sustained improvement. No physical phone or hardware GPU measurements. Raw output below gives browser milliseconds, frame counter, eye and buffer size, then the calculated rate.

```text
Start 0.000,2.100,13.930
Chair 0.000,2.100,13.930
[22805.30000001192, 3, '0.000,2.100,13.930', 880, 608] [31715.5, 14, '0.000,2.100,11.868', 880, 608] 1.234540189896379
Second 0.000,2.100,11.868
Door 0.000,2.100,11.868
Start 0.000,2.100,13.930
Chair 0.000,2.100,13.930
[22904.70000001788, 3, '0.000,2.100,13.930', 880, 608] [30228.30000001192, 14, '0.000,2.100,11.868', 880, 608] 1.5019935550834225
Second 0.000,2.100,11.868
Door 0.000,2.100,11.868
```

Rebuild from apollo with walk dependencies installed and the repository root served on localhost port 8158.

```sh
blender -b -t 2 --python-exit-code 1 -P gather_bake.py
sh build.sh
python atelier_test.py Repeat index.html
python pack.py
python journey_test.py --offline
python immersion_test.py
python accessible_test.py
```

The memory-backed portable generator output was served on localhost port 8398. After initial load, all 22 chapters passed offline with restart and a narrow-screen return to the Moon. Separate tests passed cue fade, Escape, menu resume, touch zoom and reduced motion. Direct file opening remains unverified.
