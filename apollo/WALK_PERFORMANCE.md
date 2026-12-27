# Lunar walking performance

The same Chromium software renderer drew both portable editions on localhost. The viewport was 1040 × 800 with an 880 × 676 drawing buffer. Both retained the same camera, rocks, lighting, shadow resolution, suit silhouette, normal mapping, NASA soil samples and trilinear filtering.

## Diagnosis

At the initial flag view, forcing redraws on 7e7c3a5 gave these short samples. Each row omits just the named layer from the color pass. Costs interact, so the rows cannot be added together.

| Omitted | ms per frame | Submitted triangles |
| --- | ---: | ---: |
| None | 347 | 232460 |
| Terrain | 89 | 179212 |
| Eagle | 298 | 190412 |
| Stones | 284 | 182380 |
| Suit | 299 | 151776 |

The ground was the largest cost. The tread texture now stores two signed slopes next to luminance, replacing five filtered lookups per fragment with one. Walking updates the local patch, including slopes. Software renderers convert the dust image to linear color once on load. Both operations introduce small 8-bit rounding differences. Material batching also retains shared vertex indices on curved geometry. A separate experiment splitting rocks into many batches added overhead here and was dropped.

## Matched images

| View | 7e7c3a5 | Revised |
| --- | --- | --- |
| Flag | ![](evidence/priorWalkForward.png) | ![](evidence/fastWalkForward.png) |
| Treads | ![](evidence/priorWalkGround.png) | ![](evidence/fastWalkGround.png) |

## Reproduce

Serve the repository root on port 8158. From apollo, use the installed Three and esbuild dependencies in walk, Chromium at /usr/bin/chromium and Python Playwright. Keep browser tests sequential on shared CPUs.

    git show 7e7c3a5:Apollo11.html > ../baseline-local.html
    python walk_compare.py priorWalk baseline-local.html
    python walk_compare.py fastWalk
    python movement_test.py
    python tracks_test.py
    python immersion_test.py
    python audio_test.py
    python journey_test.py
    python profile_walk.py

Keep the temporary baseline out of version control. The last command injects diagnostic visibility changes into a temporary browser bundle only. It runs against the checked-out source. All timing runs use ordinary portable playback and count rendered frames during actual D-key movement. Screenshots are taken separately at fixed viewpoints.

## Measured result

| Run | 14 frames, first walk | 14 frames, repeat | Combined renders/s |
| --- | ---: | ---: | ---: |
| [Earlier build](evidence/priorWalk.json) | 4381 ms | 4109 ms | 3.30 |
| [Revised build](evidence/fastWalk.json) | 3174 ms | 4032 ms | 3.89 |

Throughput rose about 18% in these samples. The first pair covered the same coordinates. The revised repeat began one simulation step earlier and covered the same distance. CPU timing varies widely, and the software walk remains choppy. The previous 3.04 result was a separate run. Hardware graphics, physical phones and direct file opening remain unverified.

ImageMagick normalized RGB RMSE was 0.00214 at the flag and 0.00170 looking down. No obvious silhouette or shadow loss appeared in these two views. They cannot rule out differences elsewhere.

The portable replay traversed all 22 chapters and returned to the opening, then jumped to the surface at phone width. The options dialog accepted Escape, focused Resume and reached sound by Tab. Tap access, fading prompts, keyboard view changes and Space advance passed. [Measured audio](evidence/audio.json) dropped to zero on pause and mute and returned on restore. These checks cover selected interactions only. No screen reader was exercised.

The separate [movement smoke test](evidence/movement.json) measured 3.51 renders/s. It was run without the warm-up and paired captures above.
