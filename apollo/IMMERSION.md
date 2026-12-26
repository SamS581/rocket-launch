# Watching and walking

The opening photograph offers Begin and Options. Use **Space** to move on, **Escape** to open or dismiss options, or tap the scene once. On touchscreens, hold a finger still to walk and drag to look around. On a keyboard, walk with WASD and change views with **V** in Columbia and on the lunar surface. The menu contains the photograph comparison, reset and chapter actions where available.

| Brief entry cue | Same camera after fade |
|---|---|
| ![Brief cue](evidence/cue.jpg) | ![Unobstructed surface](evidence/quiet.jpg) |

The cue has no backdrop and vanishes automatically. The timeline, title bar and navigation strip are removed. An off-screen Open options button becomes visible on keyboard focus. The modal pauses the drive and descent, with original archive captions remaining part of the still-photo chapters.

| Options on request | Narrow viewport |
|---|---|
| ![Desktop pause](evidence/options.jpg) | ![Narrow pause](evidence/phoneOptions.jpg) |

## Checks

Serve the repository root on port 8158. Run these from apollo with Python Playwright and /usr/bin/chromium.

* `python immersion_test.py` checks the cue, waits for zero opacity, tests for visible controls, opens the dialog with a click, dismisses it with Escape and uses V and Space. It repeats the menu check at 390 × 844. This is a desktop viewport test.
* `python journey_test.py` drives the portable HTML over localhost from the first photograph through splashdown, replay and a jump to the Moon. The walking segments use real W input. The road and descent advance on their own.
* `python ride_test.py` turns toward the divider and tests skipping and restarting the ride.
* `python ride_benchmark.py` opens the root entry. It counts updates to cinematic progress after renderer submissions. [The sample](evidence/ride.json) measures software rendering on the shared host. It is neither display timing nor a prediction of hardware performance.
* `python verify.py Apollo11.html#moon` checks lateral parallax, viewpoint changes and the archival comparison. `python tracks_test.py` returns to a matching downward view after walking.
