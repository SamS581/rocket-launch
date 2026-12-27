# Looking out of Eagle

During **Sea of Tranquility**, drag to look around or use the arrow keys. Hold A or D to shift sideways. Escape pauses the scene. Space advances to the landing photograph. For a quick visit, open Moon walk from the menu and use Back three times.

## Reference and reconstruction

[NASA AS11-36-5390](archive/0-15.jpg) shows Aldrin in Eagle during the crossing. The copy here matched the file linked by [NASA's July 16 history](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) byte for byte. The bright triangular window, gray surrounds, fabric and metal trim informed this original scenery. The arrangement, scale, lighting and static markings are artistic interpretations. The scene represents the forward area only. The camera can lean and look around. The cabin has no working instruments.

The 23-second sequence uses a moving perspective over the same relief used for the walk, with separate foreground geometry for parallax. Camera motion and timing are invented. The scene ends with [NASA AS11-37-5475](archive/2-22.jpg), the historic view after landing. The change to a still photograph is a deliberate cut. The historical shadow and the positions of the actual craters are not reproduced.

The walk uses irregular ground heights in place of the earlier periodic ripples. Foot height and rock placement sample the same field. Soil grain still incorporates the contrast patch from NASA AS11-40-5878. See the [archive register](ARCHIVE.md) for the underlying photographs, NASA educational usage and the processing of the soil sample. No new third-party media, people or recordings were added.

## Browser evidence

| c09a205 | Revised |
| --- | --- |
| ![Earlier exterior shot](evidence/beforeEagleWindow.jpg) | ![View through Eagle](evidence/descent.jpg) |
| ![Earlier soil](evidence/beforeEagleDust.jpg) | ![Revised relief at the tracks](evidence/dust.jpg) |

The approach comparison shows different camera compositions. The bootprint pair uses the same ground viewpoint with height following the relief.

| Inside Eagle | Looking across the cabin |
| --- | --- |
| ![Wide frame](evidence/windowWide.jpg) | ![Turn](evidence/windowTurn.jpg) |
| ![Sideways lean](evidence/windowLean.jpg) | ![Approaching the plain](evidence/windowLow.jpg) |
| ![On foot](evidence/flag.jpg) | ![Moved sideways](evidence/translated.jpg) |

## Repeat

Serve the repository root on port 8158. From apollo, run each test separately with Python Playwright and Chromium installed.

    python window_test.py
    python verify.py Apollo11.html#moon
    python movement_test.py
    python journey_test.py

The tests use the portable edition over localhost. The journey run visited all 22 chapters through splashdown, returned to breakfast and jumped to the Moon in a phone-sized viewport. Direct local-file loading, physical phones and GPU performance remain unverified.

The fresh window run passed pause and resume, both lean directions, automatic handoff to the historic photograph, walking, returning to the cabin, dragging to look and skipping with Space. The [separate walking sample](evidence/movement.json) measured 14 frames in 3.865 seconds at 880 × 676 under SwiftShader, or 3.62 renders per second. That is visibly choppy. The short sample does not establish acceleration or hardware performance.
