# Asset provenance

## Contact icons

- `public/images/icons/mail.svg` is an original envelope illustration authored for the portfolio in its gold palette.
- `public/images/icons/linkedin.svg` and `github.svg` are recolored derivatives of the matching [Bootstrap Icons v1.11.3 SVGs](https://github.com/twbs/icons/tree/v1.11.3/icons), distributed under MIT. The license is retained beside the assets and in `THIRD_PARTY_NOTICES.md`. The service names and marks belong to their respective owners.

## First-party material

- `public/documents/jean-luc-peloquin-resume.pdf` is the user-supplied résumé, published unchanged. `public/documents/jean-luc-peloquin-resume.webp` is a rendered preview of its single page for mobile viewing and browsers without an embedded PDF viewer.
- `public/images/jean-luc.webp` is an optimized derivative of the portrait already tracked in this repository as `images/luc.jpg`.
- `public/images/jean-luc-current.webp` is an optimized derivative of `images/image.png`.
- `public/images/projects/vct-fantasy-roster.svg` is an original interface mockup authored for the portfolio. All five player identities, silhouettes, prices, and projections are fictional demonstration data; it is labeled as a preview rather than a capture of live competition. No real player likeness or third-party portrait is used.
- `public/images/projects/music-transcription.svg` is an original illustrative audio → MIDI → notation pipeline authored for the December 2023 team project. It is not an application screenshot, recording, or claim about transcription accuracy. It remains available through the “View pipeline diagram” control alongside an original procedural waveform. The waveform is illustrative and uses no recording or live transcription data.
- `public/images/projects/broadcast-vision.webp` is an optimized derivative of [`image.png` in LucPeloquin/VCT-UI](https://github.com/LucPeloquin/VCT-UI/blob/bfa891fed0f2bb0f0312b3c061339b963f06226b/image.png). It is presented as an annotated broadcast research frame, not a claim of live model output. Broadcast/game imagery and marks belong to their respective owners.
- `public/logo-flat.png` is the square logo supplied for this redesign and is used as the flat header mark.
- `assets/source/tour-de-force-inverted.png` is the authoritative 512×512 inverted mark supplied for the engraved plaque. Its alpha channel is the sole source of the generated logo geometry.
- `public/logo-inverted.svg`, `public/models/tour-de-force-plaque.glb`, and `src/generated/logo-ascii.js` are deterministic derivatives generated from that alpha mask by `scripts/logo-model.mjs`. The SVG is the loading and failure fallback, the GLB contains the machined plaque geometry, and the ASCII rendition is used by the startup screen.
- `public/images/hero-scope.png` is the user-supplied eye-mark source. `public/images/hero-scope-3d.webp` is its transparent, web-optimized silver/graphite relief derivative, generated with OpenAI image generation from that source and used behind the full name in the hero. The source silhouette and negative space were treated as the shape authority.
- The four capability-panel CSS compositions are original code and remain only as loading, WebGL, and context-loss fallbacks. `src/capability-visuals.js` replaces them with four original procedural Three.js scenes rendered through one shared context; it loads no model, texture, thumbnail, or other remote asset.
- The eight CSS project posters are original code compositions retained only as loading, WebGL, and context-loss fallbacks for the Selected Work renderer.
- Archive Fashion Upscaler uses the original procedural segmented cloth field and shared point/line/instance buffers, allowing it to morph into adjacent project scenes. The Vagabot scene is an original procedural composition of a local inference core, memory stores, and repeating job paths.
- `src/work-visual.js` and `src/work-visual-states.js` generate all Selected Work geometry at runtime. Their topology, platform/core, and line-field techniques substantially adapt ThreeUI Community's `nexus-topology.html`, `platform-core.html`, and `vertex-9.html` at pinned commit `fbc9b3d61b0ef4b2e93b42e4fffa617ca277429b`, under the MIT License. The complete notice and immutable source links are in `THIRD_PARTY_NOTICES.md`.
- Halftone fields, reticles, UI diagrams, and favicon wrapper are original code/SVG compositions created for this portfolio.
- The engraved plaque uses locally generated contour geometry and procedural Three.js lighting. No third-party 3D model or texture is included or distributed.
- The Selected Work renderer distributes no ThreeUI package, React code, thumbnails, preview videos, Pro code, model, texture, or remote asset.
- The recent-activity panel reads public push events from GitHub's public REST API at runtime. It distributes no GitHub image or user data snapshot and falls back to a profile link when live activity is unavailable.

## Reference-derived VCT22 system primitives

- `public/brand/vct22/manifest.json` is the reproducible inventory for the locally bundled display/semimono fonts, utility glyphs, and text-free grayscale light treatments used by the re-theme.
- The local Satoshi and FK Grotesk SemiMono files are self-hosted authorized derivatives of the type resources used by the supplied [VCT22 case study](https://suleymanyazki.com/project/vct22). Their source URLs, SHA-256 hashes, and output paths are recorded in the manifest.
- The seven glyphs and two grain masks are original traced or reconstructed system primitives derived from the reference’s abstract graphic language. They contain no readable campaign text, faces, trademarks, team/player marks, or recognizable campaign imagery.
- `src/brand-system.js` and `src/brand-system.css` apply those local primitives to the portfolio’s existing content and interactive scenes. The deployed runtime makes no request to the reference site and does not redistribute the reference page, thumbnails, videos, or raw campaign artwork.
- The reference-derived files are included under the user’s stated permission for extraction, modification, redistribution, and no visible attribution. This internal record is retained for auditability; no public credit block is displayed.

## Champions Tour theme

- `public/brand/tour/peloquin-block.ttf` is an original octagonal display face drawn from stroke centrelines by `scripts/display-font.mjs`. No outline is taken from another font.
- `public/brand/tour/hero-art.webp`, `closing-art.webp` and `contours.webp` are original procedural images generated by `scripts/hero-art.py`. Their only source image is the portfolio's own emblem; the contour lines come from random height fields.
- `public/og-card.png` is a 1200×630 capture of the site's own hero.
- The theme's palette, slipped frame edge, octagonal reticle, top rule, dot grid, contour lines and gold card frame are redrawn after three references: [Valorant VCT23 Branding Refresh](https://www.behance.net/gallery/181640297/Valorant-VCT23-Branding-Refresh) (Worship and Tendril), [VALORANT VCT Brand Refresh](https://www.behance.net/gallery/154736247/VALORANT-VCT-BRAND-REFRESH), and [VALORANT Chamber Cards](https://www.artstation.com/artwork/3qr8lB) (Anh Dang). No file, logo, wordmark, photograph or character art from them is included.

## Open-source fonts

- [Manrope](https://github.com/sharanda/manrope), distributed under the SIL Open Font License 1.1.
- [IBM Plex Mono](https://github.com/IBM/plex), distributed under the SIL Open Font License 1.1.

The font files are installed through Fontsource packages and bundled locally.

## Visual research only

- [Aspen Search](https://www.aspensearch.com/) informed the editorial grid, sectional pacing, halftone approach, live clocks, and drawer interaction pattern. No Aspen font, logo, photograph, client mark, testimonial, source asset, or copy is redistributed.
- Riot Games’ [Chamber agent page](https://playvalorant.com/en-us/agents/chamber/) and the community [Tour De Force reference page](https://valorant.fandom.com/wiki/Tour_De_Force) were visual research for the earlier direction only. The shipped object is generated from the user-supplied mark and uses no Riot model, texture, audio, or game file.

VALORANT and Tour De Force are trademarks or creative properties of Riot Games. This personal portfolio is not affiliated with or endorsed by Riot Games, Aspen Search, or the referenced sites.
