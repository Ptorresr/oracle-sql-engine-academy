# Sprint 9 — Validación integral local

**Checkpoint histórico; no determina la publicación vigente.** Conserva las mediciones anteriores de 48 suites y MP4. La [auditoría definitiva](SPRINT9_PUBLICATION_AUDIT.md) registra READY para publicación, 54/54 suites, cierre A01–A04, seis paneles Comparison corregidos y CI Node. Las mediciones anteriores no prueban cambios posteriores. B-Tree/ROWID, Index Unique/Range Scan, subconsultas, CTEs y ventanas dedicados siguen pendientes.

Fecha: 10 de diciembre de 2026. Rama `feature/visual-data-flow`, HEAD `92572b6`. Implementación local para revisión visual del usuario; no publicada. Sin commit, push, PR ni merge. La autorización global reemplaza las pausas individuales de los checkpoints anteriores. Se preserva el trabajo previo del usuario.

## Estado y alcance

| Incremento | Entrega local | Límite educativo |
|---|---|---|
| 9.1 Buffer Cache | Diseño aprobado preservado; Presentation usa escena y progreso reales | FIFO y lecturas conceptuales del escenario; sin Oracle real |
| 9.2.1 Nested Loops | Diseño preservado e integrado con Presentation/Inspector | INDEX_LOOKUP agregado; no candidatos ni comparaciones adicionales |
| 9.2.2 Hash Join | Diseño preservado; reutilizado en Comparison y capítulo Hash original | Buckets del Map por clave, sin función hash ni colisiones inventadas |
| 9.2.3 Sort Merge | Dos tablas, entradas ordenadas, Merge, comparación y Results | Los tres datasets ya están ordenados; no swaps ficticios. Duplicados/NULL y multiplicidad del motor |
| 9.2.4 JOIN Comparison | Dos escenas, tres métodos, tracks propios y modos sincronizado/independiente | Equivalencia de pares canónicos; duración no representa benchmark |
| 9.3 PGA / Workareas / TEMP | Memoria, procesamiento, TEMP premium y resultados; ida/retorno geométrico | Optimal/One-Pass/Multi-Pass existentes; lote TEMP-EDUCATIONAL, sin bytes/particiones inventados |
| 9.4 Index & Table Access | Mejora de acceso lógico en Buffer/Nested/Optimizer y cobertura documentada | **No implementa B-Tree, Unique/Range Scan ni ROWID físicos:** faltan motores/escenarios aceptados |
| Optimizer & Cardinality | Entradas, estadísticas, estimador, alternativas y muestra lógica | Cálculo derivado separado de observación declarada; no reproduce CBO |
| Execution Plan Diagnostics | Árbol premium del plan importado, selección, métricas y evidencia | Parser/analyzer originales; recorrido diagnóstico sin filas/I/O animados |
| 9.5 Performance What-If | Escenas por etapa/track, parámetros propios y diferencias derivadas | No mezcla métricas de etapas; comparabilidad exige población/resultado declarados |
| 9.6 Visual Execution Inspector | Selección de filas, bloques, celdas/buckets, operadores, rutas y resultados disponibles | Lee evento y selección; no crea otro estado educativo ni nodos B-Tree ficticios |
| 9.7 Integración global | Catálogo navegable, 15 capítulos, AI, arquitectura, vistas narrativas y Presentation | Las figuras estáticas/semánticas conservadas no se presentan como simulaciones nuevas |

Para la brecha de índices: [SPRINT9_INDEX_ACCESS_COVERAGE.md](SPRINT9_INDEX_ACCESS_COVERAGE.md). Los nombres INDEX RANGE SCAN o TABLE ACCESS BY INDEX ROWID pueden aparecer como operadores de un plan importado; eso no constituye una traza de navegación del índice.

## Biblioteca y geometría

`OraclePremiumGraphics` conserva su base aprobada y añade componentes metálicos, tabla premium, módulo/celda de memoria, paquetes estructurados, motores SQL/Nested/Hash/Sort/Merge, bucket, comparación, Results, TEMP y primitivo gráfico B-Tree. Se reutilizan los dos PNG image_gen aprobados, con puertos, datos e interacción SVG. No se generaron bitmaps nuevos ni se añadieron dependencias.

