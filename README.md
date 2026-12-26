# Kestrel • First flight

[Save Kestrel-3D.html](https://raw.githubusercontent.com/SamS581/rocket-launch/main/Kestrel-3D.html) with Save Link As. This single file contains a fictional first-person civilian spaceflight, its WebGL scene, synthetic radio performances, illustrated fallback and the Three.js license. The tested route uses HTTP. Direct file navigation is blocked by the managed test browser.

## Play

Run `python3 -m http.server 8124` from the extracted repository and open [the source entry](http://localhost:8124/index.html) or [the shared build](http://localhost:8124/Kestrel-3D.html). A WebGL 2 browser starts inside the terminal.

1. Check in and select **Walk out**. Drag to look and use WASD for free movement along the marked corridor. The mint action or E advances the guided sections.
2. Take the right seat and talk to Milo. At the pier, step outside. The glass lift meets the access bridge.
3. Walk to the hatch or select **Join crew**. Climb aboard and answer Milo using the center display or the reply button. Let the compressed flight play, then call control from orbit.

[Compare the same five boarding views before and after the material pass](evidence/study/README.md) · [Texture sources and licenses](walk/materials/README.md)

![Revised boarding threshold](evidence/study/after/threshold.jpg)
![Seated crew detail](evidence/study/after/crew.jpg)

![Departure](evidence/terminal.jpg)
![Shuttle](evidence/rider.jpg)
![Tower](evidence/tower.jpg)
![Cabin](evidence/seated.jpg)

The 3D journey runs in one scene from terminal to orbit. It combines free movement, scripted passenger paths and a theatrical change of scenery through the cabin window. The figures and landscape are stylized. There is no vehicle dynamics or real flight system. [Rendered reference study](walk/REFERENCES.md) · [Build, verification and limitations](walk/README.md)

## Illustrated fallback

Choose **Story mode** in the top right or open [the dedicated illustrated edition](https://raw.githubusercontent.com/SamS581/rocket-launch/main/Kestrel.html). Browsers without WebGL 2 start on the illustrated route. On this route the mint buttons advance the story. Drag to pan the illustrations. Pause and sound controls are in the header.

## Scope and provenance

- NASA's [Crew-1 departure report](https://www.nasa.gov/blogs/crew-1/2020/11/15/astronauts-are-on-their-way-to-launch-pad-39a/) documents walkout, white cars and a 20-minute ride. The 3D route uses a short guided shuttle ride, while the illustrated edition uses one stop.
- NASA's [Crew-8 pad report](https://www.nasa.gov/blogs/commercialcrew/2024/03/03/nasas-spacex-crew-8-flight-crew-arrive-at-launch-site-2/) documents the tower elevator, air-conditioned arm and White Room sequence. Factual references only. No NASA photography, audio, branding or third-party vehicle assets included.
- Original AI-generated scene sheets created with OpenAI image generation. Each 1536 × 1024 sheet contains four 768 × 512 illustrations. All architecture, proportions, costumes, seats, windows, displays, sunlight and views are artistic approximations. No surveyed geometry or validated vehicle model. These illustrations are used only by story mode.
- Original English script and synthetic performances generated with OpenAI Sound VoiceCaster (crew and control), split and radio-filtered with FFmpeg. Web Audio synthesizes cues and ambient noise. No real astronaut voices, authentic radio recordings or operational instructions. No third-party media license or endorsement claimed. No blanket reuse license granted here.
- Communications are scripted. Timings are theatrical, without physics or flight controls.


For an illustrated regression test, serve the repository on port 8123 and run `python3 test.py Kestrel.html`. See the walk directory for the full-journey tests.
