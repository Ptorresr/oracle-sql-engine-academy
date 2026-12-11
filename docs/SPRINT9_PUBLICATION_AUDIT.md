# Sprint 9 — Auditoría definitiva de publicación

**READY para publicar la rama y abrir el Pull Request.** Cierre del 11 de diciembre de 2026 en `feature/visual-data-flow`. S9-A01/A02 corregidos y revalidados; S9-A03/A04 resueltos en este cierre. **54/54 suites Node correctas**, sin fallos ni omitidas. El usuario autoriza commit, push y PR hacia main; no autoriza merge, cambios directos en main ni Sprint 10.

Este informe fija la auditoría local previa al commit. El hash publicado, el PR y los resultados remotos de Actions se verifican después y se informan en el PR y en la entrega; no se presentan checks previstos como si ya se hubieran ejecutado.

## 1. Resultado y alcance

Sprint 9 unifica los 15 capítulos con OraclePremiumGraphics, recursos locales, tubos transparentes y geometría compartida. Incluye Premium Buffer Cache, Nested Loops, Hash Join, Sort Merge, JOIN Comparison, PGA/Workareas/TEMP, Optimizer & Cardinality, Execution Plan Diagnostics, Performance What-If, Visual Execution Inspector, seis tarjetas JOIN y 12 fuentes de Presentation Mode. Los cinco flujos AI y las arquitecturas siguen siendo modelos educativos locales.

El cierre conserva los 41 archivos existentes de `content/` y `simulation/` y los 45 archivos de renderizado de escenas/ilustraciones auditados, salvo el renderer de los paneles secundarios de Comparison, cuyo resaltado se corrige expresamente. Se preservan las escenas premium, PNG, rutas, contratos de eventos, SQL, resultados y la identidad de objetos. No se introducen funcionalidades educativas nuevas, librerías, paquetes, backend ni conexiones a Oracle.

## 2. Seis paneles secundarios de Comparison

| Panel | Clasificación del pendiente | Resultado |
|---|---|---|
| A · Developer | Inconsistencia visual / incumplimiento premium | Cerrado: superficie metálica, profundidad, filas legibles y actividad ámbar con borde e identidad textual |
| B · Developer | Inconsistencia visual / incumplimiento premium | Cerrado: mismo contrato, entradas y salida del propio track |
| A · Execution Plan | Defecto funcional de resaltado + inconsistencia visual / contrato | Cerrado: operador activo derivado del tipo de evento, materiales premium y etiqueta accesible |
| B · Execution Plan | Defecto funcional de resaltado + inconsistencia visual / contrato | Cerrado: misma corrección; TABLE ACCESS visible para los eventos de entrada ya existentes de Merge |
| A · Internals | Inconsistencia visual / incumplimiento premium | Cerrado: contadores originales en celdas metálicas legibles, métricas ilustrativas conservadas |
| B · Internals | Inconsistencia visual / incumplimiento premium | Cerrado: mismas superficies, métricas propias e independencia preservada |

Los paneles habían quedado fuera del selector de superficies; el Design System anterior imponía fondos planos. Se incorporan al decorador premium idempotente, sin decorar las escenas aprobadas de Buffer/Nested/Hash. El estado activo de Execution Plan dependía de palabras de `label`: `Build: clave...` no contenía `HASH`, por ejemplo. Ahora lo determina exclusivamente el evento nativo; no se inventan operadores, eventos ni transferencias. La regresión recorre todos los eventos de los tres métodos en los tres escenarios, incluso con textos independientes del operador. El timeline añade nombre accesible y `aria-current` al paso vigente. El indicador del evento conserva contraste en tema claro.

**Mejoras opcionales futuras:** permitir plegar cada panel o ajustar su densidad; afinar perfiles y presupuestos de rendimiento en hardware representativo. No son defectos pendientes ni modelos educativos implementados. Se conserva el contenido textual accesible de estas vistas; no se duplica la arquitectura tridimensional principal dentro de cada panel.

## 3. Ciclo de vida preservado

