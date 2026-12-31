# Preparation room • overhead light and furniture shadows

[NASA Kennedy photograph 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) shows light wall panels, narrow dark joints and a deep brown floor during the July 3 rehearsal. See [historical context](PREPARATION.md). The brighter enclosure and deeper floor take their relative values from that contrast. The room layout, ceiling grid, fixture positions, exposure and reflected color are artistic estimates. No new archive pixels are distributed.

The two overhead diffusers cast broad shadows from the static furniture onto the floor and side panels. A 5 × 9 sample grid per light measures visibility through the existing 18 furniture slices at bake time. The second channel of the contact texture stores that visibility, keeping the same texture lookup count at runtime. The slices stop at 2.35 room units and omit moving people. Expect approximate soft edges and no moving cast shadows. The rear wall uses its previous lighting.

## Matched full frames

The strongest difference is the light falling off behind the chair row. The desk and rear cabinetry change less. Repeated chairs, rigid poses and smooth surfaces remain visible. [Prior camera log](evidence/SoftRoom.log) and [new log](evidence/Diffuser.log) match at four positions. Chromium SwiftShader sampled 1.24–1.64 draws/s during walking versus 1.34–1.55 previously. Load varied between runs. No reliable speed difference or hardware GPU measurement.

| View | 8d72ee5 | New bake |
|---|---|---|
| Start | ![Earlier Start](evidence/SoftRoomStart.jpg) | ![Selected Start](evidence/DiffuserStart.jpg) |
| Row | ![Earlier Row](evidence/SoftRoomRow.jpg) | ![Selected Row](evidence/DiffuserRow.jpg) |
| Seat | ![Earlier Seat](evidence/SoftRoomSeat.jpg) | ![Selected Seat](evidence/DiffuserSeat.jpg) |
| Approach | ![Earlier Approach](evidence/SoftRoomApproach.jpg) | ![Selected Approach](evidence/DiffuserApproach.jpg) |
| Counter | ![Earlier Counter](evidence/SoftRoomCounter.jpg) | ![Selected Counter](evidence/DiffuserCounter.jpg) |
| Return | ![Earlier Return](evidence/SoftRoomReturn.jpg) | ![Selected Return](evidence/DiffuserReturn.jpg) |

## Reproduce from apollo

Serve the repository root on port 8158. The bake uses Python with Pillow and NumPy.

```sh
tmp=$(mktemp -d)
NODE_PATH=../walk/node_modules ../walk/node_modules/.bin/esbuild wax_export.js --bundle --platform=node --outfile="$tmp/scene.cjs"
node "$tmp/scene.cjs" "$tmp/layers"
python strip_bake.py "$tmp/layers"
sh build.sh
python furniture_views.py Fresh index.html
```

[Portable replay log](evidence/DiffuserReplay.log) • All 22 chapters offline after localhost load, restart and chapter jump passed. The immersion and accessibility scripts passed separately. Direct file opening and physical mobile hardware were not tested.
