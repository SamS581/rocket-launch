# A shared lighting pass for the preparation room

[Rehearsal photograph, NASA Kennedy Space Center 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) · [Photographic provenance](PREPARATION.md) · [Existing wall material](ATELIER.md)

Look at the dark piping, compressed upholstery, soft pale arms and contrast between the clothing and gloves in the July 3 rehearsal photograph. The lighting study interprets those cues across the two rows of the July 16 exhibit. Camera positions, fill light, chair shapes, surface gloss and trolley placement are estimates. The seated character is still the [original fictional sculpt](SITTER.md).

| Eye-height view | 87ac737 | Revised |
|---|---|---|
| Aisle | ![Prior aisle](evidence/irradianceBeforeStart.jpg) | ![Revised aisle](evidence/irradianceFinalStart.jpg) |
| Near chair | ![Prior chair](evidence/irradianceBeforeChair.jpg) | ![Revised chair](evidence/irradianceFinalChair.jpg) |
| After walking | ![Prior trolley and occupant](evidence/irradianceBeforeSecond.jpg) | ![Revised trolley and occupant](evidence/irradianceFinalSecond.jpg) |
| Toward doorway | ![Prior exit](evidence/irradianceBeforeDoor.jpg) | ![Revised exit](evidence/irradianceFinalDoor.jpg) |

## Scan assessment

The Smithsonian [A19730040000 item record](https://3d.si.edu/object/nasm_A19730040000) labels the 3D package **Usage Conditions Apply**. The [Voyager manifest](https://3d-api.si.edu/content/document/d8c63ba6-4ebc-11ea-b77f-2e728ce88125/document.json) led to a working GLB download. The combined file was a 5,274,368-byte Draco-compressed glTF. The [museum terms](https://www.si.edu/termsofuse) and object notice did not establish permission to redistribute an adapted scan in this public repository. No geometry, textures or imagery from that package are included.

The [NASA 3D Resources catalog](https://github.com/nasa/NASA-3D-Resources/tree/11ebb4ee043715aefbba6aeec8a61746fad67fa7/3D%20Models) includes Helmet and Astronaut Glove assets. Their previews showed simplified forms and did not establish a historically matched, detailed Apollo 11 clothing scan. Neither was imported. No new external imagery or audio ships in this change.

## Rebuild

With the existing web dependencies, Node and Blender 4.3.2 installed, run from apollo. The committed bake is sufficient for normal use.

```sh
sh bake_studio.sh
sh build.sh
python atelier_test.py control 'index.html?plainFurniture'
python atelier_test.py revised index.html
```

Serve the repository root on localhost port 8158 for the Chromium tests. Regenerate the bake after changes to the chairs, carts, figure or their vertex ordering.

## Light, surface and geometry

The chairs and trolley props share a visibility calculation with the actual seated meshes in the preparation room. The Blender script builds a spatial index of the triangles and samples hemisphere visibility at each furniture vertex. Three banks of area samples represent the two ceiling lamps and a rear fill, with additional light from the doorway. The fill is an artistic approximation. The seated figure affects shadows but keeps its own earlier shading and motion. The room walls and floor retain their [previous Cycles maps](ATELIER.md).

The two rows use separate indexed batches, eliminating separate draw calls for individual fabric colors. The bake is 236,306 bytes of embedded JavaScript, including base64 encoding. The live shader adds view-dependent grazing highlights, surface grain and broad reflections. The transparent helmet reflects a simplified light pattern and doorway. These approximations cannot reflect people or changes to the room. Rounded arm panels, curved footrests and trim suggest the upholstered edges. The chair backs and carts still repeat. Some seams and shadow transitions remain visibly synthetic, especially near the extremities of the curved panels.

## Walking checks

The Chromium software WebGL runs started at (0, 2.100, 13.930) and ended at (0, 2.100, 11.868). Both used the same camera drags, W key and 1100 × 760 viewport with an 880 × 608 resting canvas. Each run counted 11 scene draws.

| Build | Seconds | Draws per second |
|---|---:|---:|
| Previous source | 4.939 | 2.23 |
| Revised furniture | 5.213 | 2.11 |
| Previous furniture selected during the trial | 4.851 | 2.27 |

The revised traversal took about 6% longer than the previous source in these single short runs. Software rendering remains slow. There is no demonstrated performance gain or hardware GPU measurement. Use the plainFurniture query option for the old treatment.

The regenerated portable document passed the offline journey, splashdown restart, phone-width Moon jump, immersion and accessibility tests. The browser loaded it over localhost before disconnecting. Direct file opening and physical mobile devices were not tested.