`OraclePremiumExecutionScene` comparte `route.d` entre vidrio multicapa, reflejos, acoplamientos, iluminación y muestreo nativo `getTotalLength`/`getPointAtLength`. Direcciones forward/reverse, proporciones y tangentes permanecen explícitas. Los IDs de objetos y procedencia no cambian durante el recorrido. En TEMP el bloque recibido se dibuja sobre la capa de cristal/acoplamiento para conservar legibilidad; la copia recibida conserva el mismo símbolo y color de identidad.

Los proyectores reciben evento/snapshot/progreso. rAF solo presenta el timeline original. El par A/B coordina los tracks ya existentes; no agrega eventos. Presentation Mode delega en esos controladores, sin otro rAF. La selección del Inspector no muta el modelo. Las dependencias de cálculo, relaciones de arquitectura, permisos y operadores diagnósticos solo activan conexiones cuando no existe transporte respaldado.

## Pruebas ejecutadas

- `node --test tests/*.test.js`: **48 archivos de prueba, 48 pasan, 0 fallan**. Base inicial 38; diez suites nuevas para las migraciones. Pruebas de determinismo, resultados, NULL, duplicados, límites de eventos, proyección, replay y controladores.
- Hashes contra el checkpoint inicial: **40 archivos existentes de simulation/content sin cambios**. `buffer-cache-scene.js` y `nested-loops-renderer.js` conservan sus bytes. La adaptación del renderer Hash mantiene paridad de 380 snapshots del laboratorio dedicado.
- Navegador Chrome real: geometría SVG exacta, identidad, selección directa, Pause/Resume, Previous/Next/Reset y velocidad. Pause verifica igualdad de progreso y SVG; las grabaciones incluyen una pausa de 900 ms por laboratorio.

| Escena | Posiciones nativas verificadas | Error máximo de centro |
|---|---:|---:|
| Sort Merge | 135 | 0 |
| JOIN Comparison | 65 | 0 |
| Workarea / TEMP | 80 | 0 |
| Optimizer | 55 | 0 |
| What-If A/B | 395 | 0 |
| Cinco flujos AI | 50 | 0 |
| HASH JOIN del capítulo original | 175 | 0 |

Diagnostics y Architecture no crean paquetes de filas para sus eventos; no se contabilizan posiciones artificiales. Presentation comprueba 12 fuentes con progreso compartido y pausa exacta. Los muestreos incluyen 0/25/50/75/100 y rutas curvas en ambos sentidos.

JOIN Comparison pasó nueve combinaciones escenario/métodos con resultados canónicos equivalentes. What-If verifica independencia de estado/parámetros y comparabilidad, además de las etapas Buffer/Optimizer/Workarea. El simulador narrativo conserva los seis resultados JOIN de 3/4/4/5/12/3 filas y su semántica NULL.

- Responsive: **375, 768 y 1440 px**, temas claro/oscuro, sin desbordamiento del documento; panorama interno en móvil. Se corrigieron overflow de hallazgos diagnósticos y la grilla Architecture.
- Reduced motion emulado: reproducción automática deshabilitada, cero animaciones en ejecución, navegación manual y Reset de las 12 fuentes funcionales. Preferencia restaurada.
- Teclado nativo: Tab/Shift+Tab dentro de Presentation, flecha derecha, Escape y restauración de foco; también después del rerender de Architecture.
- Integración: **30 rutas**, 15 capítulos conservados, Back/Forward, hashes, progreso acotado, scripts cargados una sola vez, cero IDs duplicados y cero referencias ARIA rotas. Barrido final: **126 solicitudes de recursos locales HTTP 200 (incluidos helpers manuales de QA)**, sin errores de ejecución del runtime. Los helpers de QA se excluyen del conteo de scripts de producción.
- Rendimiento visual: muestra rAF de 1,2 s, 121 callbacks, mediana 10 ms, p95 11 ms, ninguno mayor de 50 ms en ese equipo. Es una muestra local de presentación, no un benchmark Oracle ni una garantía para otros dispositivos. Tras recargar y retirar los helpers, el heap JS informado por Chrome fue de 17.0 MiB y 13467 nodos DOM; es una lectura puntual, sin forzar GC ni afirmar ausencia de fugas en sesiones prolongadas.
- Sintaxis: 148 JS y dos scripts inline; HTML no vacío, sin marcadores de merge, `git diff --check` limpio. Escaneo heurístico de secretos sin candidatos; no equivale a una certificación de seguridad.

