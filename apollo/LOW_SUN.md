# Low sunlight across the lunar plain

From Near, follow the low ridge across the upper third. Walk to Beyond and the interruption in the ridge opens into a shallow hollow. Turn at Rim to see the quieter ground between banks. The earlier terrain had a broad pale gap and isolated high points. The [steeper trial](evidence/SunNewOuter.jpg) closed that gap but produced a heavy, angular wall. The selected version spreads the inside slope, lowers the crest and softens the darkest patches. Some shadow islands still look abrupt, distant slopes lose texture and the figure remains stylized.

[AS11-40-5875](archive/AS11-40-5875.jpg) informed the low skyline and [AS11-40-5952](archive/AS11-40-5952.jpg) the patchy relief in grazing light. Photographs courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Archive credits](ARCHIVE.md) · [JSC terms](https://eol.jsc.nasa.gov/FAQ/#terms) · [NASA guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). Existing frames served as visual references only. The nine new depressions, their scale, orientation, depth, and lighting are artistic estimates. No surveyed positions or new photographic assets.

## Browser captures

Chromium at 1100 × 760 through the root index and Moon link. Same exposure and turn inputs. Plain, Near, Flag and Field match the logged eye positions. Beyond and the four outer headings are approximate. Walking stopped up to 0.16 scene units apart horizontally, and the changed ground raised the eye up to 0.173 units. Compare [baseline positions](evidence/SunOld.log) and [selected positions](evidence/LowSun.log).

| View | 5db5392 | Selected |
|---|---|---|
| Plain | ![Earlier Plain](evidence/SunOldPlain.jpg) | ![Selected Plain](evidence/LowSunPlain.jpg) |
| Near | ![Earlier Near](evidence/SunOldNear.jpg) | ![Selected Near](evidence/LowSunNear.jpg) |
| Beyond | ![Earlier Beyond](evidence/SunOldBeyond.jpg) | ![Selected Beyond](evidence/LowSunBeyond.jpg) |
| Outer | ![Earlier Outer](evidence/SunOldOuter.jpg) | ![Selected Outer](evidence/LowSunOuter.jpg) |
| Rim | ![Earlier Rim](evidence/SunOldRim.jpg) | ![Selected Rim](evidence/LowSunRim.jpg) |
| East | ![Earlier East](evidence/SunOldEast.jpg) | ![Selected East](evidence/LowSunEast.jpg) |
| South | ![Earlier South](evidence/SunOldSouth.jpg) | ![Selected South](evidence/LowSunSouth.jpg) |
| Flag | ![Earlier Flag](evidence/SunOldFlag.jpg) | ![Selected Flag](evidence/LowSunFlag.jpg) |
| Field | ![Earlier Field](evidence/SunOldField.jpg) | ![Selected Field](evidence/LowSunField.jpg) |

## Reproduce

Serve the repository root on localhost port 8158. From apollo run the following.

```sh
blender -b -t 2 --python-exit-code 1 -P apron_bake.py
sh sunlight.sh
sh build.sh
python skyline_test.py Repeat index.html
```

Blender bakes the slopes and sunlight into the existing grid and visibility texture. The JPEG grew from 892,167 to 1,151,609 bytes. Plain to Near took ten draws in 3.733 seconds before and 3.386 after on SwiftShader (2.68 and 2.95 draws/s). Both walks were choppy. A single short sample per build cannot establish a performance gain. Hardware GPU performance, physical phones and direct file URLs remain untested.

The packed HTML served over localhost passed [offline playback through all 22 chapters, restart and return to the Moon](evidence/LowSunReplay.log). The immersion and accessibility scripts also passed their automated checks.
