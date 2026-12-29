# Light in the preparation room

[NASA KSC 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows pale wall panels and bright cloth beside much darker gloves, piping and creases. See the [catalog, reuse and date notes](PREPARATION.md). This is a July 3 rehearsal reference. The light placement and exposure are interpretive. The scene retains the existing [Blender material maps](ATELIER.md). No new photographic content was redistributed.

The former furniture bake estimated indirect light from the surface normal and lateral position. The new Blender bake traces weighted directions to the room envelope, checks for intervening furnishings and assigns different light returns to the ceiling, upper and lower walls, door and dark floor. This approximates diffuse bounce with an artist-defined brightness for each patch. The moving sitter uses a simpler normal-dependent fill. The waxed floor reflection now dims in shadow. The directional queries run during asset production only.

| Camera | ff91866 | New bake |
|---|---|---|
| Start | ![Earlier Start](evidence/AnonFinalStart.jpg) | ![New Start](evidence/DiffuseStart.jpg) |
| Second | ![Earlier Second](evidence/AnonFinalSecond.jpg) | ![New Second](evidence/DiffuseSecond.jpg) |
| Seated | ![Earlier Seated](evidence/AnonFinalSeated.jpg) | ![New Seated](evidence/DiffuseSeated.jpg) |
| Sleeve | ![Earlier Sleeve](evidence/AnonFinalSleeve.jpg) | ![New Sleeve](evidence/DiffuseSleeve.jpg) |
| Chair | ![Earlier Chair](evidence/AnonFinalChair.jpg) | ![New Chair](evidence/DiffuseChair.jpg) |
| Door | ![Earlier Door](evidence/AnonFinalDoor.jpg) | ![New Door](evidence/DiffuseDoor.jpg) |

## Browser checks

Serve the repository root on localhost port 8158. From apollo run

```sh
sh bake_studio.sh
sh build.sh
python close_seat_test.py Diffuse index.html
```

Chromium, SwiftShader, 1100 × 760 viewport with 880 × 608 drawing buffer. The first four views in capture order match their prior coordinates at three decimal places. The last two differ by 0.001 along Z. On the seated view the 550 × 490 region at (140,230) increased from 0.511 to 0.592 mean grayscale in ImageMagick. Pixels above 98% rose from zero to 0.27%. Folds are still distinct, though some highlights approach white.

The forward walk measured 11 draws in 6.10 seconds (1.80/s), previously 11 in 8.49 (1.30/s). Both are slow software runs and single samples with scheduler noise. No hardware GPU, physical phone or direct file opening test. The repeated chairs, smooth face, simplified glove shapes, glass reflections and pronounced floor shadow pools still look artificial.

The portable pack served over loopback passed journey_test.py --offline across all 22 chapters after initial load, restart and the phone-width lunar jump. immersion_test.py and accessible_test.py passed cue fading, menu dismissal, touch, zoom and reduced motion.
