# The view from the van door

In [NASA S69-39956](archive/0-4.jpg) the pale-clothed attendant beside the door looks across the gathering. In 1d04f6d he seemed to pose for the viewer. The revision turns his stance toward the steps, with the head turning farther than the shoulders. Compare the face in profile, the pale rounded crown against the dark wall and the darker underside of the peak. See [NASA publication, attribution and media terms](ARCHIVE.md). The cap shape, collar, patch, tailoring, facial features and exact stance are interpretations. This is an anonymous figure.

The Blender bake now models a dropped brim, pointed collar panels and tension folds between the waist and upper sleeves. The local light direction and shoe shadows follow the new stance. A trial exposed neck clipping and dark collar faces. The selected version blends the neck turn into the shoulders and corrects the collar winding. It has 11,808 vertices and 22,593 triangles. The hands are stiff, the skin has little fine detail, and the hair still reads as a solid shape. All four figures hold static poses.

## Actual Chromium views

| Position | 1d04f6d | Updated |
|---|---|---|
| Close | ![Earlier Close](evidence/CrowdFinalClose.jpg) | ![Updated Close](evidence/ProfileClose.jpg) |
| Group | ![Earlier Group](evidence/CrowdFinalGroup.jpg) | ![Updated Group](evidence/ProfileGroup.jpg) |
| Passing | ![Earlier Passing](evidence/CrowdFinalPassing.jpg) | ![Updated Passing](evidence/ProfilePassing.jpg) |
| Side | ![Earlier Side](evidence/CrowdFinalSide.jpg) | ![Updated Side](evidence/ProfileSide.jpg) |
| Stance | ![Earlier Stance](evidence/CrowdFinalStance.jpg) | ![Updated Stance](evidence/ProfileStance.jpg) |
| Pavement | ![Earlier Pavement](evidence/CrowdFinalPavement.jpg) | ![Updated Pavement](evidence/ProfilePavement.jpg) |
| Steps | ![Earlier Steps](evidence/CrowdFinalSteps.jpg) | ![Updated Steps](evidence/ProfileSteps.jpg) |

The camera followed the same keyboard walk, sidestep and turns as [the group benchmark](GROUP.md). At 640 moving pixels wide SwiftShader took [4.99 s](evidence/CrowdFinal.json) and [5.07 s](evidence/Profile.json) for 14 draws, respectively 2.81 and 2.76 draws/s. The second run was slightly slower. Both are too short to establish a sustained difference.

## Reproduction and credit

Follow [the Blender bake instructions and pinned CC0 source](ATTENDANT.md), then run `python onlookers_test.py Repeat index.html` in apollo with the repository root served on localhost port 8158. The head, neck and hands derive from the MakeHuman HM08 mesh credited to Data Collection AB, Joel Palmius and Jonas Hauquier. The script checks the source SHA-256. The wardrobe is original. No additional external imagery or recordings are bundled.

The generated portable page passed all 22 chapters offline after localhost loading, restart, a phone-width Moon revisit, immersion_test.py and accessible_test.py. Direct file opening, physical phones and GPU hardware were not tested.
