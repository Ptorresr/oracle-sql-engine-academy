# Sprint 9 — Identidad visual premium transversal

**Estado posterior de auditoría: READY para publicación de la rama.** La [auditoría definitiva](SPRINT9_PUBLICATION_AUDIT.md) registra 54/54 suites y cierra A01–A04. Seis paneles secundarios Comparison armonizados, resaltado por evento, escenas y paths aprobados preservados, 1.434 comprobaciones sin error de centro reportado. Las capturas siguientes son checkpoints de su alcance gráfico. B-Tree/ROWID, Unique/Range Scan, subconsultas, CTEs y ventanas dedicados siguen pendientes.

10 de diciembre de 2026. Implementación local en `feature/visual-data-flow`, HEAD `92572b6`. Sin commit, push, PR, merge ni publicación. Esta continuación atiende la solicitud de uniformar los 15 capítulos, incluidas explicaciones y tarjetas conceptuales. La aprobación visual final corresponde al usuario.

## Inventario y correcciones

| Capítulo | Visual antiguo identificado | Corrección implementada |
|---|---|---|
| 01 · Qué es | Tablas rectangulares planas y flechas en la anatomía JOIN; tarjetas de definición sin identidad premium | Racks metálicos con profundidad, filas identificadas, condición y resultados del ejemplo; iconos tridimensionales y tarjetas coherentes |
| 02 · Cómo funciona | Seis diagramas primarios de conjuntos/cartesiano/alias | Seis demostraciones manuales con entradas, operador SQL, conductos transparentes, acoplamientos, procedencia, NULL y Results. Conjuntos solo como referencia secundaria en cuatro tarjetas |
| 03 · Simulador | Tablas de apoyo sin el tratamiento del diagrama principal; encabezados CLIENTES/PEDIDOS aun al elegir SELF | Carcasas y tablas coherentes; SELF identifica EMPLEADOS (e)/(j). Resultados y escena premium existentes conservados |
| 04 · HASH JOIN | Vistas Developer/plan/inspector visualmente inferiores a la escena principal | Superficies metálicas y controles coherentes en vistas de apoyo; escena Hash preservada |
| 05 · Comparación | Tarjetas de tracks/plan/explicación con otro lenguaje visual | Materiales, profundidad y controles coherentes; motores, escenas y dos timelines existentes preservados |
| 06 · Casos | Tres esquemas planos de rectángulos y líneas | Tres relaciones conceptuales premium: clientes sin compras, conciliación y empleado/supervisor; SQL y resultados esperados conservados |
| 07 · DBA | Tres diagramas simplificados de Nested, Hash y Merge con iconos tipográficos | Tres esquemas premium legibles, conductos y módulos por función; enlaces a laboratorios interactivos. Afirmaciones condicionales de rendimiento conservadas |
| 08 · Motor interno | Tarjetas de contadores ajenas a la escena premium | Materiales y jerarquía consistentes; contadores continúan siendo ilustrativos |
| 09 · SQL Intelligence | Navegación, hallazgos, cardinalidad y formularios con superficies inconsistentes | Tarjetas y controles premium; árbol diagnóstico, parser/analyzer y métricas importadas conservados |
| 10 · AI Learning | Iconos emoji y seis tarjetas planas; plano vectorial sin profundidad de marco | Emblemas metálicos, paneles coherentes y marco tecnológico del plano 2D; coordenadas y ranking existentes conservados |
| 11 · Evaluación | Tarjeta de pregunta sin identidad de la academia premium | Superficie, contraste y controles coherentes; formulario y lógica de evaluación conservados |
| 12 · AI Internals | Tabs, explicación, perspectivas y proyección vectorial con otro estilo | Materiales coherentes en tabs, tarjetas y espacio semántico; cinco motores y escena de eventos existentes preservados |
| 13 · Architecture | Nodos HTML planos, conexiones diagonales y zonas simplificadas | Grafo SVG premium seleccionable, módulos metálicos, rutas ortogonales que evitan cuerpos, etiquetas legibles y panorama interno. Timeline, políticas, Inspector y Builder conservados |
| 14 · Challenges | Mismo canvas plano, briefs y feedback visualmente inferiores | Reutiliza el grafo premium y tarjetas coherentes; evaluación y modelo originales conservados |
| 15 · Performance | Cabecera, accesos y puente diagnóstico ajenos a los laboratorios premium | Cabecera y navegación coherentes; Buffer, Workarea, Optimizer y What-If conservan escenas y controladores |

También se armonizan el catálogo, la guía de aprendizaje, el workspace y la navegación exterior. Los laboratorios aprobados de Buffer Cache, Nested Loops y Premium Hash quedan excluidos de la decoración de tarjetas; sus materiales, recursos, renderers y controladores se preservan.

## Demostraciones JOIN

