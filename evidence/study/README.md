# Boarding visual comparison

These are Chromium renders of the Three.js scene. Each row uses identical camera coordinates, field of view and resolution in the two builds. The first three views move the eye from 7 m out to 1.43 m out, including a rightward and leftward displacement at 1.59 m eye height. The two seated views share a 1.54 m eye height. All offsets are artistic scene units. No vehicle measurements were used.

| View | 890ecf9 | Revised scene |
| --- | --- | --- |
| Bridge | ![Original bridge](before/bridge.jpg) | ![Revised bridge](after/bridge.jpg) |
| Approach | ![Original approach](before/approach.jpg) | ![Revised approach](after/approach.jpg) |
| Threshold | ![Original threshold](before/threshold.jpg) | ![Revised threshold](after/threshold.jpg) |
| Cabin | ![Original cabin](before/cabin.jpg) | ![Revised cabin](after/cabin.jpg) |
| Crew | ![Original crew](before/crew.jpg) | ![Revised crew](after/crew.jpg) |

## Findings

- **Bridge**. A scuffed navy deck catches diagonal shadows. Both sets of safety stripes stay in the same world positions.
- **Approach**. The off-center view reveals additional ring depth, a cable bundle and curved grab loops. The shaft of the older duct is still simplified.
- **Threshold**. Layered seals and fasteners replace an undifferentiated rim. Seat labels and pockets are legible here. Background contrast remains quite high.
- **Cabin**. Angled shades, ceiling fittings, brushed edges and warmer window spill give more depth to the flat panel bank.
- **Crew**. Shaped shoulders, individual glove segments, webbing, a sleeve emblem and helmet fittings replace the smooth sleeve. The closed visor obscures facial expression.

## Short render benchmark

The test forces the higher-quality material path even on the software GPU. Chromium runs at 960 × 600 in SwiftShader. Each value measures eight requestAnimationFrame intervals after two warm-up frames. Higher is better. The run is deliberately short and subject to shader compilation, host scheduling and caching. These numbers are unsuitable for predicting frame rates on dedicated GPUs.

| Camera | Original callbacks/s | Revised callbacks/s |
| --- | ---: | ---: |
| Bridge | 4.85 | 3.69 |
| Approach | 3.78 | 2.73 |
| Threshold | 3.40 | 2.11 |
| Cabin | 4.75 | 3.14 |
| Crew | 4.17 | 2.44 |
| Median view | 4.17 | 2.73 |

The added surface layers and shading cost rendering time. Keep software mode available. It limits the width to 600 pixels and skips some normal and roughness samples. The packaged-route test uses that profile. This is a separate result from the fixed-pose runs.

## Reproduction

From the repository root start `python3 -m http.server 8124`. In a second terminal run the following from walk/ with Chromium, Playwright and Node installed.

```sh
npm ci
python3 visual_test.py 890ecf92c5c3eeb9467b5f873a82746e33865f9a
python3 visual_test.py
```

The harness builds each source tree in a temporary directory and intercepts only its local browser script. It sets fixed camera poses, freezes movement and hides the HUD for comparison. The production build contains no pose override. The JSON next to each set records the parameters. See the [texture credits](../../walk/materials/README.md) and the [earlier reference study](../../walk/REFERENCES.md). The procedural graphics atlas, suit and interior probe were created for Kestrel.