S9-A01: Buffer no cancelaba todos sus timeouts/RAF al salir y un callback obsoleto podía sobrevivir a una reanudación. Se mantiene la cancelación por generación y la pausa exacta del controlador original.

S9-A02: la coincidencia de rutas por prefijo aceptaba Challenges como Explorer y volver podía resetear Finanzas a Retail. Se mantienen rutas exactas, pausa por contexto y retorno al grafo/posición elegidos.

`OraclePlaybackLifecycle` coordina 12 fuentes y dos narrativas sin otro timeline ni reloj educativo. Navegar, Back/Forward, ocultar la pestaña, salir de Presentation o activar reduced motion pausa la fuente. Regresar nunca inicia Play ni resetea. Comparison y What-If autorizan sus dos tracks dentro de un único contexto activo. El coordinador invalida callbacks anteriores antes de Resume; no acumula listeners.

Chrome revalida 12/12 contextos, estado y DOM inactivos sin cambios durante la ventana observada, APIs inactivas bloqueadas, retorno pausado, Resume manual y Reset. 12/12 fuentes Presentation y 36 cambios rápidos pasan. Ocultación real de Comparison: ambos tracks se detienen, mantienen exactamente el fingerprint al volver y después de otros 350 ms, sin autoplay. Se conserva además la evidencia real anterior de visibilidad de Buffer/Explorer y las pruebas deterministas de visibilidad para todas las fuentes.

## 4. Validación final

- `node --test tests/*.test.js`: **54/54 archivos correctos**, cero fallos/omitidos. Incluye las 53 suites previas y `comparison-render-lifecycle.test.js`; amplía la regresión de `join-comparison-renderer.test.js`.
- Comparación: nueve combinaciones canónicas, independencia/sincronía A/B, Pause/Resume exacto, Previous/Next/Reset, selección directa y cambio de velocidad. La última corrección de operador se revalida en Chrome con otras 65 posiciones y todos sus controles.
- **1.434 comprobaciones geométricas sin error de centro reportado:** 1.414 nativas más 20 en Presentation. Son posiciones muestreadas a 0/25/50/75/100 %, no 1.434 rutas distintas. Se preserva la evidencia original y se repite el barrido completo en este cierre.
- 15 capítulos y 30 rutas; seis JOIN con resultados 3/4/4/5/12/3 y NULL 0/1/1/2/0/1. Controles, progreso, Back/Forward y evaluador de Challenges originales preservados.
- 12 fuentes de Visual Execution Inspector; selección real `build:c1`, evento `5 · HASH_BUILD`, misma identidad entre 25 % y 75 %.
- **375, 768 y 1440 px × claro/oscuro:** seis combinaciones, seis paneles con gradientes premium, encabezados legibles y sin overflow del documento/superficies. Los panoramas internos siguen siendo desplazables.
- Reduced motion real emulado: las 12 fuentes conservan la posición, Play bloqueado, navegación manual y Reset funcionales; ninguna animación CSS en ejecución. Preferencia restaurada.
- JavaScript e inline, entrada HTML no vacía, recursos relativos/locales HTTP 200, secretos, marcadores, conflictos y `git diff --check` revisados por el cierre estático.

La única excepción en el log exploratorio es una aserción de QA ejecutada antes de que el MutationObserver decorara tarjetas recién reemplazadas. Tras esperar su microtarea, las seis superficies pasan en toda la matriz. Se conserva el error exploratorio en los datos crudos con su explicación; no se cuenta como error runtime de la aplicación ni se borra del registro.

[Resultados estructurados](validation/sprint9-publication-audit-results.json) · [Inventario completo](validation/sprint9-publication-audit-inventory.csv). Evidencia local: `/tmp/academy-sprint9-closeout/`, más los checkpoints `/tmp/academy-sprint9-lifecycle/` y `/tmp/academy-visual-consistency/`. Ninguna captura o grabación de QA entra al repositorio. Los helpers de `tests/browser-*.js` son herramientas manuales mantenidas, no se cargan por el runtime.

