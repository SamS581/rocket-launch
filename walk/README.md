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
