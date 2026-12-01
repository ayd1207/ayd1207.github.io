# Project Note: Designing an Interactive 3D Portfolio through Agency and Feedback

## Interaction Premise and Conceptual Framing
Conventional portfolio websites often cast the visitor as a passive observer scrolling down a static column of links. In contrast, this project frames my personal archive as a continuously moving 3D spatial environment that responds immediately to user exploration. The interface is built on two core interaction premises: **Agency** and **Feedback**. Drawing on Wardrip-Fruin et al.’s (2009) definition of agency as the alignment between a user’s intentions and the meaningful possibilities afforded by a system, visitors are free to rotate the 3D globe 360 degrees, jump directly between project nodes via keyboard shortcuts (`1`–`5`, `0`, `Esc`), or hide all interface panels to inspect the spatial scene unobstructed. In turn, following Norman’s (2013) principles of immediate, perceivable system feedback, every user action triggers a synchronized visual and informational response: the camera smoothly flies to the chosen node, thickens its connecting light arc, activates a pulsing surface ring, and updates the live inspector card with contextual metadata and a direct launch link.

## Technical Decisions and Accessibility
From the **3D / Data** cluster of the Interaction Atlas, **Globe.gl** was selected over raw **Three.js**. Writing custom spherical coordinate math, raycasting, and arc animations in raw Three.js would introduce unnecessary boilerplate, whereas Globe.gl offers declarative camera transitions (`pointOfView`) and runs cleanly on GitHub Pages without a build pipeline. All core parameters—such as rotation speed, camera altitude, and transition duration—are centralized in a single `GLOBE_CONFIG` object inside `script.js` for rapid live-code adjustments during presentation. Finally, to ensure full accessibility, all five projects remain reachable via standard semantic HTML cards without requiring 3D manipulation, and animations respect the `prefers-reduced-motion` media query.

## References
* Norman, D. A. (2013). *The Design of Everyday Things* Basic Books.
* Wardrip-Fruin, N., Mateas, M., Dow, S., & Sali, S. (2009)