Se reutiliza `dataset(type)` del simulador original. No se crea un motor, un evento ni un timeline de reproducción. Las cuatro etapas son snapshots manuales equivalentes a la narrativa existente: entradas, relación/combinación, conservación y resultado. Es posible elegir directamente cualquiera de las filas resultantes, volver a una etapa y reiniciar. El enlace de cada tarjeta abre el mismo tipo en el simulador original.

| Tipo | Filas del resultado | Filas con NULL |
|---|---:|---:|
| INNER | 3 | 0 |
| LEFT | 4 | 1 |
| RIGHT | 4 | 1 |
| FULL | 5 | 2 |
| CROSS | 12 | 0 |
| SELF · ejemplo LEFT por alias | 3 | 1 |

La procedencia del resultado seleccionado resalta las filas originales, sin inventar candidatos ni una secuencia física de comparación. CROSS muestra combinación sin ON y no marca como fallidas las claves distintas. SELF conserva los alias y el empleado sin supervisor. Las tablas completas conservan todos los datos, duplicados y NULL. Los identificadores de presentación A/B/R corresponden a filas visibles, no son IDs de eventos de simulación.

## Componentes y arquitectura

- `renderer/premium-concept-graphics.js`: marco tecnológico, rack metálico, fila con tres caras, operador, Result Container, conducto y acoplamientos, emblema grabado y proyección de snapshots JOIN. Reutiliza `OraclePremiumGraphics`; no altera sus funciones aprobadas.
- `renderer/premium-architecture-graphics.js`: compositor del grafo con layout inicial, selección semántica y rutas ortogonales sobre el grafo real. No añade nodos o relaciones. Respeta las posiciones editadas y conserva relaciones seleccionables si un solapamiento impide dibujar una conexión sin atravesar componentes.
- `ui/premium-concept-guide.js`: seis tarjetas con navegación manual y datos existentes; sin reloj automático.
- `ui/premium-visual-unification.js` y `assets/premium-visual-unification.css`: migración de diagramas antiguos y materiales de tarjetas, con exclusiones explícitas para los tres laboratorios aprobados. El observador de contenido ignora escenas SVG y progreso de animación; no incorpora rAF ni timers educativos.
- `ui/premium-visual-focus.js`: conserva selección de foco y panorama del canvas tras rerender; no conserva ni calcula estado educativo.

Los puertos y las capas del conducto usan las mismas rutas de dibujo. No hay objetos moviéndose en estas figuras conceptuales. Las animaciones existentes siguen utilizando sus propias rutas geométricas compartidas y su controlador aprobado. En el grafo, los controles de mover operan sobre la posición realmente mostrada; no se pierde una relación del modelo por falta de espacio de dibujo.

Azul/cian para estructuras y disponibilidad, ámbar para procesamiento, esmeralda para coincidencia/recepción, coral para ausencia/NULL y gris metálico para reposo. Texto, estados, tablas y leyendas complementan el color. Las figuras conservan fondo tecnológico oscuro en ambos temas; las tarjetas exteriores adaptan su contraste al tema claro.

No se generaron nuevos bitmaps: los materiales SVG y recursos premium locales aprobados alcanzaron el resultado de esta entrega. La procedencia image_gen de los activos existentes se conserva. No se incorporan librerías, fuentes, scripts o servicios externos.

## Validación

- **50 archivos de prueba Node correctos:** los 48 existentes y dos nuevos. Verificación de los seis datasets, todos sus resultados, NULL, procedencia, CROSS, prefijos SVG, ausencia de animaciones nuevas y preservación del grafo.
- Los 20 enlaces de las tres arquitecturas de referencia se dibujan por rutas que evitan los cuerpos de los nodos. Se prueba además posición manual y conservación de relaciones en caso de solapamiento.
- Chrome real: seis tarjetas, etapas, selección directa de cada resultado, Reset y enlace al simulador. Grafo de Retail/Finanzas/Operaciones con sus 9/11/9 nodos y 7/7/6 relaciones, selección de nodo/arista y controles. El desafío mantiene 100/100 con su referencia y evaluador originales.
- Teclado nativo: Enter/Tab/Space seleccionan nodos y mantienen foco; Space avanza la tarjeta JOIN y conserva el botón activo. Corregida pérdida de foco y verificado desplazamiento de 12 unidades con el Builder.
- **1440, 768 y 375 px, claro/oscuro:** sin overflow de página o tarjetas. Los diagramas preservan detalle mediante panorama interno accesible.
- Reduced motion emulado: cero animaciones en ejecución, seis demostraciones operables manualmente y reproducción automática de los controladores existentes deshabilitada. Emulación restaurada.
- Buffer/Nested/Hash aprobados: cinco posiciones por escena con error geométrico cero; Pause/Resume, velocidad, Next y Reset correctos. No se aplican superficies nuevas dentro de sus raíces.
- Integración: 30 rutas; sin errores de runtime, IDs duplicados o referencias ARIA rotas. Recursos locales comprobados y carga idempotente de scripts.
- Sintaxis, HTML no vacío, marcadores de merge, `git diff --check`, hashes de motores/activos y escaneo heurístico de secretos registrados en el JSON final. El escaneo no equivale a una certificación de seguridad.

