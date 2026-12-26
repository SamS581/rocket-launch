# Kestrel • First flight

## Walk aboard in 3D

**Shared edition** — [save Kestrel-3D.html](https://raw.githubusercontent.com/SamS581/rocket-launch/main/Kestrel-3D.html) with Save Link As. It contains the story, 3D route, Three.js license and audio in one file. Open in a WebGL 2 browser or serve it as /Kestrel-3D.html using the command below. Direct file navigation could not be tested under the managed browser policy. Select **3D bridge** at the elevator to switch modes. There is a page transition at this point.


Serve the extracted repository over HTTP and open [the local entry point](http://localhost:8124/index.html) after running `python3 -m http.server 8124`. Select **3D bridge** immediately, or choose **Begin journey** and switch to the 3D bridge when the elevator arrives. **Step out** continues the illustrated route. The downloadable Kestrel.html remains entirely illustrated.

[3D controls, evidence and build notes](walk/README.md)

![Access bridge in Chromium](evidence/walk.jpg)

An interactive, first-person illustrated story about a fictional civilian crew.

**Illustrated fallback** — [download Kestrel.html](https://raw.githubusercontent.com/SamS581/rocket-launch/main/Kestrel.html) using Save Link As. The file embeds all images, sound and scripts. Open the saved file in a browser that permits local pages. For the tested HTTP route, serve its folder with the command below and visit http://localhost:8123/Kestrel.html.

**Source version** — Download the repository ZIP, extract it, run `python3 -m http.server 8123` in the extracted folder and open http://localhost:8123/index.html. No account, runtime dependencies or network assets. Share the ZIP or serve the same files on a static web host.

Start with sound on. Drag over the scene to pan within the available crop, especially on phones. Use the mint buttons to move or respond. After confirming your harness, let the 10-second countdown and two compressed ascent segments play. Pause or mute at any time during flight. The final radio exchange offers a replay.

![Crew transport screenshot](evidence/2.jpg)
![Cabin screenshot](evidence/7.jpg)
![Ascent screenshot](evidence/ascent.jpg)
![Orbit screenshot](evidence/orbit.jpg)

## Scope and provenance

- NASA's [Crew-1 departure report](https://www.nasa.gov/blogs/crew-1/2020/11/15/astronauts-are-on-their-way-to-launch-pad-39a/) documents walkout, white cars and a 20-minute ride. Here a single stop represents the ride.
- NASA's [Crew-8 pad report](https://www.nasa.gov/blogs/commercialcrew/2024/03/03/nasas-spacex-crew-8-flight-crew-arrive-at-launch-site-2/) documents the tower elevator, air-conditioned arm and White Room sequence. Factual references only. No NASA photography, audio, branding or third-party vehicle assets included.
- Original AI-generated scene sheets created with OpenAI image generation. Each 1536 × 1024 sheet contains four 768 × 512 illustrations. All architecture, proportions, costumes, seats, windows, displays, sunlight and views are artistic approximations. No surveyed geometry or validated vehicle model. This is a sequence of still perspectives with cuts, not continuous 3D travel.
- Original English script and synthetic performances generated with OpenAI Sound VoiceCaster (crew and control), split and radio-filtered with FFmpeg. Web Audio synthesizes cues and ambient noise. No real astronaut voices, authentic radio recordings or operational instructions. No third-party media license or endorsement claimed. No blanket reuse license granted here.
- Communications are scripted. Timings are theatrical, without physics or flight controls.

## Verification and continuation

With the server running as above, install Python Playwright and Chromium at /usr/bin/chromium, then run `python test.py`. This drives Chromium through the public entry point, writes screenshots into evidence/, checks pause, mute and replay, and measures requestAnimationFrame cadence through the end of ascent. This measures UI callbacks, not 3D rendering throughput. Local file navigation is blocked by the test browser's administrator policy.

Scene order, sound routing and timing live in journey.js. Edit the steps array and keep the automated sequence assertions in sync. Run `python3 pack.py` to regenerate the standalone page and `python3 test.py Kestrel.html` to test it. The sky is an approximate CSS ellipse fitted to the illustrated window. The ascent uses a color gradient and camera vibration. Reduced-motion preferences suppress vibration and scene fades. Next replace the still car view with a spatial road scene, verify the voice performances word for word, and test on physical phones. Recheck screenshots and timings after each change.

### Recorded run

Headless Chromium over localhost, 1280 × 800. The initial index.html run averaged 60.00 animation callbacks/s. The packaged Kestrel.html run averaged 59.97 callbacks/s from resumed countdown to orbit. Both completed replay. The packaged run also exercised dragging at 390 × 844. Audio playback time advanced for each of the first eight dialogue scenes. The test does not assess speech clarity, transcription fidelity, mobile hardware performance or local-file security policy.
