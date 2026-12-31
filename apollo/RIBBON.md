# Across the walkout drive

The rehearsal image [NASA KSC-69P-558](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) shows the pale uprights, narrower vertical faces beneath divided glazing and the sloping canopy. [NASA S69-39956](archive/0-4.jpg) shows much deeper shade on the morning of departure. See [catalog notes](PREPARATION.md), [NASA credits](ARCHIVE.md) and [educational use guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/).

The composition borrows those features. Neither photograph establishes the full elevation. Continuing the windows across a second level, the spacing of the frames, the panel offsets, the plaster color and the rooms with lights on are artistic inferences. The earlier blank upper wall remains in commit fe1ce36.

The new bays use individual chamfered panels, projecting sills, inset headers and deeper mullions. The shallow simulated room behind each row has its own blind pattern and illumination. Cool sky fill catches the projecting piers. The recesses and slab edges receive less light. This is an approximation of reflected light with fixed shading at contacts.

## Surface credit

[Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004), photography by Charlotte Baglioni and processing by Dario Barresi. [Poly Haven asset license](https://polyhaven.com/license) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) · [scale and credits](https://api.polyhaven.com/info/concrete_wall_004) · [publisher checksums](https://api.polyhaven.com/files/concrete_wall_004). The modern 2 m square reference is turned vertically, with offsets between bays. Both source JPEGs are unchanged and matched the published MD5 values.

* [Diffuse](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_wall_004/concrete_wall_004_diff_1k.jpg) → wall004.jpg · 49abd471d18a8526908d8ac9176278d8
* [OpenGL normals](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_wall_004/concrete_wall_004_nor_gl_1k.jpg) → wall004n.jpg · aabe52218b302ea0a12990da25ed60ed

## Browser views

The root index in Chromium at 1100 × 760. W advances along the aisle. The same drags and exposure are used in both runs, after the cue fades. Serve the root on port 8158 and run `sh build.sh` then `python ribbon_views.py FreshPrefix index.html` from apollo.

| View | fe1ce36 | Selected |
| --- | --- | --- |
| East | ![Before East](evidence/BandPriorEast.jpg) | ![After East](evidence/BandNewEast.jpg) |
| Steps | ![Before Steps](evidence/BandPriorSteps.jpg) | ![After Steps](evidence/BandNewSteps.jpg) |
| Upper | ![Before Upper](evidence/BandPriorUpper.jpg) | ![After Upper](evidence/BandNewUpper.jpg) |
| Pavement | ![Before Pavement](evidence/BandPriorPavement.jpg) | ![After Pavement](evidence/BandNewPavement.jpg) |
| West | ![Before West](evidence/BandPriorWest.jpg) | ![After West](evidence/BandNewWest.jpg) |

All five views matched to the reported precision at depths 7.332, 4.589 and 2.527. East shows the upper band and side reveals most clearly. From straight ahead the principal difference is the separation of the piers from the wall. The glass still suggests shallow rooms, the repeated bays look very regular and the stone texture is subtle at this distance.

[Baseline](evidence/BandPrior.log) and [selected](evidence/BandNew.log) runs recorded 14 draws over 5.69 and 6.09 seconds respectively on Chromium SwiftShader, or 2.46 and 2.30 draws per second. This short interval includes input and recovery from 640 to 880 pixels wide. Software motion remains slow and the sample suggests a possible cost. No hardware GPU, physical phone or direct file opening was tested.
