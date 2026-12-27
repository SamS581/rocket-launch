# Looking out over the Cape

In **Above the Cape**, let the lift reach the walkway. Walk forward a few steps, then drag sideways and slightly down. The gate opens onto the same scene you saw through the mesh.

## NASA visual evidence

[July 16 retrospective](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) · [S69-39961](archive/0-6.jpg) · [S69-39959](archive/0-7.jpg)

These NASA photographs taken from the tower during liftoff show pale hardstanding, darker ground, curved roads, water and a distant low horizon. See the [individual NASA credits and source files](ARCHIVE.md) and [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). Both are existing exhibit photographs. No new third-party material was added. NASA has not endorsed the exhibit.

The outside view is original artwork. The marsh texture, shoreline, road bends, low buildings, lights and their painted shadows are illustrative. Distances and height are compressed. The photographs were taken later in the morning from another viewpoint. They cannot establish the view through the lift, the dawn colors, or the bearings of these waterways. The apparent sunrise reflection follows the viewing angle.

## First-person comparisons

| Walking view | 5aaa82e | Revised |
| --- | --- | --- |
| Ahead | ![Previous walkway](evidence/capeOldAhead.jpg) | ![Current walkway](evidence/capeNewAhead.jpg) |
| Toward the sun | ![Old palms](evidence/capeOldCoast.jpg) | ![New coastline](evidence/capeNewCoast.jpg) |
| Other side | ![Old opposite bank](evidence/capeOldInland.jpg) | ![New opposite bank](evidence/capeNewInland.jpg) |

Serve the repository root on port 8158. From apollo with Python Playwright and Chromium installed, run

    git show 5aaa82e:Apollo11.html > ../capePrevious.html
    python cape_test.py capeOld capePrevious.html
    python cape_test.py capeNew Apollo11.html
    python journey_test.py

The comparison pauses the lift with Escape, checks that time freezes, resumes and waits for the automatic handoff. Both runs use W to cross the same threshold and identical mouse drags at 1080 × 760. A frame of keyboard release timing can shift the stopping position.

In the captured runs, the landing eye was (0, 1.590, 11.930) in both builds. Walking stopped at Z 9.414 before and 9.440 after, a difference of 0.026 scene units. The images are Chromium software renders of the portable HTML served over localhost. They do not establish performance on a physical mobile device or direct file compatibility.

## During playback

| Lift | Landing | Walk toward the White Room |
| --- | --- | --- |
| ![View through lift mesh](evidence/rising.jpg) | ![At the gate](evidence/landing.jpg) | ![Walkway](evidence/bridge.jpg) |

The portable journey test completed all 22 chapters, return to Before dawn and the phone-width lunar shortcut without browser errors.
