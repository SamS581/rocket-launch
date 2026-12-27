# From the steps to the transfer van

At the top of the steps the earlier view lost most of the screened enclosure behind the van. At the curb, the lower wall and asphalt read as one dark band. The revised scene uses a recessed physical grid, projecting canopy seams, deeper window reveals and cool side light to separate those layers. The canopy now slopes toward the apron. White rails descend alongside the visitor, with collars at their bases. A sign, pavement joints and step shadows give the walk a clearer sense of scale.

| Portable Chromium view | 50f187a | Revised |
|---|---|---|
| Top of steps | ![Previous steps](evidence/bayOldSteps.jpg) | ![Revised steps](evidence/bayRevSteps.jpg) |
| Pavement | ![Previous concrete](evidence/bayOldPavement.jpg) | ![Screen, curb and concrete](evidence/bayRevPavement.jpg) |
| Entering the van | ![Earlier entry](evidence/bayOldEntry.jpg) | ![Entry continuity](evidence/bayRevEntry.jpg) |

## Evidence and reconstruction

* NASA Kennedy Space Center [KSC-69P-558](https://images.nasa.gov/details/KSC-69P-558) · [Rehearsal photograph](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg). The screened strip, inclined canopy, rows of windows, wall divisions and painted pavement lines are visible here.
* NASA [S69-39956](archive/0-4.jpg) · [July 16 walkout](https://www.nasa.gov/history/50-years-ago-the-journey-to-the-moon-begins/). The light rails, broad yellow stripe, back of the diamond sign and dark blue surroundings informed the color and contrast. See [credits](ARCHIVE.md) and [reference permissions](PREPARATION.md).

The new scenery is original. The two photographs show different occasions and angles. The exhibit compresses the walk and estimates colors, spacing, sign position, paving texture and lighting. Ambient shadows under the parked van and steps are painted mathematically into the ground material. The grid can shimmer at a distance and the walkway in these captures omits the crowd visible in the photographs. See the [later stand-in study](WITNESSES.md). The van interior is unchanged.

## Playback check

Serve the repository root on port 8158. In a disposable checkout from apollo with Playwright and /usr/bin/chromium run

```sh
git show 50f187a:Apollo11.html > ../exitOld.html
python coach_test.py bayOld exitOld.html
python coach_test.py bayRev
python journey_test.py
python immersion_test.py
```

Both portable localhost runs walked forward using W, turned inside the van and reached the moving ride without reported page or console errors. Camera z positions were 7.311, 4.795 and 2.733 before and 7.353, 4.837 and 2.775 after. Eye heights were 2.100, 1.590 and 1.590 in exhibit coordinates. Keyboard timing accounts for the small difference between pairs. These captures do not measure performance.

The complete chapter regression passed through splashdown, replay and the phone-width Moon shortcut. The interface test passed cue fade, hidden buttons, options, Escape and resume. Direct file loading and physical mobile devices were not tested.
