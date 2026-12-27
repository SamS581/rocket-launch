# Columbia at liftoff

[Play from the root](../README.md) and follow the exhibit to Boarding Columbia. After the White Room crossing the camera enters the Smithsonian interior scan. Keep watching as the view turns toward a side window. Drag to look, tap or press Escape to pause. The menu includes Mute sound and Start again. Space skips to the historical photographs.

| Earlier lighting trial | Revised seat view |
|---|---|
| ![Trial with bright hotspot](evidence/seatPilot.jpg) | ![Seated](evidence/seated.jpg) |
| ![Trial with little visible Earth](evidence/windowPilot.jpg) | ![Orbital plate](evidence/earthWindow.jpg) |

| Moving past the tower | Daylight |
|---|---|
| ![Departure](evidence/departure.jpg) | ![Light](evidence/daylight.jpg) |

## What the images establish

[NASA's July 16 history](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/) records the 9:32 a.m. EDT liftoff at Kennedy Space Center. The three-frame sequence that follows the cabin scene shows the departure again from outside. The orbital photograph [AS11-36-5298](archive/0-12.jpg) shows weather from later in the mission. The next photographic chapter offers the matching full scan.

The [Smithsonian scan](https://3d.si.edu/object/nasm_A19700102000) records the preserved Columbia cabin. The camera travel, seated viewpoint, environmental lighting, structures passing the window and 20-second compression are original scenic choices. The scan includes museum openings and baked lighting. This is an invented passenger perspective, with no claim that a particular astronaut saw this alignment. It does not reproduce the flight timeline, actual seating, window optics or the spacecraft's operation. The ambient sound is synthesized, with no archival voices. [Source register](ARCHIVE.md)

## Reproduce

Serve the repository root with `python3 -m http.server 8158`. From apollo use Python Playwright with Chromium at /usr/bin/chromium.

* `python passenger_test.py` enters through the root page, advances to boarding and captures the four views. It checks that a pause holds scene time, then resumes, verifies the archive transition and returns to the first chapter.
* `python journey_test.py` follows the self-contained file over localhost through all 22 chapters, including [passenger](evidence/passengerPortable.jpg) and [orbital](evidence/orbitPortable.jpg) captures.
* `python audio_test.py` samples the final mix, including pause, mute and restoration. The result measures browser signal levels only.

Run `python audio_test.py --seat` to compare [the seated mix](evidence/passengerAudio.json) before departure, during the rumble and after the view changes to Earth. The measured increase and fade are digital signal levels, independent of speaker volume.
