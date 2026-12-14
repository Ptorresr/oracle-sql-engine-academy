# Expert Release — inventario de cambios

Rama `feature/oracle-ai-database-academy`; comparación con `origin/main` = `2b8f0aad2b6ce3c54424d2e9dcbc522a880d99eb`. Inventario del árbol de preparación. Las actualizaciones documentales de cierre se incluyen; este propio archivo no se auto-hashea.

**146 archivos cambiados**: 119 A, 27 M. Sin recursos gráficos binarios nuevos, dependencias o medios QA.

## Capas

| Capa | Archivos cambiados |
| --- | ---: |
| AGENTS.md | 1 |
| PROJECT_CONTEXT.md | 1 |
| README.md | 1 |
| ROADMAP.md | 1 |
| SESSION_HANDOFF.md | 1 |
| assets | 5 |
| content | 32 |
| docs | 11 |
| index.html | 1 |
| renderer | 25 |
| simulation | 21 |
| tests | 37 |
| ui | 9 |

Content separa escenarios, formas/casos, lecciones, fuentes y catálogo. Simulation contiene modelos puros. Renderer conserva composiciones específicas y materiales compartidos. UI añade carga diferida, controles, catálogo y progreso. Las modificaciones de renderers Buffer/Hash/Nested conservan su geometría y actualizan identidad visible. Los motores previos S9/Master y los PNG aprobados permanecen intactos.

Tests incorpora treinta suites Node nuevas sobre la base de 65, QA manual y una fixture de rutas de Master; esa fixture evita depender de historial Git completo en CI. Las modificaciones de helpers antiguos corrigen su contabilidad/variante/Resume, sin rebajar criterios funcionales.

## Lista completa

A = añadido; M = modificado. Tamaños del árbol local al generar el inventario, en bytes; no son transferencia comprimida.