Los reportes JSON condensados se conservan en [validation/sprint9-final-results.json](validation/sprint9-final-results.json). Logs y resultados completos están fuera del repositorio en `/tmp/academy-sprint9-complete/`.

## Revisión de los 15 capítulos

| Capítulo | Tratamiento |
|---|---|
| 01 Qué es | Contenido y figura conceptual preservados |
| 02 Cómo funciona | Figuras de conjuntos preservadas, con límites sobre duplicados/NULL |
| 03 Simulador | Snapshots premium de las cuatro etapas originales; resultados y SQL conservados |
| 04 HASH JOIN | Escena premium con el timeline original, vistas e Inspector |
| 05 Comparar operadores | Comparison premium más laboratorios Nested y Sort |
| 06 Casos reales | Tres casos, contenido y SQL preservados |
| 07 Para DBAs | Contenido y referencias preservados |
| 08 Motor interno | Snapshots premium de las etapas narrativas originales |
| 09 AI SQL Intelligence | Diagnostics premium, parser/analyzer y evidencia conservados |
| 10 AI Learning Lab | Planos vectoriales 2D conservados: son espacio semántico, no paquetes en tubos |
| 11 Comprueba | Actividad y progreso preservados |
| 12 AI Database Internals | Cinco motores locales conservados; escena funcional de evento/objetos declarados |
| 13 Architecture Explorer | Relación activa premium; grafo editable, políticas y evaluador conservados |
| 14 Architecture Challenges | Actividades preservadas; IDs SVG aislados por instancia |
| 15 Database Performance | Buffer, Workarea, Optimizer y What-If premium; Diagnostics reutilizado |

## Evidencia real y demostración

Directorio principal: `/tmp/academy-sprint9-complete/final-evidence/`. La evidencia incremental permanece en subdirectorios `sort`, `comparison`, `workarea`, `optimizer`, `diagnostics`, `whatif`, `ai`, `architecture`, `legacyHash`, `legacy`, `presentation`, `integration`.

- **32 PNG** de la pestaña real en la captura final inicial, más `workarea-received-final.png` que verifica el orden de capas corregido. Incluye las cinco posiciones de escritura TEMP, lectura TEMP y emisión de Optimizer; capturas de todos los laboratorios premium y catálogo. Las cinco posiciones Sort/Comparison también están en sus carpetas incrementales.
- **13 MP4 reales**, H.264, captura original de pestaña con MediaRecorder y conversión local con ffmpeg existente. Recorridos completos a **1×**, todos los eventos visitados y Pause/Resume verificado. Sin audio, micrófono, cámara, escritorio ni otras pestañas; sin transmisión externa. Acceso liberado al finalizar.
- `capture-metadata.json`, WebM original, TAR y `video-validation.json` conservan trazabilidad. Decodificación completa de los 13 MP4 correcta; 468,76 s totales. Hashes SHA-256 en el JSON de validación.
- La tanda inicial de videos precede únicamente al ajuste final de orden de capas de bloques recibidos. El movimiento y los resultados son los mismos; las tomas TEMP/What-If requieren actualización para reflejar esa recepción más legible. La revisión automática rechazó iniciar otra captura al interpretar que faltaba autorización específica. Se solicitó esa autorización, sin eludir el bloqueo. No presentar esos dos MP4 como evidencia de la capa final mientras la nueva toma siga pendiente.

Aplicación: `http://127.0.0.1:8765/#premium-tour`. El catálogo permite entrar a cada experiencia y presionar Play; tema oscuro, controles reiniciados a 1× al cierre. El servidor local permanece activo. No se publica nada en GitHub Pages en esta tarea.

## Inventario de archivos

Archivos creados durante esta continuación:

