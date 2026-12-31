# A writing table beside the preparation aisle

In The walkout, look right before leaving the preparation room. A low writing table replaces one of the four repeated recliners. The gap opens a view past the trolley to the linen cupboards. Walking past reveals the curved chair back, a recessed steel frame and a view under the table.

## Evidence and interpretation

* [NASA Kennedy Space Center 69PC-365](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg), July 3 rehearsal, shows a light flat surface entering the frame beside the piped recliner and vertical pale panels. [Catalog and rights notes](PREPARATION.md).
* [NASA S69-39764](archive/0-3.jpg), July 16 breakfast, shows curved dark chair backs, slim legs, white tables, cups, saucers and loose papers in **a different room**. [Archive credit and original source](ARCHIVE.md) · [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/).

The photographs do not establish that a writing station existed here or how many recliners were present. The arrangement, dimensions, laminate, steel edging, cup, blank ruled ledger, bookends and clothbound volumes are interpretive scenery. All new geometry is original. No new archival pixels or audio were added.

## Actual browser views

Full frames from the root index in Chromium at 1100 × 760, unchanged exposure, after text fades. Approach turns from Start. Each following view comes after walking forward. The earlier layout remains available at 375853e.

| View | Earlier | Selected |
| --- | --- | --- |
| Start | ![Earlier Start](evidence/WorkOldStart.jpg) | ![Selected Start](evidence/WorkBayStart.jpg) |
| Approach | ![Earlier Approach](evidence/WorkOldApproach.jpg) | ![Selected Approach](evidence/WorkBayApproach.jpg) |
| Table | ![Earlier Table](evidence/WorkOldTable.jpg) | ![Selected Table](evidence/WorkBayTable.jpg) |
| Reverse | ![Earlier Reverse](evidence/WorkOldReverse.jpg) | ![Selected Reverse](evidence/WorkBayReverse.jpg) |
| Return | ![Earlier Return](evidence/WorkOldReturn.jpg) | ![Selected Return](evidence/WorkBayReturn.jpg) |

The [baseline](evidence/WorkOld.log) and [selected](evidence/WorkBay.log) eye coordinates agree at recorded precision except Reverse, where Z was 10.940 and 10.939. The [first trial](evidence/WorkNewTable.jpg) had weak floor contact. The selected version corrects the chair shell orientation, adds soft shadows under the slender feet and varies the heights of the books. The back wall remains very even, the volumes are conspicuously tidy and the deep shadow beneath the desk loses detail. The change is strongest when looking right or back, modest when facing the exit.

## Reproduce

Run `sh bake_studio.sh` with Blender (tested with 4.3.2) for diffuse visibility and contact, then `sh wax_bake.sh` for floor reflection layers and `sh build.sh` to bundle. All three generated data files are committed. With the repository root served on port 8158, run `python worktable_test.py FreshPrefix index.html` from apollo. The original plain furniture path remains separate.

SwiftShader rendered 30 draws over three W-key intervals in 18.08 seconds before and 18.15 seconds after (about 1.66 and 1.65 draws/s). The final segment slowed from 2.05 to 1.88 draws/s. One run each includes browser input overhead and does not establish a reliable speed difference. Motion was slow. No hardware GPU, physical phone or direct file opening was tested.

[Portable replay](evidence/WorkReplay.log) passed all 22 chapters after disconnecting following localhost load, restart and phone-width jump. The separate immersion and accessibility tests passed including cue fade, menu, reduced motion and touch magnification.
