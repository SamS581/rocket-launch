# Kestrel 3D

From the repository root run `python3 -m http.server 8124`, then open http://localhost:8124/walk/ in a WebGL 2 browser. Keep the parent media directory. The original illustrated version stays available at ../story.html#story.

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
- Current limitations include static shadows, approximate body clearance on the scripted boarding path, stylized figures, a limited corridor and a simulated window view. The terminal and bridge support WASD. Transport, lift, boarding and flight are guided.

## Integrated route

Start at /story.html. The WebGL route follows a single camera through the campus, shuttle, lift, bridge and cabin. [Source comparisons](REFERENCES.md) describe the original environment. On the causeway, turn left to see the crew passenger respond. The spoken link uses generated performances, light stereo positioning and synthesized ambience. Captions are scripted. Passenger and cabin figures have separate bodies and animated helmets. Milo is already seated in each location. There is no full-body walking animation between them.

The left display calls Milo and turns toward him. Drag back to the center, then tap the central display or choose **Snug. I’m ready** to begin the fictional countdown. The right display looks toward the window. The color bars, waveform and phase labels are decorative. The clock follows animation time, which can run slowly on heavily loaded software renderers.

![Milo](../evidence/companion.jpg)
![Orbit](../evidence/orbit3d.jpg)

## Shared edition and next steps

Build from this folder with `npm ci && sh build.sh && python3 bundle.py`. When the story changes, also run `python3 pack.py` from the repository root. The distribution embeds the 3D scene in an iframe and shares the parent page's MP3s. The illustrated mode uses the #story fragment.

With the root server on port 8124, run `python3 verify.py --packed` for the full shared route, `python3 verify.py` for source, and `python3 entry_test.py` to exercise startup, playback and switching back to story mode. Use `python3 campus_test.py` for the shorter source pilot. Timing-dependent screenshots vary.

![Closed rear liner](../evidence/closed.jpg)

The software profile uses diffuse shading, basic shadows and a 600-pixel width cap. Hardware rendering uses a standard material and a 1440-pixel cap. Timings include captured frames and test activity. No dedicated GPU or phone measurements.

Continue with rigged figures that transfer between locations, closer contact shadows, more natural terrain and a dedicated hardware benchmark. Keep the original voice provenance in the parent README. Validate profile changes against both seated sightlines and early translated screenshots.

## Earlier campus build at 890ecf9

The packed run in headless Chromium using SwiftShader completed departure, shuttle, crew reply, lift, bridge movement, boarding, looking back, center-screen click, countdown, orbit, radio and replay. Measured mean requestAnimationFrame frequency was 8.44 callbacks/s over the test with a 600 × 375 drawing buffer at 960 × 600. This is visibly slow software rendering. The test does not establish headset comfort or real-time performance on consumer hardware. Separate tests verified that both the server entry and packed entry advanced their first audio clip and reopened story mode. Voice intelligibility and physical file opening remain unverified. The lift vista has a visible boundary where the ground mesh ends. Distant scenery is a generated cylindrical background.

## Boarding material and suit pass

See the [matched views and performance data](../evidence/study/README.md). The printed atlas, seat trim, hatch layers and deck are in outfitting.js. The [CC0 metal maps](materials/README.md) are built into the shared file by bundle.py. Rebuild it whenever texture content changes. The high profile uses 2048-square filtered directional shadows. Software rendering uses a 1024-square basic map and omits the normals on small pale surfaces. Both use roughness and normal detail on blue painted metal.

The cabin crewmate in suit.js uses shaped fabric cross sections, individual finger meshes, a procedural sleeve badge and separately moving upper body and helmet. The interior reflection is an artistic cube map based on the cabin's light fixtures. It cannot reflect arbitrary objects. The shuttle retains its simpler seated body. The crew member does not walk between seats. No new voice or third-party character data was used.

Use `python3 visual_test.py` for the fixed eye-height study and `python3 verify.py --packed` for actual interaction. The former is a rendering control. Only the latter follows the continuous journey.

### Packed playback result for 45494f4

The shared file passed `python3 verify.py --packed` over local HTTP in headless Chromium with SwiftShader. A 960 × 600 viewport used the automatic software profile at a 600 × 375 drawing buffer. Across the interactive route and captures it averaged 10.08 animation callbacks/s. The test reached orbit, exchanged a final reply and returned to the space center on replay. See [the actual seated view](../evidence/seated.jpg), [left turn](../evidence/companion.jpg), [rear check](../evidence/closed.jpg) and [orbit](../evidence/orbit3d.jpg). These results are from a single run. Do not interpret differences from earlier full-route timings as a controlled speedup.

The fixed-pose high-quality comparison measured a median of 2.73 callbacks/s across five views compared with 4.17 for the earlier source. Both numbers come from the same software GPU at 960 × 600. This remains below smooth real-time playback. Next profile draw calls and shader costs on a hardware GPU, improve ambient contact around the shoulder and seat, and animate the gloves and shuttle figure. The current cabin suit has no finger articulation, cloth simulation or facial performance.
