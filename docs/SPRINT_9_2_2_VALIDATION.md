# Sprint 9.2.2 — Premium Hash Join

Implementación local para **revisión visual del usuario**, 10 de diciembre de 2026. Rama `feature/visual-data-flow`. Sin commit, push, PR, merge ni despliegue.

## Laboratorio

Abrir `http://127.0.0.1:8765/#hash-join-premium` o el enlace **Abrir Premium Hash Join** del capítulo HASH JOIN Engine. Los controles incluyen Play, Pause/Resume, Previous/Next/Reset, 1×/2×/4×, selección directa y tres escenarios.

Dos chasis tridimensionales reutilizan el PNG local original aprobado de Nested Loops. Hash Engine, memoria, buckets, comparador, paquetes, Results, iluminación y conductos son SVG funcional. Se reutilizan definiciones, materiales metálicos, PCB, vidrio, fondo, slots, tubos y acoplamientos de `OraclePremiumGraphics`, sin regenerar ni degradar activos aprobados. No se necesitaron activos raster adicionales.

Paleta: conductos azul/cian; tránsito ámbar `#ffc857`; coincidencia/recepción esmeralda `#3ee6a0`; ausencia coral `#ff7a90`; estados inactivos gris metálico `#8298aa`. Las etiquetas y el inspector explican los estados además del color.

## Fidelidad al modelo

- `OracleHashJoinEngine.createTimeline()` es la única fuente de eventos y resultados del laboratorio premium. Se mantienen los tres escenarios de `content/hash-join-scenarios.js`.
- El motor usa un Map por clave no nula. Los buckets visibles corresponden exactamente a esas claves; no se crea una función hash, índice de bucket, colisión ni métrica de comparación no modelados. Las posiciones pendientes son alojamientos gráficos, sin clave asignada hasta la recepción.
- HASH_BUILD transporta la fila identificada, recorre la entrada y el conducto hasta su posición en memoria. El snapshot conserva el estado anterior hasta la llegada; la misma identidad continúa como fila residente.
- HASH_PROBE transporta únicamente la fila Probe hasta el puerto del bucket o la compuerta de consulta sin bucket. El comparador consulta por referencia lógica los IDs `matches` del evento. Las filas Build permanecen en memoria; no se animan copias ni candidatos fallidos.
- EMIT_ROW transporta únicamente el par declarado y lo incorpora a su propia posición de Results al llegar. Se conserva la multiplicidad de duplicados y la semántica de NULL.
- SPILL_TEMP muestra su marca y explicación existentes. El motor no define expulsión, escritura ni relectura, por lo que no se inventan rutas TEMP ni se eliminan filas del mapa conceptual.
- Las subdivisiones de presentación utilizan el progreso normalizado del mismo evento y el controlador requestAnimationFrame existente. No hay segundo timeline ni resultados calculados por temporizadores. Las métricas del motor se rotulan ilustrativas.

## Geometría y controles

Cuatro rutas semánticas: Build → Hash Engine, Probe → Hash Engine, Hash Engine → bucket/compuerta y comparación → Results. Cada ruta declara ID, nodos, `d`, dirección, eventos y objeto transportado. El `d` existe una vez; todas las capas y máscaras del tubo usan `<use>` sobre ese path. Los paquetes y conectores utilizan `getTotalLength()` / `getPointAtLength()` y la tangente. Las entradas y el conducto compartido tienen el mismo punto de unión; no hay salto de coordenadas al cambiar de tramo.

Pruebas en Chrome local:

| Comprobación | Resultado |
|---|---|
| 175 posiciones en los tres escenarios | Error geométrico máximo 0 unidades SVG |
| Retail / Finanzas / Warehouse | 3 / 3 / 5 pares; 3 / 3 / 4 filas Build residentes |
| Pause | Progreso y SVG idénticos durante 500 ms |
| Resume, Previous, Next, Reset y selección directa | Correctos |
| Ejecución completa 4× frente a 1× | 3 pares Retail en ambos casos |
| Teclado | Clic + Space sobre Next avanzó dos eventos; foco visible |
| 375 / 768 / 1440, temas claro y oscuro | Sin overflow del documento |
| Móvil | Región interna desplazable; seguimiento del paquete |
| Reduced motion emulado | Play deshabilitado, cero animaciones, Next manual funcional |
| Recursos locales | 97 respuestas HTTP 200; sin fallos |
| IDs del laboratorio premium | Sin duplicados |