En el arranque final se identifican 132 superficies tratadas, incluidas las tarjetas del flujo de arquitectura. Las comprobaciones previas y la verificación final en frío se conservan por separado para mantener trazabilidad.

Resultados reproducibles y alcance exacto: [validation/sprint9-visual-unification-results.json](validation/sprint9-visual-unification-results.json). Los helpers de navegador son manuales y no se cargan desde el runtime.

## Evidencia y revisión

Evidencia fuera del repositorio: `/tmp/academy-visual-consistency/`.

- `before/`: 15 capturas reales, una sección representativa por capítulo, tomadas antes de modificar el código.
- `after/`: 26 capturas finales; comparativas y vistas adicionales de seis JOINs, tres casos, tres métodos DBA, tablet/móvil y grafo.
- `comparison.html`: galería local con las quince comparativas y enlaces a imágenes completas. Las capturas conservan el encuadre de Chrome; no son recreaciones ni recursos generados. Las vistas grandes pueden incluir barra fija o panorama del diagrama.
- `browser-validation.json`, logs Node, copia inicial y hashes completan la evidencia.

La solicitud actual pide capturas; no se inició ninguna nueva captura de video, micrófono, cámara, escritorio ni otra pestaña. Las grabaciones anteriores de Sprint 9 son históricas y no documentan esta transformación transversal.

Aplicación: `http://127.0.0.1:8765/#como`, abierta para revisión. El catálogo sigue disponible en `#premium-tour`. Antes de entregar se restauran vista completa, tema oscuro, movimiento normal y fuentes de reproducción a Reset/1×, sin helpers de prueba cargados.

## Archivos de esta continuación

| Nuevos | Función |
|---|---|
| `renderer/premium-concept-graphics.js` | Biblioteca de figuras y snapshots conceptuales |
| `renderer/premium-architecture-graphics.js` | Grafo premium y rutas que evitan componentes |
| `ui/premium-concept-guide.js` | Seis demostraciones JOIN manuales |
| `ui/premium-visual-unification.js` | Migración de figuras y superficies de apoyo |
| `ui/premium-visual-focus.js` | Foco/panorama tras rerender |
| `assets/premium-visual-unification.css` | Materiales, temas y responsive |
| `tests/premium-concept-graphics.test.js` | Semántica, procedencia, NULL y SVG |
| `tests/premium-architecture-graphics.test.js` | Rutas, identidad, posición y solapamientos |
| `tests/browser-visual-unification-qa.js` | QA manual sobre Chrome real, fuera del runtime |
| Este informe y `validation/sprint9-visual-unification-results.json` | Inventario, resultados y límites |

Modificados: `assets/portal.js`, `index.html`, `renderer/architecture-canvas-renderer.js`, `ui/architecture-explorer.js`, `ui/architecture-challenges.js` y documentación de contexto, roadmap, arquitectura, contrato, activos, validación y handoff. La diferencia completa respecto a la copia al inicio de esta solicitud está en el JSON final; los demás cambios del árbol Git ya existían y se conservaron.

## Brechas y límites

- Los 15 capítulos actuales no son 15 módulos completos de todas las construcciones SQL enumeradas en la solicitud. Se conservan filtros y GROUP BY de los ejemplos existentes; no se crean cursos o motores nuevos de subconsultas, CTEs o funciones de ventana para completar una lista temática.
- B-Tree, Unique/Range Scan y ROWID mantienen la brecha de modelo registrada en `SPRINT9_INDEX_ACCESS_COVERAGE.md`. Las alternativas lógicas y los operadores importados conservan su alcance; no se convierten en navegación física inventada.
- El plano vectorial 2D sigue usando puntos porque representan coordenadas semánticas, no paquetes de un flujo. Se renovó su marco y materiales sin alterar posiciones ni ranking.
- Los conjuntos secundarios son referencias simplificadas y están cerrados inicialmente. No describen multiplicidad ni NULL.
- Las posiciones manuales del grafo pueden solaparse; se conserva la relación como selección textual cuando no hay ruta gráfica válida. La vista permite desplazar y seleccionar componentes para corregir la composición.
- No se ejecutó Oracle SQL ni se probó un despliegue publicado o otros navegadores. No hay backend, LLM, conexión Oracle ni nuevas dependencias.

Recomendación: revisar la guía JOIN, los tres métodos DBA, las arquitecturas y las comparativas antes de aprobar el cierre visual de Sprint 9. No se infiere autorización para acciones Git.