| Estado | Archivo | Bytes |
| --- | --- | ---: |
| M | `AGENTS.md` | 4,854 |
| M | `PROJECT_CONTEXT.md` | 33,811 |
| M | `README.md` | 4,670 |
| M | `ROADMAP.md` | 33,048 |
| M | `SESSION_HANDOFF.md` | 198,786 |
| A | `assets/expert-release.css` | 4,143 |
| A | `assets/learning-catalog.css` | 4,728 |
| M | `assets/oracle-ai-internals.css` | 3,945 |
| M | `assets/portal.css` | 9,450 |
| M | `assets/portal.js` | 43,177 |
| A | `content/academy-learning-paths.js` | 7,613 |
| A | `content/database-expert-data.js` | 1,434 |
| A | `content/expert-agentic-data.js` | 1,266 |
| A | `content/expert-agentic-lessons.js` | 2,619 |
| A | `content/expert-ai-data.js` | 3,886 |
| A | `content/expert-dataguard-lessons.js` | 1,660 |
| A | `content/expert-duality-data.js` | 770 |
| A | `content/expert-duality-lessons.js` | 2,984 |
| A | `content/expert-exadata-lessons.js` | 2,244 |
| A | `content/expert-generative-data.js` | 1,685 |
| A | `content/expert-generative-lessons.js` | 3,427 |
| A | `content/expert-goldengate-lessons.js` | 1,454 |
| A | `content/expert-graph-data.js` | 2,590 |
| A | `content/expert-graph-lessons.js` | 3,083 |
| A | `content/expert-integrity-data.js` | 967 |
| A | `content/expert-integrity-lessons.js` | 3,583 |
| A | `content/expert-materialized-lessons.js` | 3,346 |
| A | `content/expert-ml-data.js` | 1,716 |
| A | `content/expert-ml-lessons.js` | 3,946 |
| A | `content/expert-partitioning-lessons.js` | 1,487 |
| A | `content/expert-rac-lessons.js` | 1,959 |
| A | `content/expert-redo-lessons.js` | 1,752 |
| A | `content/expert-release-catalog.js` | 33,987 |
| A | `content/expert-spatial-data.js` | 1,258 |
| A | `content/expert-spatial-lessons.js` | 4,347 |
| A | `content/expert-transactions-lessons.js` | 3,259 |
| A | `content/expert-vector-lessons.js` | 4,259 |
| M | `content/module-catalog.js` | 2,698 |
| A | `content/normalization-cases.js` | 19,810 |
| A | `content/normalization-forms.js` | 15,410 |
| M | `content/premium-lab-catalog.js` | 2,352 |
| M | `content/runbook-chapters.js` | 3,439 |
| M | `docs/ARCHITECTURE.md` | 40,390 |
| A | `docs/EXPERT_RELEASE_CHECKPOINT.md` | 46,207 |
| A | `docs/EXPERT_RELEASE_INVENTORY.md` | — |
| A | `docs/EXPERT_RELEASE_MODELS.md` | 16,241 |
| A | `docs/EXPERT_RELEASE_PUBLICATION_AUDIT.md` | 9,642 |
| A | `docs/EXPERT_RELEASE_SCOPE.md` | 24,797 |
| A | `docs/EXPERT_RELEASE_SOURCES.md` | 13,473 |
| A | `docs/EXPERT_RELEASE_VALIDATION.md` | 22,127 |
| A | `docs/NORMALIZATION_FORMAL_CORE.md` | 5,297 |
| M | `docs/PREMIUM_VISUAL_CONTRACT.md` | 20,390 |
| A | `docs/academy-agent-presenter.html` | 4,321 |
| M | `index.html` | 69,595 |
| M | `renderer/buffer-cache-scene.js` | 36,092 |
| A | `renderer/database-expert-components.js` | 15,506 |
| A | `renderer/database-expert-scene.js` | 2,507 |
| A | `renderer/expert-agentic-renderer.js` | 6,604 |
| A | `renderer/expert-dataguard-renderer.js` | 2,510 |
| A | `renderer/expert-duality-renderer.js` | 4,795 |
| A | `renderer/expert-exadata-renderer.js` | 2,443 |
| A | `renderer/expert-generative-renderer.js` | 7,930 |
| A | `renderer/expert-goldengate-renderer.js` | 2,623 |
| A | `renderer/expert-graph-renderer.js` | 4,234 |
| A | `renderer/expert-graphics-components.js` | 24,484 |
| A | `renderer/expert-integrity-renderer.js` | 7,475 |
| A | `renderer/expert-materialized-renderer.js` | 3,071 |
| A | `renderer/expert-ml-renderer.js` | 6,142 |
| A | `renderer/expert-partitioning-renderer.js` | 2,578 |
| A | `renderer/expert-rac-renderer.js` | 2,700 |
| A | `renderer/expert-redo-renderer.js` | 2,768 |
| A | `renderer/expert-spatial-renderer.js` | 3,808 |
| A | `renderer/expert-transactions-renderer.js` | 2,039 |
| A | `renderer/expert-vector-renderer.js` | 8,152 |
| M | `renderer/hash-join-premium-renderer.js` | 23,302 |
| A | `renderer/learning-catalog-graphics.js` | 5,178 |
| M | `renderer/nested-loops-renderer.js` | 22,380 |
| A | `renderer/normalization-premium-renderer.js` | 11,669 |
| M | `renderer/premium-execution-scene.js` | 10,961 |
| A | `simulation/database-expert-core.js` | 1,311 |
| A | `simulation/educational-sha256.js` | 2,332 |
| A | `simulation/expert-agentic-engine.js` | 12,198 |
| A | `simulation/expert-dataguard-engine.js` | 7,182 |
| A | `simulation/expert-duality-engine.js` | 8,627 |
| A | `simulation/expert-exadata-engine.js` | 7,912 |
| A | `simulation/expert-generative-engine.js` | 17,075 |
| A | `simulation/expert-goldengate-engine.js` | 7,422 |
| A | `simulation/expert-graph-engine.js` | 8,511 |
| A | `simulation/expert-integrity-engine.js` | 13,350 |
| A | `simulation/expert-materialized-engine.js` | 12,076 |
| A | `simulation/expert-ml-engine.js` | 13,779 |
| A | `simulation/expert-partitioning-engine.js` | 6,192 |
| A | `simulation/expert-rac-engine.js` | 6,584 |
| A | `simulation/expert-redo-engine.js` | 6,650 |
| A | `simulation/expert-spatial-engine.js` | 10,265 |
| A | `simulation/expert-transactions-engine.js` | 8,323 |
| A | `simulation/expert-vector-engine.js` | 14,411 |
| A | `simulation/normalization-engine.js` | 20,255 |
| A | `simulation/relational-dependency-core.js` | 16,785 |
| A | `simulation/relational-modeling-engine.js` | 2,395 |
| A | `tests/academy-learning-paths.test.js` | 2,755 |
| M | `tests/browser-comparison-closeout-qa.js` | 4,711 |
| A | `tests/browser-expert-final-qa.js` | 16,008 |
| A | `tests/browser-expert-release-qa.js` | 11,973 |
| M | `tests/browser-playback-lifecycle-qa.js` | 11,168 |
| M | `tests/browser-premium-qa.js` | 13,436 |
| A | `tests/database-expert-renderers.test.js` | 3,190 |
| A | `tests/educational-sha256.test.js` | 996 |
| A | `tests/expert-agentic-engine.test.js` | 2,182 |
| A | `tests/expert-agentic-renderer.test.js` | 1,647 |
| A | `tests/expert-cluster-offload-engines.test.js` | 3,198 |
| A | `tests/expert-duality-engine.test.js` | 3,478 |
| A | `tests/expert-duality-renderer.test.js` | 1,685 |
| A | `tests/expert-generative-engine.test.js` | 4,429 |
| A | `tests/expert-generative-renderer.test.js` | 2,046 |
| A | `tests/expert-graph-engine.test.js` | 3,419 |
| A | `tests/expert-graph-renderer.test.js` | 1,791 |
| A | `tests/expert-integrity-engine.test.js` | 3,226 |
| A | `tests/expert-integrity-renderer.test.js` | 2,107 |
| A | `tests/expert-materialized-engine.test.js` | 2,741 |
| A | `tests/expert-ml-engine.test.js` | 4,776 |
| A | `tests/expert-ml-renderer.test.js` | 2,846 |
| A | `tests/expert-partitioning-engine.test.js` | 1,866 |
| A | `tests/expert-release-integration.test.js` | 3,136 |
| A | `tests/expert-replication-engines.test.js` | 3,434 |
| A | `tests/expert-spatial-engine.test.js` | 3,825 |
| A | `tests/expert-spatial-renderer.test.js` | 1,737 |
| A | `tests/expert-transactions-engine.test.js` | 2,882 |
| A | `tests/expert-vector-engine.test.js` | 4,101 |
| A | `tests/expert-vector-renderer.test.js` | 2,205 |
| A | `tests/fixtures/master-release-routes.json` | 3,927 |
| A | `tests/normalization-algorithms.test.js` | 4,073 |
| A | `tests/normalization-cases.test.js` | 6,489 |
| A | `tests/normalization-renderer.test.js` | 2,938 |
| A | `tests/relational-dependency-core.test.js` | 8,859 |
| A | `tests/relational-modeling-engine.test.js` | 1,355 |
| M | `tests/visual-execution-inspector.test.js` | 1,955 |
| A | `ui/expert-domain-runtime.js` | 9,559 |
| A | `ui/expert-release-bootstrap.js` | 2,015 |
| A | `ui/expert-release.js` | 26,347 |
| A | `ui/learning-catalog.js` | 7,819 |
| M | `ui/playback-lifecycle.js` | 4,646 |
| M | `ui/premium-catalog.js` | 2,412 |
| M | `ui/premium-lab-runtime.js` | 12,900 |
| M | `ui/presentation-mode.js` | 11,902 |
| M | `ui/visual-execution-inspector.js` | 6,853 |