Se detectaron tres IDs duplicados preexistentes fuera de este laboratorio en Architecture Explorer (`architectureSvgTitle`, `architectureSvgDescription`, `architectureArrow`). No se modificó ese módulo; el prefijo del nuevo SVG es independiente.

## Pruebas de código y preservación

**38 pruebas pasan: 37 existentes + `tests/hash-join-premium.test.js`.** La nueva prueba recorre 101 progresos por evento en los tres escenarios, añade duplicados 2×2, NULL y una clave Probe inexistente; verifica identidad, Map, comparación respaldada por eventos, llegada de Build/resultados, invariancia de residentes y ausencia de transferencias TEMP inventadas.

Sintaxis de JavaScript, HTML no vacío, marcadores de merge y `git diff --check`: correctos. Escaneo heurístico de los cuatro archivos runtime nuevos/modificados sin hallazgos de secretos (claves privadas, AWS, GitHub, OpenAI y asignaciones de credenciales). No certifica historial, binarios ni secretos de formatos desconocidos.

Comparación SHA-256 contra el inicio del sprint: todos los motores, escenarios, renderers, UI, estilos y recursos anteriores permanecen byte por byte. El único archivo runtime anterior modificado es `assets/portal.js`, para ruta, carga y navegación del nuevo laboratorio. Buffer Cache, Nested Loops, laboratorio Hash clásico, Comparison y Sort Merge conservan su código. Se ejecutaron sus suites; Sort Merge no se migró.

## Evidencia real

Directorio local temporal: `/tmp/academy-sprint9-2-2/`. Captura mediante `getDisplayMedia` de la propia pestaña Hash Join localhost, sin audio, cámara, micrófono, escritorio ni otras pestañas. No se transmitió a servicios externos. Los helpers de captura y comprobación se ejecutaron solo en DevTools; no forman parte del runtime.

- Cinco porcentajes (0/25/50/75/100) para entrada Build, Build → bucket, entrada Probe, Probe → bucket y emisión → Results: 25 PNG reales. Sus coordenadas y progresos se registran en `capture-metadata.json`.
- Capturas adicionales: ausencia con resultados, Event Inspector, marca TEMP, resultados Warehouse y Reset 1×.
- `browser-validation.json`, `node-suites.txt`, `static-validation.json` y `video-verification.json` conservan los resultados locales.
- MP4 final: `hash-join-premium-1x.mp4`; reproducción completa a 1× con Pause/Resume, Build, Probe, coincidencias, ausencia y recepción de los tres pares Retail. Datos técnicos y hash en el JSON de validación.

Los archivos de `/tmp` son temporales. El MP4 es una grabación de la web, no una infografía ni una animación sintetizada.

## Inventario y siguiente paso

| Archivo | Función |
|---|---|
| `renderer/hash-join-premium-renderer.js` | Rutas, composición SVG y proyección del estado |
| `ui/hash-join-premium-lab.js` | Controles, timeline, inspector y vistas sincronizadas |
| `assets/hash-join-premium.css` | Presentación delimitada al laboratorio premium |
| `assets/portal.js` | Ruta, carga y navegación |
| `tests/hash-join-premium.test.js` | Pruebas específicas del nuevo laboratorio |
| `docs/validation/sprint-9.2.2-results.json` | Resumen verificable y hashes |
| `ROADMAP.md`, `PROJECT_CONTEXT.md`, `docs/VISUAL_ASSETS.md`, `SESSION_HANDOFF.md` | Alcance, reutilización, decisiones y entrega |

Dejar el laboratorio abierto, Retail, oscuro, Reset y 1×, listo para Play. Detenerse para revisión visual; no iniciar Sort Merge ni acciones Git. Validación realizada en Chrome local, sin conexión Oracle ni nueva publicación en GitHub Pages.
