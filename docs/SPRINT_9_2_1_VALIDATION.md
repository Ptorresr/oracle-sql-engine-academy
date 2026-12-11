# Sprint 9.2.1 — Premium Nested Loops Join

**10 de diciembre de 2026.** Implementación funcional en `feature/visual-data-flow`, HEAD `92572b6`, pendiente de revisión visual del usuario. URL directa: `http://127.0.0.1:8765/#nested-loops-join`. Se conserva Sprint 9.1 aprobado; no se migraron Hash Join ni Sort Merge Join. Sin commit, push, PR ni merge.

## Implementación

El laboratorio premium se incorpora al capítulo Comparar operadores, con enlace desde la comparación existente y ruta directa que resuelve la carga diferida. Cada vista del laboratorio consume **un único timeline** generado por el algoritmo `nested` existente; no hay otro timeline visual, motor nuevo, eventos añadidos ni modificación del modelo educativo. El laboratorio Comparison anterior mantiene sus controles y estado independientes como antes.

La escena reutiliza `OraclePremiumGraphics`: materiales, fondo tecnológico, vidrio transparente, máscaras, conductos y acoplamientos. Un chasis local original de `image_gen`, con alpha, aporta superficies metálicas y profundidad a las dos tablas. Todas las filas, claves, luces, tubos, comparación y Results son SVG funcional. No es una infografía ni un fondo raster con partículas.

| Evento existente | Presentación premium |
|---|---|
| READ_BLOCK | Solicitud lógica en texto; no inventa Cache Miss ni lectura física |
| TABLE_ACCESS | Disponibilidad de las filas externas declaradas |
| NESTED_OUTER_ROW | Selección y traslado de la fila Outer por el tubo; queda identificada en el operador |
| INDEX_LOOKUP | Clave hacia Inner; retorno de cada coincidencia declarada hacia Compare Unit; igualdad visible y confirmación verde. Sin coincidencias: indicador rojo, sin resultado inventado |
| EMIT_ROW | Paquete combinado con ambos IDs de procedencia hacia su posición en Results; confirma salida a la llegada |

INDEX_LOOKUP agrupa la búsqueda y no enumera comparaciones fallidas individuales. Las fases de presentación subdividen su progreso sin añadir eventos. Solo se transportan IDs de `event.rowIds`; las fuentes muestran los datos originales del escenario. Cuando `right.indexed` es falso, la escena dice **búsqueda conceptual en tabla**, aunque conserva el nombre de evento contractual. No se representan accesos por índice que el escenario no declare.

Las cuatro rutas semánticas declaran ID, origen, destino, `d`, dirección, eventos compatibles y objeto. Todas las capas visibles y el movimiento comparten el mismo path. La posición/tangente se obtienen con `getTotalLength()`/`getPointAtLength()`. El tubo de salida resuelve la celda desde el número de emisiones anteriores; no usa una trayectoria independiente para el aterrizaje.

La reproducción utiliza `OracleAnimatedDataFlow.createMotionController`, con un único requestAnimationFrame. Play, Pause/Resume, Previous, Next, Reset, selección y velocidad delegan en el mismo índice/progreso. Las vistas Developer, SQL, plan conceptual, Internals, Results e inspector se actualizan juntas; la salida se confirma al llegar el paquete. No hay timers de decoración en producción.

## Validación ejecutada

| Prueba | Resultado |
|---|---|
| Suites existentes + específica | **37/37 pasan: 36 anteriores y 1 nueva** |
| Geometría en Chrome | 20 posiciones medidas sobre rutas de selección, búsqueda, retorno y emisión; error de centro **0**, capas con el mismo `d` |
| Recepción por posición | 11 emisiones entre Retail, Finanzas y Warehouse: endpoints `(1072,620 + 19×posición)` dentro del contenedor |
| Identidad / resultados | IDs declarados en tránsito; pares originales en salida; duplicados 2×2 conservan 4 pares; NULL no inventa coincidencia |
| Play 1× / 4× | Ambas ejecuciones completas producen exactamente el mismo estado y tres resultados en Retail |
| Pause / Resume | Posición/progreso exactos tras 500 ms de pausa; reanuda desde el punto conservado |
| Controles | Previous/Next/Reset y selección directa reconstruyen evento y salida; velocidad conserva posición |
| Responsive | 375/768/1440 en claro y oscuro, sin overflow del documento; seguimiento horizontal/vertical del paquete en móvil |
| Reduced motion | Play deshabilitado, cero animaciones, navegación manual; emulación restaurada |
| Teclado / SVG | Space activa Next; foco visible, región desplazable etiquetada y cero IDs duplicados |
| HTML / sintaxis / diff | Pasan sintaxis JS, HTML no vacío, cero marcadores de merge, enlaces de documentación y git diff --check |
| Secretos | Escaneo heurístico de texto publicable sin hallazgos; excluye ignorados, binarios e historial |
| Recursos | 100 recursos JS/CSS/PNG/SVG locales con HTTP 200 en la sesión de prueba |
| Preservación Buffer Cache | 864 salidas SVG idénticas; PNG, CSS, motor, renderer de vistas y controlador aprobados sin cambios en esta iteración |
| Preservación JOIN | Motor de comparación, Hash Engine, renderer/controller Comparison y estilos previos sin cambios |