## Recursos gráficos reutilizados

Doce recursos; 10.726.392 bytes. Siete PNG suman 10.711.971 bytes. Sin hashes duplicados ni gráficos sin referencia. Se conservan los recursos premium previamente aprobados.

| Recurso | Bytes | SHA-256 |
| --- | ---: | --- |
| `assets/favicon.svg` | 328 | `4610928a671c3f3a21f5fa0d5f7865ef70049923be51cdf2524bd4356b25b6ec` |
| `assets/illustrations/ai-internals-tech.png` | 1,254,593 | `734902774e1bc25b0b33522d4dd7f9fa72cb6f50f99eafc78fed4403d1d195e9` |
| `assets/illustrations/architecture-explorer-tech.png` | 1,252,764 | `69c686216d5b54267cc76285ae64a1400af21820552c7741cc4a2748f6457076` |
| `assets/illustrations/buffer-cache-tech.svg` | 4,399 | `b52cd46fec943c6bf50e6b549c40ee9e8eed078eb83a7e3e447d07fa248b8f52` |
| `assets/illustrations/buffer-datafile-premium-v2.png` | 2,817,781 | `09e951203d72d545501d711cd8fd3fdc15a467f9bf23bd72a80b247adb0ae6e4` |
| `assets/illustrations/hash-join-tech.png` | 1,254,680 | `751080367d883aaef8474256c4a293798f37facb0623778235b8973f895383d2` |
| `assets/illustrations/nested-table-premium-v1.png` | 1,599,939 | `f9566b0af8b75c9f5cfe3941222da4e075113b2b6c8f17799e7d4ee9da9279bf` |
| `assets/illustrations/optimizer-cardinality-tech.svg` | 2,536 | `5329214feebae3e187bb007a21ab6d3ef7c18be4989722b21ca697429b15fb97` |
| `assets/illustrations/performance-what-if-tech.svg` | 2,813 | `1cadd6dc469205c637374445c7f527b8de0aca63e5821e1c99565b0ab54d25a3` |
| `assets/illustrations/sql-comparison-tech.png` | 1,297,970 | `5e2e00a9a9fd96b29281b509a51925e307aacd568d1c2320a796d2f1090e7852` |
| `assets/illustrations/sql-intelligence-tech.png` | 1,234,244 | `365a8a943848074bcdd3321e4cc7fb5d4324a148d4f004ad3fdb284c45087cd8` |
| `assets/illustrations/workarea-temp-tech.svg` | 4,345 | `4ee41972ea1f89c9ad2205d073eb8e63bc8ffacae120fd725593b8579c1c8f17` |

## Fuera del repositorio

`/Users/pedrotor/Documents/CODEX/oracle-ai-database-academy-evidence/2026-12-14/`: galería HTML, 105 PNG reales, MP4 sin audio de 16 s, manifiesto de imágenes y mediciones de Comparison/carga gráfica. `/tmp/academy-expert-release/` conserva logs y JSON de QA temporales. No se agregan capturas, grabaciones ni copias de perfiles al repositorio. El respaldo de progreso permanece privado, fuera de esta carpeta de evidencias, y ya se restauró en Chrome.

## Reutilización y alcance

OraclePremiumGraphics conserva materiales/PNG y añade interiores específicos; PremiumExecutionScene mantiene geometría nativa y montaje reutilizable. El builder/timeline y el coordinador de reproducción existentes se reutilizan; no hay segundo reloj lógico. Los modelos nuevos están aceptados en EXPERT_RELEASE_SCOPE.md. No se cambia main ni se ejecuta merge con este inventario.