## 5. CI

Se amplía `.github/workflows/static-check.yml`, reutilizando `actions/checkout@v4` y Node ya disponible en `ubuntu-latest`. En push y pull_request ejecuta un job **Node regression suites** con versión real de Node en el log, sintaxis de todos los JS versionados y `node --test tests/*.test.js`. El glob incluye automáticamente futuras suites del cierre. Se conserva el job de checks estáticos. No hay instalación npm ni nuevas acciones/dependencias externas.

La prueba local y la configuración están verificadas. **Los checks remotos solo se declaran correctos después del push y de observar Actions en GitHub.** El merge requiere sus resultados reales verdes; no se realiza merge en esta tarea.

## 6. Rendimiento y optimizaciones acotadas

Comparison conserva el contenedor de escenas, su panorama, foco y elección de apilar. Una escena se vuelve a montar solo cuando cambia su timeline o evento; avanzar A no reconstruye el SVG/rutas de B. El progreso sigue usando los mismos paths nativos. Se conservan tablas cuando solo cambia la fase gráfica y se actualiza el Inspector por separado. Controles y textos no escriben valores iguales en el DOM. Se invalida correctamente al cambiar escenario/algoritmo. La selección visual y el selector de track activo ahora coinciden.

La regresión Node prueba estas conservaciones con UI, controlador A/B y motor reales; solo reemplaza el pintado SVG nativo. Chrome confirma identidad del SVG de B y del contenedor, y conserva la vista apilada al avanzar A. No se alteran los motores, geometrías ni el scheduler por esta optimización.

Medición local Chrome con DevTools, localhost, 1440×1046 CSS, DPR 2, 1×, sin throttling: ventana de 6 s, Hash A en índice 3/progreso .2 (`TABLE_ACCESS`) y Merge B en índice 8/progreso .2 (`SORT_INPUT`), sincronizados. Una referencia y tres muestras posteriores; no constituyen un benchmark estadístico ni FPS presentados.

| Muestra | rAF mediana / p95 / máximo ms | Tareas largas / duración total | Mutaciones childList | SVG añadidos |
|---|---|---|---:|---:|
| Referencia previa | 19,9 / 30,3 / 60,3 | 1 / 51 ms | 1001 | 11 |
| Posterior inmediata al montaje | 10 / 11 / 120,2 | 2 / 161 ms | 726 | 5 |
| Posterior con estado estabilizado | 10 / 11 / 49 | 1 / 71 ms | 733 | 5 |
| Versión final, estado estabilizado | 10 / 11 / 40,9 | 0 / 0 ms | 726 | 5 |

Se reducen reconstrucciones y escrituras redundantes observadas; **no se garantiza ausencia de tareas largas**. La muestra inmediatamente posterior inicia sin el tiempo de asentamiento de la referencia; se conserva y no se oculta su pausa de 120,2 ms. Las ventanas terminan con progresos ligeramente distintos según la cadencia, por lo que sus mutaciones no representan cantidades idénticas de frames. El control experimental y el hardware no permiten promesas generales. El renderer aún necesita crear la escena del nuevo evento; cachear globalmente proyecciones/geometrías requeriría un cambio más amplio y queda fuera del cierre.

Se conservan las mediciones previas: Comparison 2 tareas/144 ms en ~5 s; Buffer escritorio un intervalo rAF de 260,1 ms sin longtask asociada; Explorer 52/96 ms en escritorio/ancho móvil emulado. FCP 320 ms y loadEventEnd 1616,1 ms corresponden a aquella recarga local, no a Pages ni a readiness completa. No se convierten en métricas de la versión final sin nueva medición.

Al terminar la sesión de QA, la UI de Chrome marcó la pestaña como «High memory usage · 828 MB». Es un indicador orientativo del navegador, sin GC controlado, atribución ni serie temporal; no demuestra una fuga ni se presenta como medición de memoria nativa. Perfilar la memoria y la carga acumulada de los capítulos queda como trabajo futuro acotado por evidencia.

