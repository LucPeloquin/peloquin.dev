# Jean-Luc Peloquin — Portfolio

A responsive personal portfolio for Jean-Luc Peloquin, built as a precise editorial system around software engineering, computer vision, data products, and interactive interfaces.

## Highlights

- Machined-metal Three.js plaque generated from the exact supplied alpha mask, with real recessed engraving, restrained tilt, scroll response, mobile quality controls, offscreen pausing, and an exact SVG fallback
- One lazy-loaded Three.js capability renderer that draws four original automation, vision, data, and interface scenes through a shared WebGL context into a canvas inside each panel, so they scroll with the page
- One lazy-loaded Three.js Selected Work canvas with eight deterministic project scenes, smooth transitions between all eight scenes, orbit/zoom controls, adaptive themes, reduced-motion rendering, and CSS fallbacks
- A short loading screen that prints the emblem in ASCII while the page and plaque get ready
- Responsive light/dark layout themed after the VALORANT Champions Tour broadcast language, with original type and artwork
- Accessible mobile navigation and contact dialogs with native focus trapping and Escape handling
- Eight projects, including professional work at SAHARA Las Vegas and a team music-transcription entry with an original illustrative audio/MIDI/notation diagram and a morphing illustrative waveform
- Employer-attributed career highlights and a dedicated Experience section with corrected chronology, visible outcomes, and native detail expanders
- Personal background, grouped technical toolbox, and always-visible academic recognition
- Résumé that opens in place from the Experience section (`/#resume`) with a PDF download, and on its own at `/resume.html`. Both show an SVG rendered from `public/documents/jean-luc-peloquin-resume.pdf`; its LaTeX source is `resume-sahara.tex` in the private `forfun-experiments` repo; after replacing the PDF, run `npm run assets:resume` (needs Poppler)
- Work-first navigation, concise project build notes, a VALORANT Barracks Vision research image, optional 3D studies, and a manual two-photo About Me gallery
- Optimized WebP portraits and deterministic ASCII/SVG/GLB logo assets
- Self-hosted Satoshi and FK Grotesk SemiMono, tracked by a deterministic local manifest, with an original display face
- Standalone privacy and 404 pages
- GitHub Pages deployment workflow

## Run locally

```bash
npm install
npm run dev
```

Build and preview the production version:

```bash
npm run build
npm run preview
```

Regenerate or validate the committed logo model and fallback:

```bash
npm run generate:logo-model
npm run check:logo-model
```

Validate the procedural Selected Work states and attribution:

```bash
npm run check:work-visuals
```

Validate the shared capability renderer and enhanced hero asset:

```bash
npm run check:capability-visuals
```

Regenerate and validate the local VCT22-inspired brand primitives:

```bash
npm run assets:vct22
npm run check:brand-system
```

## Structure

```text
index.html              Main portfolio
privacy.html            Privacy details
404.html                Static 404 page
src/main.js             Page interactions and UI state
src/artifact.js         GLB loading, lighting, and plaque interaction
src/capability-visuals.js  Shared four-scene Three.js capability renderer
src/work-visual.js      Shared Three.js renderer, controls, morphing, and lifecycle
src/work-visual-states.js  Deterministic eight-scene procedural definitions
scripts/logo-model.mjs  Deterministic alpha-to-ASCII/SVG/GLB generator and validator
scripts/display-font.mjs  Draws the octagonal display face (public/brand/tour)
scripts/hero-art.py       Generates the hero, closing and contour artwork (needs numpy and Pillow)
scripts/vct22-assets.mjs  Deterministic local font/glyph/light-mask manifest generator and validator
scripts/check-work-visuals.mjs  Procedural scene and attribution validator
scripts/check-capability-visuals.mjs  Capability renderer and hero-asset validator
src/generated/          Generated ASCII logo module
src/brand-system.js      Active-section tracking for navigation
src/brand-system.css     Font faces and design tokens (color, spacing, corner cut)
src/style.css           Layout and components
src/visual-fallbacks.css  Static artwork shown when WebGL is unavailable
public/                 Optimized images, brand primitives, social card, and favicon
.github/workflows/      GitHub Pages deployment
```

## Deployment

The Pages workflow builds the Vite project on pushes to `main` and deploys `dist/`. The Vite base is relative so assets work from a GitHub Pages repository subpath.

## Provenance

See [ASSET_PROVENANCE.md](./ASSET_PROVENANCE.md) and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md). The layout and theme are original code; the theme's references are listed in ASSET_PROVENANCE.md. The site does not redistribute Aspen Search artwork, fonts, photography, or brand assets. The 3D plaque is generated from the supplied mark; it does not include a third-party model, texture, audio, or game file. The Selected Work renderer adapts three MIT-licensed ThreeUI Community techniques without installing or redistributing ThreeUI media or remote assets.
