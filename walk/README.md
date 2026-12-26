# Kestrel 3D

From the repository root run `python3 -m http.server 8124`, then open http://localhost:8124/walk/ in a WebGL 2 browser. Keep the parent media directory. The original illustrated version stays available at ../index.html.

WASD moves relative to your view within the bridge. Drag to turn. Join crew starts a guided walk. E activates the visible action. A camera path takes you through the doorway into the right seat. Radio exchanges and the countdown are fictional.

![Bridge](../evidence/walk.jpg)
![After walking forward and right](../evidence/translated.jpg)
![Approach](../evidence/hatch.jpg)
![Right seat](../evidence/seated.jpg)

## Construction and attribution

- Original meshes and lighting in world.js. All dimensions are artistic choices in approximate metres, including the 16 m deck and 1.59 m eye height. This fictional environment uses the [NASA Crew-8 account](https://www.nasa.gov/blogs/commercialcrew/2024/03/03/nasas-spacex-crew-8-flight-crew-arrive-at-launch-site-2/) for the order of locations. No measured vehicle geometry, real systems, navigation or flight simulation.
- Coast and Earth backdrops created with OpenAI image generation for this build. The mirrored cylindrical scenery is distant set dressing. It does not represent surveyed geography. Voice files and provenance are described in the parent README.
- Three.js 0.169.0 bundled locally under the MIT license in THREE-LICENSE. esbuild 0.25.0 is a build tool only. No external runtime requests.
- Rebuild in this directory with `npm ci && sh build.sh`. With the server above running and Chromium and Python Playwright installed, run `python3 verify.py` here to capture the browser output.
- Current limitations include static shadows, approximate body clearance on the scripted boarding path, stylized figures, a limited corridor and a simulated window view. The route starts on the bridge. Earlier locations still use story mode.

## Integrated route

Start at /index.html. After four story actions select **3D bridge** at the elevator. The switch loads a separate WebGL scene. The handheld story mode stays available through the top-right link. WebGL uses the shared synthetic MP3s, locally generated filtered noise, footsteps and cues. Head turning and screen interaction remain available in the seat.

The left display calls Milo and turns toward him. Drag back to the center, then tap the central display or choose **Snug. I’m ready** to begin the fictional countdown. The right display looks toward the window. The color bars, waveform and phase labels are decorative. The clock follows animation time, which can run slowly on heavily loaded software renderers.

![Milo](../evidence/companion.jpg)
![Orbit](../evidence/orbit3d.jpg)

Integrated verification in Chromium with SwiftShader at a 960 × 600 viewport and an 800 × 500 drawing buffer averaged 5.38 animation callbacks/s across the walk, cockpit, captures and orbit. This is slow software rendering. No device or discrete GPU performance claim. The test clicked the middle panel, toggled sound, reached orbit, called control and replayed.

## Shared edition and next steps

After building app.js run `python3 bundle.py` here to create ../Kestrel-3D.html. This embeds an iframe containing the compiled scene, Three.js license and scenery, with MP3s shared from the parent. Test it via `python3 verify.py --packed` with the same server running. For changes to the original story, also run `python3 pack.py` from the root.

The next SwiftShader run averaged 10.07 animation callbacks/s at 600 × 375 scaled to 960 × 600 after switching to diffuse shading, simpler shadows and less geometry after boarding. This remains visibly slow. Hardware rendering keeps the original standard material and a width cap of 1440. Neither physical phones nor dedicated GPUs were measured.

![Rear liner from the right seat](../evidence/closed.jpg)

Remaining work in order of impact

1. Extend the deck to a working glass lift, then build the moving transport and departure site in the same world. The current illustrated opening still cuts to WebGL.
2. Replace primitive suits with original rigged figures, add contact and restraint animation, and test seated sightlines in both directions. The liner only hides the bridge. There is no simulated separation mechanism.
3. Measure frame timing on hardware, inspect texture detail and verify sound with headphones. Retest both shared and source entries before release.

Final packed verification after separating the rear bulkhead from the bridge mesh passed through replay at 8.70 mean animation callbacks/s (same SwiftShader viewport and 600 × 375 drawing buffer). The rear-facing capture was visually checked. The HTML contains four embedded PNGs, twelve MP3s and the full Three.js license. Standalone file navigation remains unverified. All packed runs used HTTP.