No se midieron CPU/GPU, energía, memoria nativa, fugas prolongadas, red lenta ni dispositivos móviles físicos. 375 px es emulación en el equipo local. Se recomienda un perfil posterior con presupuestos y hardware representativo, sin rebajar gráficos ni precisión educativa.

## 7. Recursos y seguridad

12 gráficos locales, **10.726.392 bytes (10,23 MiB)**; dos PNG premium **4.417.720 bytes (4,21 MiB)**. Los recursos aprobados conservan sus hashes y procedencia local documentada. No hay duplicados binarios exactos. PNG premium de 1024×1536 y 1448×1086; otros PNG de 1280×720, SVG vectoriales. Las referencias runtime se mantienen locales/relativas y se versionan a v17 para el cierre.

Sin archivos temporales, MP4/WebM/capturas QA, secretos candidatos ni marcadores de merge entre los archivos propuestos. No hay paquetes nuevos, URLs de servicio runtime externas, backend, LLM o conexión Oracle. Los URLs de documentación/licencias y el namespace SVG no son llamadas runtime. El escaneo es heurístico, no una certificación de ausencia absoluta de secretos.

## 8. Hallazgos y limitaciones

| Hallazgo | Severidad / resultado definitivo |
|---|---|
| S9-A01 | Alta original: cerrado, corrección y regresión de Buffer preservadas |
| S9-A02 | Alta original: cerrado, Explorer/Challenges y retorno sin reset preservados |
| S9-A03 | Media: seis superficies corregidas y revalidadas; resaltado de operador y contraste corregidos |
| S9-A04 | Media: regresiones completas y CI con todas las suites implementado; observar ejecución remota en el PR |
| S9-A05 | Baja: documentación vigente consistente; checkpoints antiguos identificados como históricos |
| S9-A06 | Observación no bloqueante: optimización acotada medida; pausas ocasionales y límites de medición documentados |

**No hay bloqueadores locales abiertos.** Trabajo futuro no implementado: B-Tree y ROWID físicos, Index Unique Scan, Index Range Scan, subconsultas, CTEs y funciones de ventana como módulos dedicados. Operadores importados y primitivas gráficas no equivalen a esos modelos.

Accesibilidad: controles/foco/reduced motion/ARIA revisados, sin certificación WCAG exhaustiva; se conservan límites heredados de atajos dentro de formularios y panoramas. No se garantiza arranque frío offline: no se añade service worker. Sin validación física móvil, Safari/Firefox, sesiones largas ni despliegue de esta rama a Pages. Los MP4 históricos TEMP/What-If no prueban sus últimos ajustes gráficos.

## 9. Git, inventario y publicación

Rama `feature/visual-data-flow`; `git fetch origin` ejecutado correctamente durante el preflight. Base HEAD y origin/main: `92572b64cdd5f906ae63764edcbdcfdf7122f935`, sin divergencia ni conflictos. Inventario completo: **240 archivos regulares; 116 en el commit propuesto (81 nuevos y 35 modificados), 124 sin cambios** frente a origin/main. Estado, bytes y SHA-256 en el CSV enlazado. El CSV/JSON omiten su propio hash/tamaño para evitar autorreferencia.

El staging se limita al manifiesto revisado de Sprint 9: código, estilos, dos recursos premium con procedencia, pruebas y documentación. El commit autorizado usa `feat: introduce premium visual execution and data flow experience`; push normal de la rama y PR hacia main. La verificación posterior comprobará contenido del commit, árbol limpio, referencia remota y checks. No se toca main ni se ejecuta merge. No se inicia Sprint 10.

**Recomendación: publicar la rama y abrir el PR; merge recomendado cuando los checks remotos estén verdes y la revisión del diff lo confirme.** Las limitaciones de rendimiento, accesibilidad y modelos futuros quedan expresas. Aplicación local verificada abierta en Comparison, detenida, reiniciada a 1× y lista para Play; 12 fuentes en índice 0/progreso 1, sin helpers de QA ni emulación/DevTools y tema previo claro restaurado.
