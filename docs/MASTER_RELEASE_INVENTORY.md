# Master Release — inventario de archivos

Diferencia consolidada contra `origin/main` (`b4c0ce8`): **52 archivos**, 35 nuevos y 17 modificados. Sin eliminaciones. Incluye todos los commits A–H y documentación de cierre; multimedia de QA excluida.

| Estado | Archivo |
| --- | --- |
| Modificado | `PROJECT_CONTEXT.md` |
| Modificado | `README.md` |
| Modificado | `ROADMAP.md` |
| Modificado | `SESSION_HANDOFF.md` |
| Nuevo | `assets/master-release.css` |
| Modificado | `assets/portal.js` |
| Nuevo | `content/master-release-catalog.js` |
| Nuevo | `content/master-release-data.js` |
| Modificado | `content/module-catalog.js` |
| Modificado | `content/premium-lab-catalog.js` |
| Modificado | `content/runbook-chapters.js` |
| Modificado | `docs/ARCHITECTURE.md` |
| Nuevo | `docs/MASTER_RELEASE_INVENTORY.md` |
| Nuevo | `docs/MASTER_RELEASE_MODELS.md` |
| Nuevo | `docs/MASTER_RELEASE_PROGRESS.md` |
| Nuevo | `docs/MASTER_RELEASE_PUBLICATION_AUDIT.md` |
| Nuevo | `docs/MASTER_RELEASE_SOURCES.md` |
| Nuevo | `docs/MASTER_RELEASE_VALIDATION.md` |
| Modificado | `docs/PREMIUM_VISUAL_CONTRACT.md` |
| Modificado | `index.html` |
| Nuevo | `renderer/master-graphics-components.js` |
| Nuevo | `renderer/master-premium-renderer.js` |
| Nuevo | `renderer/master-tuning-renderer.js` |
| Modificado | `renderer/premium-execution-scene.js` |
| Nuevo | `simulation/master-aggregate-engine.js` |
| Nuevo | `simulation/master-cte-engine.js` |
| Nuevo | `simulation/master-index-engine.js` |
| Nuevo | `simulation/master-parallel-engine.js` |
| Nuevo | `simulation/master-subquery-engine.js` |
| Nuevo | `simulation/master-tuning-engine.js` |
| Nuevo | `simulation/master-window-engine.js` |
| Nuevo | `simulation/sql-semantic-core.js` |
| Nuevo | `tests/browser-master-release-qa.js` |
| Modificado | `tests/browser-premium-integration-qa.js` |
| Modificado | `tests/browser-premium-qa.js` |
| Nuevo | `tests/master-aggregate.test.js` |
| Nuevo | `tests/master-cte.test.js` |
| Nuevo | `tests/master-geometry.test.js` |
| Nuevo | `tests/master-index.test.js` |
| Nuevo | `tests/master-integration.test.js` |
| Nuevo | `tests/master-parallel.test.js` |
| Nuevo | `tests/master-subquery.test.js` |
| Nuevo | `tests/master-tuning.test.js` |
| Nuevo | `tests/master-window.test.js` |
| Nuevo | `tests/master-visual-roles.test.js` |
| Nuevo | `tests/sql-semantic-core.test.js` |
| Nuevo | `ui/master-release-bootstrap.js` |
| Nuevo | `ui/master-release.js` |
| Nuevo | `ui/master-tuning-lab.js` |
| Modificado | `ui/playback-lifecycle.js` |
| Modificado | `ui/premium-catalog.js` |
| Modificado | `ui/premium-lab-runtime.js` |

## Recursos gráficos preservados

No se añaden ni modifican binarios. Referencias revisadas por nombre en runtime/fallback; todos tienen al menos una. Hashes sin cambios frente al baseline S9. No hay duplicados exactos entre estos recursos.

| Archivo | Bytes | SHA-256 (prefijo) |
| --- | ---: | --- |
| `assets/favicon.svg` | 328 | `4610928a671c3f3a` |
| `assets/illustrations/ai-internals-tech.png` | 1,254,593 | `734902774e1bc25b` |
| `assets/illustrations/architecture-explorer-tech.png` | 1,252,764 | `69c686216d5b5426` |
| `assets/illustrations/buffer-cache-tech.svg` | 4,399 | `b52cd46fec943c6b` |
| `assets/illustrations/buffer-datafile-premium-v2.png` | 2,817,781 | `09e951203d72d545` |
| `assets/illustrations/hash-join-tech.png` | 1,254,680 | `751080367d883aae` |
| `assets/illustrations/nested-table-premium-v1.png` | 1,599,939 | `f9566b0af8b75c9f` |
| `assets/illustrations/optimizer-cardinality-tech.svg` | 2,536 | `5329214feebae3e1` |
| `assets/illustrations/performance-what-if-tech.svg` | 2,813 | `1cadd6dc469205c6` |
| `assets/illustrations/sql-comparison-tech.png` | 1,297,970 | `5e2e00a9a9fd96b2` |
| `assets/illustrations/sql-intelligence-tech.png` | 1,234,244 | `365a8a943848074b` |
| `assets/illustrations/workarea-temp-tech.svg` | 4,345 | `4ee41972ea1f89c9` |

Total12 archivos:10.726.392 bytes (10,23MiB),7 PNG y5 SVG. Los SVG conceptuales legacy siguen referenciados como fallback; no se borran recursos aprobados para reducir artificialmente tamaño.

## Cambios compartidos y protección S9

Se modifican cargadores/catálogos/ownership para registrar metadatos Master; Scene y Runtime reciben opciones aditivas de componente, cámara y reutilización. Sus defaults S9 se mantienen. Ningún motor educativo S9 ni PNG aprobado cambia. Los helpers browser se actualizan para reconocer capítulos nuevos y resolver una aserción Resume al cruzar un evento.

Baseline240 archivos; 31 protegidos (simulation S9 yPNG), cero cambios protegidos. QA en `/tmp/academy-master-release/`; no MP4, capturas, credenciales, dependencias ni archivos temporales en este inventario.
