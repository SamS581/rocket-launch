# Kennedy Space Center • preparation and walkout

NASA Kennedy Space Center dates both reference views below to **July 3, 1969**, during the Apollo 11 Countdown Demonstration Test. The exhibit uses them to interpret the surroundings seen by the crew on July 16. They do not establish the launch-day arrangement.

* [KSC-69PC-365](https://images.nasa.gov/details/69pc-365) · [NASA color photograph](https://images-assets.nasa.gov/image/69pc-365/69pc-365~medium.jpg) of Aldrin in a reclining chair. The soft head cushion, dark edge piping, pale wall panels and corrugated hose informed the models.
* [KSC-69P-558](https://images.nasa.gov/details/KSC-69P-558) · [NASA monochrome photograph](https://images-assets.nasa.gov/image/KSC-69P-558/KSC-69P-558~medium.jpg) of the crew walking out. The white cases, window bays, screened enclosure, sign and pavement markings informed the exterior.
* [S69-39956](archive/0-4.jpg) · The launch-day NASA color photograph in the existing exhibit remains the reference for the van door and walkout. See the [archive register](ARCHIVE.md).

The KSC catalog identifies NASA imagery with no outside rights holder listed. [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) cover educational exhibits. The initial pass used these as visual references. The later [room lighting study](ATELIER.md) also uses a small region of 69PC-365 as panel material. NASA has not endorsed the project.

The chair count, orientation, light levels and placement of the trolleys and cases are estimates. To keep a continuous visitor path, the reconstructed room opens directly onto the outside steps. The architectural distances are compressed. The set remains unoccupied.

## Portable Chromium captures

| Location | 21bf870 | Revised |
| --- | --- | --- |
| Start | ![Earlier view](evidence/prepOldStart.jpg) | ![Current view](evidence/prepNewStart.jpg) |
| Looking left | ![Earlier chair](evidence/prepOldChair.jpg) | ![Recliner](evidence/prepNewChair.jpg) |
| Between chairs | ![Earlier aisle](evidence/prepOldRow.jpg) | ![Current aisle](evidence/prepNewRow.jpg) |
| Doorway | ![Earlier exit](evidence/prepOldExit.jpg) | ![Revised exit](evidence/prepNewExit.jpg) |
| Outside | ![Earlier loading bay](evidence/prepOldPavement.jpg) | ![Revised bay](evidence/prepNewPavement.jpg) |
| Inside the van | ![Earlier boarding](evidence/prepOldAisle.jpg) | ![Revised boarding](evidence/prepNewAisle.jpg) |

## Recheck

Serve the repository root on port 8158 and run from apollo using Python Playwright and Chromium. Keep the baseline file outside version control.

    git show 21bf870:Apollo11.html > ../prepPrevious.html
    python preparation_test.py prepOld prepPrevious.html
    python preparation_test.py prepNew
    python journey_test.py

Both versions start with the same camera and use identical mouse drags at 1100 × 760. The test then holds W until each threshold, waits for cues to fade and takes a browser screenshot. Key release can lag by a frame, so the moving comparisons differ slightly in distance. It finishes by entering the moving passenger sequence.

The paired captures matched camera positions through the doorway to three decimal places. Camera Z in scene units was 13.930 at the start and left turn, 10.961 between chairs and 7.311 at the exit. Outside it was 4.681 before and 4.812 after. In the van it was −0.993 before and −0.879 after. These are render coordinates, not surveyed distances.

The portable build passed the 22-chapter journey test, including return to Before dawn and the phone-width lunar shortcut, with no browser errors. Tests used localhost Chromium with SwiftShader. Direct file opening, physical mobile devices and hardware rendering remain unverified.