| Área | Archivos |
|---|---|
| Catálogo y estilos | `content/premium-lab-catalog.js`, `assets/premium-execution.css` |
| Primitivas/escena | `renderer/premium-graphics-components.js`, `renderer/premium-execution-scene.js` |
| Proyectores | `renderer/{sort-merge,workarea,optimizer,plan,performance}-premium-renderer.js`, `renderer/premium-event-renderer.js`, `renderer/legacy-premium-renderer.js` |
| Runtime/UI | `ui/premium-lab-runtime.js`, `ui/sort-merge-premium-lab.js`, `ui/premium-pair-controller.js`, `ui/premium-join-comparison.js`, `ui/premium-timeline-playback.js`, `ui/visual-execution-inspector.js`, `ui/premium-integration.js`, `ui/premium-legacy-views.js`, `ui/premium-catalog.js` |
| Pruebas nuevas | `tests/{sort-merge-premium,premium-pair-controller,premium-join-comparison,workarea-premium,optimizer-premium,plan-premium,performance-premium,visual-execution-inspector,premium-event-renderer,premium-global-integration}.test.js` |
| Helpers manuales | `tests/browser-premium-{qa,integration-qa,capture,evidence}.js`; excluidos del runtime |
| Documentación | Este informe, `SPRINT9_EXECUTION_STATUS.md`, `SPRINT9_INDEX_ACCESS_COVERAGE.md`, `validation/sprint9-final-results.json` |

Archivos existentes adaptados: `assets/portal.js`, `index.html`, `ui/{join-comparison-lab,workarea-temp-lab,optimizer-cardinality-lab,performance-what-if-lab,sql-intelligence-lab,oracle-ai-internals-lab,architecture-explorer,hash-join-visualizer,presentation-mode,buffer-cache-lab,nested-loops-lab,hash-join-premium-lab}.js`, `renderer/{hash-join-premium-renderer,animated-data-flow-renderer,performance-what-if-renderer,architecture-canvas-renderer}.js`, `assets/{sql-intelligence,architecture-explorer,presentation-mode}.css`, `tests/architecture-renderer.test.js`, `ROADMAP.md`, `PROJECT_CONTEXT.md`, `SESSION_HANDOFF.md`, `docs/{ARCHITECTURE,PREMIUM_VISUAL_CONTRACT,VISUAL_ASSETS}.md`.

El árbol Git contiene además los archivos premium y cambios anteriores a esta continuación. No se revirtieron ni se atribuyen todos los cambios respecto a HEAD a esta tarea. No hay modificaciones nuevas a motores/datasets existentes. Las evidencias audiovisuales quedan fuera del repositorio.

## Limitaciones y siguiente decisión

1. B-Tree/Unique/Range/ROWID necesitan una historia y modelo educativo aceptados; no están implementados. El alcance condicional de 9.4 se resuelve con cobertura lógica y documentación de la brecha.
2. La revisión técnica no sustituye aprobación visual del usuario sobre las nuevas escenas. Nuevos volúmenes/buckets o árboles importados muy grandes requieren revisar composición/panorama; los layouts se validaron para escenarios actuales y el límite existente de Diagnostics.
3. No se ejecutó Oracle SQL ni se midió PGA, I/O, CBO, RPM o latencia reales. No se probó Safari/Firefox ni se desplegó a Pages. Se verifican recursos relativos/locales y ausencia de dependencias de servidor.
4. La nueva toma audiovisual de recepción queda sujeta a autorización específica por el bloqueo automático descrito arriba. Los videos iniciales se conservan sin alterarlos ni sustituirlos por recreaciones.

Recomendación: recorrer el catálogo y revisar visualmente Sort Merge, TEMP y comparación A/B antes de autorizar publicación. Mantener acciones Git detenidas hasta autorización explícita.


## Continuación posterior — unificación de los 15 capítulos

La solicitud posterior extiende el estándar a explicaciones, tarjetas y diagramas conceptuales. Esta entrega histórica queda complementada por [SPRINT9_VISUAL_UNIFICATION.md](SPRINT9_VISUAL_UNIFICATION.md): seis demostraciones JOIN manuales, anatomía/casos/DBA y grafo premium, superficies de apoyo y 50 suites. Las capturas y galería actuales están en `/tmp/academy-visual-consistency/`. Los MP4 de este informe son evidencia histórica de ejecución y no documentan la transformación transversal. La solicitud actual no inició una nueva grabación ni requiere resolver aquella toma pendiente para revisar las nuevas capturas.
