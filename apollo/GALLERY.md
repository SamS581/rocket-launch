# White Room light and materials

[![NASA photograph 69HC704](archive/1-21.jpg)](https://www.nasa.gov/image-article/guenter-wendt-apollo-11-crew/)

NASA identifies **69HC704** as crew egress during a preflight demonstration. The photograph informs the appearance of this room. It does not show the July 16 boarding sequence. See the [source register](ARCHIVE.md) for the original image, Smithsonian museum scan and usage credits. The new scenery is original. No additional third-party imagery, voices or music were added.

The rehearsal image shows warm overhead light, a cooler left edge, a dark round face on a pale enclosure, a high curved line, horizontal trim behind the crew, corrugated fabric and red bindings. The exhibit interprets the round face as curved glass. It reflects a snapshot of the opposite wall that stays fixed while the visitor turns. The physical depth of the new trim and ribbed wall recesses is visible when walking toward the opening. The floor uses a soft approximation of light reflected from the overhead strips.

The photograph does not establish the floor finish, exact colors, placement of fixtures or the view through the opening. The room is still empty. The canvas surround and steps frame a separate view of the Smithsonian scan. The black opening and change of scale remain visible at the cinematic transition. All fittings are static scenery.

## Walking through the portable build

| View | ca81d41 | Revised |
| --- | --- | --- |
| Entering | ![Earlier approach](evidence/bayOldGallery.jpg) | ![Revised approach](evidence/bayNewGallery.jpg) |
| Center | ![Earlier center](evidence/bayOldRoom.jpg) | ![Revised center](evidence/bayNewRoom.jpg) |
| Looking left | ![Earlier cabinet](evidence/bayOldCabinet.jpg) | ![Reflecting glass](evidence/bayNewCabinet.jpg) |
| Looking right | ![Earlier stand](evidence/bayOldStand.jpg) | ![Revised stand](evidence/bayNewStand.jpg) |
| At the opening | ![Earlier opening](evidence/bayOldRim.jpg) | ![Revised opening](evidence/bayNewRim.jpg) |

Serve the repository root on port 8158. Run from apollo with Python Playwright and Chromium installed.

    git show ca81d41:Apollo11.html > ../galleryPrevious.html
    python white_room_test.py bayOld galleryPrevious.html
    python white_room_test.py bayNew
    python immersion_test.py
    python journey_test.py

Both 1100 × 760 runs used the same W thresholds and mouse drags. The eye stayed at X 0 and Y 1.590. Z was 3.068 before and 3.177 after on entry, 0.116 and 0.208 for the central and side views, and −1.630 and −1.627 at the opening. Keyboard release differed by up to 0.109 scene units. The glass uses a single reflection probe, so it cannot reproduce exact close-up parallax.

The portable Chromium run passed the walk into the seated cabin, all 22 chapters, restart and the phone-width lunar shortcut. The interface test checked the [temporary cue](evidence/cue.jpg), [unobstructed view](evidence/quiet.jpg), [menu](evidence/options.jpg) and [phone-width options](evidence/phoneOptions.jpg). Testing used SwiftShader over localhost. Direct file opening and physical mobile devices remain unverified.
