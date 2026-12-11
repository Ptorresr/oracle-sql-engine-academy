# Visual Assets

## Scope

These assets support the educational portal presentation layer. They are contextual illustrations only; interactive SVG diagrams, event timelines, metrics and simulation state remain the source of truth for technical behavior.

Sprint 9.1 establishes the mandatory [premium visual contract](PREMIUM_VISUAL_CONTRACT.md) for new visualizations and future migrations. The 2.1 overlay rules below describe legacy consumers only. Buffer Cache draws its visible pipes and moving objects from one SVG path; normalized image anchors are not its motion geometry.

## Asset manifest

| Asset | Module concept | Format | Source and license status |
|---|---|---|---|
| `assets/illustrations/nested-table-premium-v1.png` | Outer / Inner Table and Hash Build / Probe chassis, live SVG rows and states | PNG, 1448×1086, alpha | Original integrated `image_gen` resource for Sprint 9.2.1, reused unchanged in Sprint 9.2.2; [provenance and prompt](../assets/illustrations/nested-table-premium-v1.md). Local component, no embedded data |
| `assets/illustrations/buffer-datafile-premium-v2.png` | Approved premium Datafile with live SVG ports, lighting and data | PNG, 1024×1536, alpha | Original integrated `image_gen` resource; [provenance and prompt](../assets/illustrations/buffer-datafile-premium-v2.md). Approved Sprint 9.1; local, no third-party dependency |
| `assets/illustrations/sql-comparison-tech.png` | Compare HASH JOIN, NESTED LOOPS and SORT MERGE JOIN | PNG, 1280×720 | Original project illustration generated with Codex ImageGen; no third-party asset or license identified |
| `assets/illustrations/hash-join-tech.png` | HASH BUILD, HASH PROBE, workarea and TEMP concept | PNG, 1280×720 | Original project illustration generated with Codex ImageGen; no third-party asset or license identified |
| `assets/illustrations/sql-intelligence-tech.png` | Plan import, evidence, analysis and What If | PNG, 1280×720 | Original project illustration generated with Codex ImageGen; no third-party asset or license identified |
| `assets/illustrations/ai-internals-tech.png` | Vector Search, Hybrid Search, Select AI, RAG and Agentic flows | PNG, 1280×720 | Original project illustration generated with Codex ImageGen; no third-party asset or license identified |
| `assets/illustrations/architecture-explorer-tech.png` | Enterprise architecture, trust boundary and data flows | PNG, 1280×720 | Original project illustration generated with Codex ImageGen; no third-party asset or license identified |
| `assets/illustrations/buffer-cache-tech.svg` | Conceptual data blocks, Buffer Cache and SQL Execution Engine | Project-native SVG, 1280×720 viewBox | Created in this repository for Sprint 8.2; no third-party asset, code or license dependency |
| `assets/illustrations/workarea-temp-tech.svg` | Conceptual SQL operation, PGA Work Area, conditional TEMP and result | Project-native SVG, 1280×720 viewBox | Created in this repository for Sprint 8.3; no third-party asset, code or license dependency |
| `assets/illustrations/optimizer-cardinality-tech.svg` | Declared statistics, cardinality estimate, educational alternatives and logical result | Project-native SVG, 1280×720 viewBox | Created in this repository for Sprint 8.4; no third-party asset, code or license dependency |

## Sprint 9 — current premium consumers

La migración premium reutiliza `buffer-datafile-premium-v2.png` y `nested-table-premium-v1.png` con su procedencia ya registrada. No se generaron nuevos bitmaps ni se añadieron recursos externos. Solo las superficies estáticas usan PNG: etiquetas, celdas, filas, rutas, conectores, estados e interacción siguen siendo SVG funcional.

`premium-graphics-components.js` y `premium-execution-scene.js` componen materiales SVG locales, con geometría compartida entre conducto y movimiento. Las reglas 2.1 sobre overlays normalizados que siguen abajo describen la implementación histórica; no son el contrato de los laboratorios premium. El renderer genérico ya no emite puntos/animateMotion ni superpone rutas aproximadas sobre una ilustración. Ver [contrato premium](PREMIUM_VISUAL_CONTRACT.md) y [validación Sprint 9](SPRINT9_FINAL_VALIDATION.md).

## Usage rules

- The reference images supplied during design were used as style guidance only; their pixels, logos, text and compositions were not copied.
- No Anatomy code or assets, OCI PoC RunBook assets, OCI Pipeline Dashboard assets or external image URLs are bundled.
- Do not add readable claims, SQL text, credentials, product logos or production measurements inside generated artwork.
- Keep the `alt` text and HTML caption in the consuming UI. Do not rely on generated imagery alone for meaning.
- Use `loading="lazy"` for illustrations outside the initial viewport; keep explicit dimensions or aspect-ratio to avoid layout shift when adding new assets.
- The 2.1 animation layer uses a transparent SVG overlay with normalized `0..100` anchors. It must remain a sibling presentation layer over the image; do not bake routes, particles, labels or educational claims into the PNGs.
- Keep the static image, SVG overlay and textual component selector synchronized from the same event index. Do not add independent GIF/video timelines.
- When a consumer uses `object-fit: cover`, the overlay stage must explicitly match the consumer image dimensions. Architecture Explorer uses a responsive fixed-height stage rather than the default 16:9 rule; this was verified at 375, 768 and 1440 px.
- If a repository-wide license is added later, review these assets and this manifest before publication.

## Publication status

The five original PNG illustrations were approved with the earlier portal redesign. The premium Datafile is approved as part of Buffer Cache Sprint 9.1 and must be preserved. Technical meaning continues to come from accessible SVG, controls, timelines and inspectors. The older `buffer-cache-tech.svg` remains a legacy/presentation fallback, not the premium scene geometry.

## Animated Data Flow 2.1 — legacy consumers

`renderer/animated-data-flow-renderer.js` defines semantic anchor maps for the five illustrations. The anchors are normalized percentages rather than source-image pixels, and unresolved event endpoints are intentionally omitted. The overlay is generated at runtime and is not part of the image license/provenance; it is project-native SVG/CSS/JavaScript.


## Sprint 9 — Unificación conceptual de los 15 capítulos

No se añadieron imágenes rasterizadas. Las nuevas figuras de tablas/operadores/Results y los emblemas son SVG nativos compuestos con los materiales premium existentes. `premium-concept-graphics.js` y `premium-architecture-graphics.js` conservan sus etiquetas, filas y selección funcionales; no son una imagen de fondo. El PNG Datafile y el chasis de tabla aprobados mantienen sus hashes. Las ilustraciones antiguas que quedan en el repositorio son recursos históricos/fallback; no se eliminaron ni se atribuye movimiento nuevo a sus píxeles.

Las comparativas reales se guardan fuera del repositorio en `/tmp/academy-visual-consistency/`, con galería `comparison.html`. Véase [inventario y pruebas](SPRINT9_VISUAL_UNIFICATION.md).
