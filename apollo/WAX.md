# Light across the preparation room

Watch the doorway reflection move toward the visitor between Start and Door. Look beside the trolley in Second and behind the chair in Seated for the other changes. The visitor can turn away from the opening and see the darker floor beneath the furniture.

NASA Kennedy Space Center photograph [69PC-365](https://images.nasa.gov/details/69pc-365), July 3, 1969, shows pale vertical panels, dark seams and a dark brown floor beside the light upholstery. The [archive register](ARCHIVE.md#preparation-room-wall-material) records the existing wall sample and [NASA educational media terms](https://www.nasa.gov/nasa-brand-center/images-and-media/). No new photographs, likenesses or recordings were imported. The amount of gloss, room proportions, lighting, sightline to the van and furniture placement are interpretations. The photograph does not establish a direct connection to the exterior.

The earlier floor used four heights of rectangular chair and trolley estimates. The new bake samples triangles from the furnished room and anonymous sitter in 18 horizontal layers, using existing Blender light values for the furniture. An embedded grayscale map stores the softened slices. The floor shader samples these along the reflected view direction, attenuating light from the opening and ceiling. Panel shading now varies behind the chair backs, beneath rails and along the ceiling.

[Rejected first pass](evidence/WaxPassStart.jpg) showed repeated bands under the boots. Increasing the blur with height reduced this artifact. The final reflections are soft approximations and do not follow the sitter's slight head motion. Straight furniture rows, the figure's face and the symmetric light pattern still look staged.

## Matched browser captures

Chromium, 1100 × 760, unchanged camera and exposure settings. Direct JPEG screenshots from close_seat_test.py with the interaction cue hidden. All three eye positions match to the recorded precision after keyboard movement and mouse turns. [Baseline log](evidence/DrapeBase.log) · [Selected log](evidence/WaxBay.log)

| View | 52dd891 | Selected |
|---|---|---|
| Start | ![Earlier Start](evidence/DrapeBaseStart.jpg) | ![Selected Start](evidence/WaxBayStart.jpg) |
| Door | ![Earlier Door](evidence/DrapeBaseDoor.jpg) | ![Selected Door](evidence/WaxBayDoor.jpg) |
| Chair | ![Earlier Chair](evidence/DrapeBaseChair.jpg) | ![Selected Chair](evidence/WaxBayChair.jpg) |
| Second | ![Earlier Second](evidence/DrapeBaseSecond.jpg) | ![Selected Second](evidence/WaxBaySecond.jpg) |
| Seated | ![Earlier Seated](evidence/DrapeBaseSeated.jpg) | ![Selected Seated](evidence/WaxBaySeated.jpg) |
| Sleeve | ![Earlier Sleeve](evidence/DrapeBaseSleeve.jpg) | ![Selected Sleeve](evidence/WaxBaySleeve.jpg) |

The 880 × 608 moving canvas recorded 11 draws in 8.57 s before and 7.75 s after on SwiftShader. Both are very slow. A single short walk cannot establish a speedup. The new map adds 98,688 bytes of source and the shader can sample up to 18 extra times per visible floor pixel. No hardware GPU or physical phone measurement.

## Reproduce

From apollo with the repository root served at localhost port 8158, use the existing walk dependencies, Python with Pillow and Playwright, and Chromium. For the baseline, run the last line against 52dd891 with a different prefix.

```sh
sh wax_bake.sh
sh build.sh
python close_seat_test.py Repeat index.html
```

The portable build served over localhost passed journey_test.py --offline through 22 chapters, restart and return to the Moon. immersion_test.py and accessible_test.py passed the cue, menu, keyboard, touch, zoom and reduced motion checks. Opening directly from disk was untested.
