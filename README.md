# Altan Yiğit Duran — Interactive Media Portfolio

**Live Site:** [https://ayd1207.github.io/](https://ayd1207.github.io/)  
**Course:** NMED 3203 — Interactive Media Applications Lab. (Yaşar University, Department of New Media and Communication)

---

## Project Overview & Interaction Premise
This repository hosts my personal interactive media portfolio built around two core interaction premises: **Agency** and **Feedback**. Rather than presenting a static list of links, the homepage opens into a full-viewport 3D spatial environment powered by **Globe.gl**, where five term projects orbit as interactive nodes connected by dynamic light arcs.

* **Agency:** Visitors actively steer the 3D globe via mouse drag/zoom, trigger direct camera flights using keyboard shortcuts (`1`–`5`, `0` to reset, `Esc` to restore UI), or toggle an unobstructed 3D-only exploration mode.
* **Feedback:** Every visitor input produces immediate, multi-layered system feedback—the camera transitions smoothly to the selected node, thickens its connecting light arc, triggers a pulsing ring, and updates the live inspector panel with project details and a direct launch link. All content remains fully accessible via standard scrolling and card layouts without requiring 3D interaction.

---

## Interaction Atlas Comparison
* **Starting Cluster:** 3D / Data
* **Chosen Library:** **Globe.gl** (`unpkg.com/globe.gl`) — Selected for its declarative API, built-in camera transitions (`pointOfView`), animated arcs/rings, and clean single-file integration without a build step on GitHub Pages.
* **Rejected Alternative:** Raw **Three.js** — Rejected because writing custom spherical coordinate math, raycasting, orbit damping, and arc shaders from scratch would have added unnecessary boilerplate and reduced readability for rapid live-code adjustments during presentation.

---

## Featured Term Projects
1. **Asset Based Creations** — [https://ayd1207.github.io/assetbasedcreations/](https://ayd1207.github.io/assetbasedcreations/)
2. **Reciprocity** — [https://ayd1207.github.io/reciprocity/](https://ayd1207.github.io/reciprocity/)
3. **Ritim Oyunu** — [https://ayd1207.github.io/ayd1207h/](https://ayd1207.github.io/ayd1207h/)
4. **Feedback** — [https://ayd1207.github.io/feedback/](https://ayd1207.github.io/feedback/)
5. **Temporality** — [https://ayd1207.github.io/temporality/](https://ayd1207.github.io/temporality/)

---

## Repository Structure
* `index.html` — Semantic six-section portfolio layout (`Header`, `Hero`, `About`, `Portfolio`, `Contact`, `Footer`)
* `style.css` — Responsive glassmorphism styling, accessible focus states, and `prefers-reduced-motion` support
* `script.js` — `GLOBE_CONFIG` live-tuning block, 3D globe rendering, keyboard navigation, and dynamic inspector logic
* `PROJECT-NOTE.md` — Academic framing and design rationale (270–330 words)
* `process/` — Wireframe and early layout sketches documenting the design process

---

## Credits & Third-Party Assets
* **3D Visualization Library:** [Globe.gl](https://globe.gl/) by Vasco Asturiano (MIT License), built on [Three.js](https://threejs.org/)
* **Globe Textures & GeoJSON:** Three-Globe open-source assets (`earth-blue-marble.jpg`, `earth-topology.png`, `night-sky.png`) and Natural Earth 110m country boundaries (`ne_110m_admin_0_countries.geojson`)
* **Typography:** *DM Sans* and *Space Mono* via [Google Fonts](https://fonts.google.com/)

---

## AI Disclosure
During the development process, generative AI (Gemini) was utilized as a coding and configuration assistant to help lay the foundation for the `Globe.gl` integration, refine responsive CSS "glassmorphism" panels, and structure the documentation layout. All interaction frameworks, textual content, project selection, visual arrangements, design specifications, and final code validations were prepared and reviewed by Altan Yiğit Duran.