La nueva suite comprueba identidad por evento, fases de presentación, entrega al 82 % del intervalo con retención visible posterior, resultados para los tres escenarios, duplicados, NULL, ausencia de índice, escape de datos, destinos y aislamiento de máscaras. El 82 % es una fase de presentación del mismo evento: el paquete llega al 100 % del path y el resto del intervalo permite observar la recepción.

Datos detallados: [validation/sprint-9.2.1-results.json](validation/sprint-9.2.1-results.json). Las comprobaciones locales no equivalen a un despliegue nuevo en GitHub Pages ni a una ejecución Oracle.

## Evidencia real

Doce capturas reales de Chrome DevTools están en `/tmp/academy-sprint9-2-1/`:

- `outer-000.png`, `outer-025.png`, `outer-050.png`, `outer-075.png`, `outer-100.png`.
- `inner-transit.png`, `keys-match.png`, `result-transit.png`, `result-received.png`.
- `no-match-and-results.png`, `warehouse-without-index.png`, `event-inspector-and-results.png`.

La evidencia muestra paquetes tridimensionales en tubos, igualdad de claves, procedencia y ausencia de coincidencia. Los PNG son capturas de la aplicación, no imágenes generadas del diagrama. El informe crudo está en `browser-validation.json`; las salidas de suites, en `node-suites.json`, en el mismo directorio temporal.

**MP4 real completado tras autorización directa del usuario:** `/tmp/academy-sprint9-2-1/nested-loops-premium-1x.mp4`, H.264, 2696×1350, 30 fps, 48,03 s, sin audio. La captura se limitó a la pestaña de Nested Loops; muestra selección, tránsito, igualdad, ausencia, tres resultados, nueva iteración, Pause/Resume y Reset. La pausa conservó exactamente el progreso durante 2499 ms. Una única pista de video, finalizada y liberada; sin micrófono/cámara ni transmisión externa. Conversión y revisión locales; no se modificó código. Los hashes de fuentes siguen coincidiendo con la versión validada. Metadata y verificación en `capture-metadata.json` y `video-verification.json`, dentro del mismo directorio temporal. La grabación anterior estaba bloqueada por revisión automática; la confirmación explícita posterior resolvió ese bloqueo.

## Archivos de esta iteración

| Archivo | Cambio |
|---|---|
| `renderer/nested-loops-renderer.js` | Nuevo: proyección de eventos, rutas, componentes SVG, tablas y movimiento |
| `ui/nested-loops-lab.js` | Nuevo: un timeline, controles, vistas e inspector |
| `assets/nested-loops-lab.css` | Nuevo: estilos premium acotados al laboratorio |
| `assets/illustrations/nested-table-premium-v1.png`, `.md` | Nuevos: chasis local y procedencia/prompt |
| `tests/nested-loops.test.js` | Nueva suite específica |
| `renderer/buffer-cache-scene.js` | Extensión opcional de namespace/extensión de máscaras para varias rutas; salida Buffer idéntica |
| `assets/portal.js`, `index.html` | Ruta y cargador local; versión de recursos 13 |
| `PROJECT_CONTEXT.md`, `ROADMAP.md`, `docs/PREMIUM_VISUAL_CONTRACT.md`, `docs/VISUAL_ASSETS.md`, `docs/SPRINT_9_2_JOIN_PROPOSAL.md`, `SESSION_HANDOFF.md` | Estado, alcance y continuidad |
| Este documento y `docs/validation/sprint-9.2.1-results.json` | Evidencia y resultados |

Se conservaron todos los cambios previos de Sprint 9.1. No se incorporaron dependencias, backend, conexiones SQL ni recursos remotos. El chasis original queda documentado; el activo aprobado de Buffer Cache no se regeneró.

## Límites y revisión

La búsqueda es una abstracción agregada del motor existente; no se muestra una traza de candidatos descartados ni se deducen costes reales. En móvil se desplaza la región del diagrama para conservar detalle. Las capturas temporales pueden desaparecer; el informe y hashes quedan en el repositorio. El siguiente paso es recibir la revisión visual del usuario; Hash y Sort Merge permanecen fuera de alcance.
