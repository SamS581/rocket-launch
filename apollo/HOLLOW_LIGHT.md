# Looking into the lunar hollows

In Near, look at the round dark patch above the center. Grain and small variations of slope remain visible farther into its shaded side. The change is local to the soil. The lighting still leaves conspicuous dark shapes across the ridge.

The exhibit uses [AS11-40-5952](archive/AS11-40-5952.jpg) as a reference for irregular patches of light across rough ground and an existing derivative of [AS11-40-5878](archive/AS11-40-5878.jpg) for soil grain. Photographs courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center. [Source register](ARCHIVE.md) · [JSC terms](https://eol.jsc.nasa.gov/FAQ/#terms). No new media. The relief and amount of reflected light are artistic estimates.

The material now retains intermediate values from the Blender slope bake and varies the fill in shadow with the existing coarse dust and fragment patterns. The adjustment fades out toward the central footprint area. It adds no texture reads, geometry or camera changes.

## Walking evidence

The comparison uses the [archived outer plain run](evidence/ScatterFar.log) at 867466d. The two intervening commits changed Earth interiors and the walkout only. The [new walk](evidence/DustFill.log) used the same root Moon link, exposure and 1100 × 760 Chromium viewport. Plain to Near took 3.239 seconds for ten SwiftShader draws versus 3.057 previously, or 3.09 versus 3.27 draws per second. These short samples are choppy and cannot isolate the shader cost. Hardware GPU, physical phone and file URL were untested.

| View | Earlier | Revised |
| --- | --- | --- |
| Near | ![Earlier Near](evidence/ScatterFarNear.jpg) | ![Selected Near](evidence/DustFillNear.jpg) |
| Plain | ![Earlier Plain](evidence/ScatterFarPlain.jpg) | ![Selected Plain](evidence/DustFillPlain.jpg) |
| Field | ![Earlier Field](evidence/ScatterFarField.jpg) | ![Selected Field](evidence/DustFillField.jpg) |
| Flag | ![Earlier Flag](evidence/ScatterFarFlag.jpg) | ![Selected Flag](evidence/DustFillFlag.jpg) |

Only the four views with matching logged eye coordinates appear above. Beyond and Outer stopped at slightly different coordinates even on a [repeat](evidence/FillRepeat.log), so they are excluded. The repeat shared the software renderer with the offline checks and is excluded from timing. Reproduce with the [outer plain test commands](FAR_PLAIN.md), skipping the unchanged terrain bake.

The portable localhost build passed [all 22 chapters offline after loading, restart and return to the Moon](evidence/DustFillReplay.log). Hidden interface, keyboard, touch zoom and reduced motion checks passed in Chromium.
