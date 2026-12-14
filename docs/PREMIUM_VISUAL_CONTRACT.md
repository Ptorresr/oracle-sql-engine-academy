# Contrato gráfico premium de la Academy

Referencia aprobada por el usuario: **Buffer Cache & I/O, Sprint 9.1, 10 de diciembre de 2026**. Estándar obligatorio para nuevas visualizaciones y futuras migraciones. La autorización posterior de Sprint 9 permite las migraciones compatibles descritas en [validación final](SPRINT9_FINAL_VALIDATION.md). La aprobación de la dirección gráfica no equivale a revisión visual final de cada laboratorio nuevo.

**Aplicación Master del estándar:** siete capítulos nuevos reutilizan la biblioteca/materiales premium; revisión visual final delegada completada y conjunto publicado mediante PR #14; sin nuevas migraciones autorizadas. [Validación real](MASTER_RELEASE_VALIDATION.md): 8.118 posiciones nuevas, error de centro cero. La evidencia histórica S9 de 1.434 posiciones se conserva separadamente.

## Extensiones Master obligatorias

- Roles reutilizables: Root, Branch, Leaf, ROWID Reference, Table Block/Index Entry, Filter/Subquery Engine, CTE/Dependency, Window Partition/Frame, Aggregation, QC/PX/Distribution/TQ y Results. Las funciones aprobadas y PNG locales S9 se preservan; no generar activos nuevos si los materiales existentes alcanzan el estándar.
- Un bloque de índice permanece residente. La clave de búsqueda y la referencia ROWID son objetos tipados, identificados como abstracciones lógicas. Las copias BROADCAST y los parciales TEMP incluyen procedencia, no filas decorativas.
- Geometría inmutable/cacheada por timeline; tubos, puertos, reversos y movimiento comparten `d`. El TEMP Datafile usa el puerto calibrado de la biblioteca. Las dependencias/control se diferencian del transporte de datos.
- Antes de la llegada, memoria y Results conservan el snapshot anterior. La recepción actualiza la celda y el estado al 100 %. No sustituir identidad por un círculo genérico.
- Perspectiva, metales, cristal, profundidad y paleta aprobados se conservan en ambos temas. Tablas/tableros oscuros usan texto/caption explícitos de alto contraste; el texto de la fase del comparador también es legible sobre su superficie.
- Vista completa y seguimiento son opciones de cámara sin reloj ni modificación del evento. El tamaño natural conserva lectura; la vista completa sirve para composición global. Reset restaura cámara. Reduced motion permite pasos, selección y todos los resultados sin autoplay.
- Inspector y Presentation comparten la fuente original; el foco regresa al control de apertura. Validar teclas, viewport/temas, evento/objeto/ruta y ausencia de reproducción fuera de contexto. La emulación no acredita dispositivos físicos ni certificación WCAG.


## Apariencia aprobada

- Perspectiva elevada de tres cuartos consistente entre componentes. Conservar caras superiores/laterales, espesor, sombras de contacto y profundidad interna.
- Datafile metálico premium con capas visibles, reflejos cian/azules y puerto integrado. Conservar el PNG local aprobado y su alpha; no sustituirlo por cilindros básicos.
- Memoria con carcasa, PCB, vidrio y celdas individuales. Diferenciar celdas libres, ocupadas, activas y en reemplazo; identificar bloque y celda de recepción.
- Tubos transparentes con pared exterior, canal interior, vidrio, reflejo frontal, acoplamientos metálicos e iluminación localizada. El canal deja ver el objeto; evitar el aspecto de carretera o manguera opaca.
- Cubos con tres caras y aristas luminosas; filas como paquetes estructurados. Ningún objeto de datos es decorativo.
- Azul profundo ambiental; conductos azul/cian `#67e8f9`, tránsito ámbar `#ffc857`, recepción/coincidencia esmeralda `#3ee6a0`, ausencia/advertencia coral `#ff7a90`, reposo metálico `#8298aa`. Buffer conserva la paleta aprobada por identidad de bloque. En filas, el material comunica estado y el ID/procedencia conserva identidad. El estado se comunica también con texto, indicadores y celdas.
- Suelo discreto en perspectiva, iluminación localizada y reflejos moderados. Arquitectura protagonista y etiquetas nítidas. La placa `SGA / BUFFER CACHE` conserva `#ffe29a` sobre `#061426`.

## Geometría y proporciones

Cada ruta declara ID único, origen, destino, `d` SVG, dirección, eventos compatibles y tipo de objeto. Sprint 9.1 utiliza `OracleAnimatedDataFlow.semanticRoutes` y `semanticRoute()`.

1. Un único `route.d` dibuja todas las capas, máscaras y reflejos del conducto y proporciona el path de movimiento. No duplicar coordenadas en la animación.
2. Usar `getTotalLength()` y `getPointAtLength(length * progress)`, con progreso normalizado `[0,1]`. Orientar el objeto según la tangente y colocar acoplamientos sobre ese mismo path.
3. Conectar puertos y bifurcaciones geométricamente. Resolver la celda desde el evento/snapshot existente; no interpolar directamente entre centros de componentes.
4. Proporciones aprobadas en viewBox 1280×650: pared exterior 40, canal 32, símbolo de bloque 33×33, acoplamiento 18×46. El dibujo real del cubo queda dentro del canal incluso orientado. Si cambia la escala, verificar radios, curvas, puertos y extremos; no aumentar grosores por separado.
5. Conservar identidad en origen, tránsito y residencia. Las filas combinadas conservan procedencia y solo existen cuando las declara el motor.

## Un único estado educativo

El timeline existente es la única fuente de verdad. `requestAnimationFrame` presenta su progreso; no calcula resultados educativos. No añadir relojes de discos, animaciones CSS repetidas, GIF ni videos de fondo.

- Entrada: identificar objeto/origen y activar su luz. Tránsito: movimiento continuo dentro del conducto e iluminación progresiva. Recepción: completar llegada, actualizar celda y explicar destino.
- Durante Cache Miss conservar el snapshot anterior hasta la llegada; Event Inspector identifica el evento actual durante todo el recorrido. El giro ilustrativo depende de miss completados y progreso actual, sin implicar RPM observadas.
- Cache Hit resalta el bloque residente sin lectura desde almacenamiento. Buffer Cache → SQL Engine → Results son relaciones explícitamente lógicas; no inventar transporte físico de bloques.
- Play, Pause/Resume exacto, Previous, Next, Reset y selección directa reconstruyen el mismo estado. Velocidad solo cambia duración. Reset y repetición son deterministas.
- FIFO identifica el bloque reemplazado y explica que su copia permanece en Datafile; no inventar eventos de expulsión/escritura.
- Mantener métricas ilustrativas etiquetadas. La escena no equivale a una traza física ni a un plan observado de Oracle.

## Biblioteca reutilizable

`renderer/buffer-cache-scene.js` expone `OraclePremiumGraphics`, API congelada de funciones puras que devuelve SVG. Mantiene `OracleBufferCacheScene` como compositor compatible, sin cargador adicional ni migración de otros laboratorios.

| Componente | API o símbolo actual |
|---|---|
| Premium Datafile | `definitions(id, palette)` y `${id}-datafile`, con PNG aprobado |
| Memory Module / Memory Slot | `${id}-buffer-cache`, `${id}-memory-slot` |
| Transparent Pipeline | `pipeline(id, route, active, className)` |
| Pipeline Connector | `${id}-pipeline-junction`; `reflections(id, route, sampledCollars)` |
| Data Block | `dataBlock(id, blockId, className, attributes, palette)`; `createBlockPalette(ids)` |
| Data Row | `dataRow(rowId, index)`, paquete utilizado por Results |
| SQL Processing Engine | `${id}-processing-operator` |
| Results Container | `${id}-results-container` |
| Technology Background | `technologyBackground(id)` |
| Semantic Lighting | `semanticLighting(event)` y hooks actualizados con el mismo progreso |
| Active Event Indicator | `activeEventIndicator(event, palette)` y hook de fase |

`OraclePremiumGraphics.symbols` expone los sufijos. Instanciar `definitions()` una sola vez por SVG con prefijo único; compartir la paleta completa del catálogo. Los atributos adicionales de `dataBlock` son markup interno de confianza; escapar datos antes de generar markup.

La biblioteca conserva coordenadas aprobadas: fondo 1280×650, filas de Results, luces e indicador en sus ubicaciones actuales y máscaras de tubo con extensión limitada. Para otros layouts usar transformaciones de grupo o parametrizar únicamente lo necesario, con evidencia visual. No es un sistema de layout universal. Conservar pinturas explícitas en símbolos de cubos: Chrome presentó problemas de herencia de variables CSS dentro de `<use>`.

## Recursos, accesibilidad y aceptación

- Si SVG convencional no alcanza el material requerido, usar `image_gen` para crear recursos locales originales de alta calidad, transparentes cuando aplique. Registrar procedencia y prompt como en [Datafile aprobado](../assets/illustrations/buffer-datafile-premium-v2.md). Puertos, rutas, objetos, etiquetas e interacción siguen siendo SVG funcional. No regenerar recursos aprobados sin necesidad.
- Recursos del mismo origen y rutas relativas compatibles con GitHub Pages. Sin nuevas dependencias, backend, secretos ni conexión Oracle.
- SVG con nombre/descripcion accesibles, controles semánticos, teclado, foco visible y alternativa textual mediante timeline/inspector. El color no es la única explicación.
- Comprobar 375, 768 y 1440 px sin overflow del documento. En móvil se permite desplazamiento dentro de una región etiquetada; Play mantiene el objeto visible.
- `prefers-reduced-motion`: detener movimiento automático/giro y conservar navegación manual, snapshots completos e inspector. Probar cambios de preferencia durante la sesión.
- Para aceptar cada migración: capturas reales al 0/25/50/75/100 %, centro/tangente coincidentes con el path, salida/recepción reconocibles, controles, velocidad, ambos temas, teclado y reduced motion. Revisar IDs duplicados, suites, recursos locales, marcadores de merge, `git diff --check` y secretos.

La aprobación visual del usuario y las pruebas técnicas son evidencias complementarias. No reducir la calidad aprobada para facilitar una migración.


## Reutilización en Sprint 9.2.1

Premium Nested Loops utiliza `definitions`, `technologyBackground`, `pipeline` y `reflections`, conservando materiales, vidrio y acoplamientos. `pipeline(id, route, active, className, options)` admite opcionalmente `options.key` para IDs independientes por ruta y `options.bounds` para la extensión de máscaras. `reflections(id, route, sampledCollars, prefix)` admite el mismo prefijo de ruta. Los valores por defecto producen la misma salida aprobada de Buffer Cache (864 escenas comprobadas).

Las filas móviles son tarjetas SVG tridimensionales de 36×25 unidades, escaladas a 0,9 para holgura dentro del canal aprobado de 32. Los colores comunican estado; sus IDs y pares de procedencia conservan identidad. El chasis local generado con image_gen no contiene datos. La búsqueda INDEX_LOOKUP se divide en fases de presentación dentro del mismo evento; solo sus IDs declarados se transportan. En escenarios sin índice se rotula búsqueda conceptual en tabla.

## Consolidación Sprint 9

`renderer/premium-graphics-components.js` extiende aditivamente la API congelada: mantiene las funciones originales de Buffer y añade `metalModule`, `premiumTable`, `memoryCell`, `dataCard`, `premiumDatafile`, `datafilePort` y roles de motores, buckets, memoria, Results, TEMP y nodo B-Tree. Los roles comparten materiales; en Sprint9 el alias B-Tree era solo un primitivo gráfico. Master añade el modelo de acceso dedicado descrito arriba, sin cambiar esa biblioteca base.

`OraclePremiumExecutionScene` compone escena, rutas semánticas, conectores, luz, objetos y selección. Cada instancia tiene un prefijo SVG único. `pathThrough` define curvas ortogonales una sola vez; `route.d` alimenta vidrio y muestreo del objeto. TEMP usa la misma ruta en sentido inverso. Los puertos del Datafile respetan la proporción y letterboxing del símbolo aprobado. Evitar recalibrar conexiones mediante coordenadas de pantalla independientes.

- Los proyectores de cada laboratorio son funciones del evento, snapshot y progreso. Las filas residentes permanecen visibles; el objeto móvil se incorpora al receptor sin una segunda copia superpuesta. Mantener el snapshot previo hasta el umbral de recepción cuando la escena representa una llegada.
- No sustituir un evento agregado por una traza inventada. `SORT_INPUT` no autoriza swaps; buckets por clave no autorizan colisiones; una marca de spill no autoriza relecturas; un operador importado no autoriza paquetes animados.
- Optimizer distingue dependencia de cálculo (luz, sin filas) y muestra lógica declarada (paquetes). Diagnostics conserva árbol padre/hijo y métricas importadas, sin transporte. Arquitectura conserva relaciones declaradas, sin tráfico simulado. En AI solo eventos con IDs y significado de transporte aprobado mueven objetos; permisos denegados y ausencia no reciben iluminación de éxito.
- `OraclePremiumTimelinePlayback` y `OraclePremiumPairController` presentan los índices originales con rAF. No generan eventos ni resultados. A/B conserva los dos timelines existentes; sincronizar coordina avance educativo y no convierte duración en benchmark.
- Presentation Mode delega en el mismo controlador y progreso; no añade otro reloj. Visual Execution Inspector lee la identidad seleccionada del SVG y el evento original, sin mutar resultados ni timeline. No inventar identidades para llenar campos ausentes.
- Las etiquetas de paquetes pueden abreviarse para caber en el canal; `title`, nombre accesible e Inspector conservan el ID completo. Verificar IDs combinados largos.

La revisión de los 15 capítulos conserva ilustraciones estáticas, planos semánticos vectoriales, formularios, SQL, tablas y grafo editable cuando no representan movimiento. Los overlays genéricos de puntos se retiran de las vistas migradas. Los helpers `tests/browser-premium-*.js` se cargan manualmente solo para QA y captura, nunca desde el runtime.


## Aplicación transversal a explicaciones y tarjetas

La autorización posterior extiende el estándar a las visualizaciones conceptuales de los 15 capítulos. `premium-concept-graphics.js` reutiliza materiales de OraclePremiumGraphics para tablas, filas con profundidad, operadores, Results y conductos. `premium-concept-guide.js` presenta snapshots manuales del dataset JOIN existente; no agrega reproducción, eventos o candidatos ficticios.

Las figuras conceptuales requieren el mismo cuidado de superficies, proporciones, iluminación y tipografía que un laboratorio. Si no hay modelo de ejecución, identificar la relación conceptual y conservar SQL/tablas como fuente del significado. No convertir puntos de un espacio vectorial en paquetes de transporte. Las referencias de conjuntos pueden conservarse como contenido secundario con sus límites explícitos.

El grafo editable premium conserva IDs, relaciones, selección y posiciones manuales. Las rutas evitan componentes; un solapamiento sin ruta válida se explica y mantiene la relación seleccionable. Las etiquetas de zona se dibujan sobre el conducto para conservar legibilidad. El foco y el panorama deben sobrevivir a un rerender provocado por teclado.

Las tarjetas adaptan su contraste al tema; el espacio gráfico tecnológico conserva fondo oscuro y colores semánticos. En móvil usar panorama interno etiquetado antes de volver ilegibles los datos. El tratamiento transversal excluye las raíces de Buffer/Nested/Hash aprobadas. Para aceptar una transformación de estilo, guardar comparación real por capítulo, verificar 1440/768/375, ambos temas, reduced motion y ausencia de regresiones en esos laboratorios. Evidencia y alcance en [SPRINT9_VISUAL_UNIFICATION.md](SPRINT9_VISUAL_UNIFICATION.md).

## Contrato de reproducción por contexto — 11-12-2026

- El propietario se identifica por ruta exacta o fuente de Presentation. Challenges, catálogo y otras rutas no heredan la reproducción de un laboratorio por prefijo.
- Navegar, ocultar o abandonar la página, activar reduced motion o entrar/salir de Presentation pausa los controladores existentes conservando índice, progreso y resultados. Volver o recuperar visibilidad nunca inicia Play.
- Play manual continúa desde la posición conservada; Reset es la acción explícita de reinicio. Previous/Next y selección directa siguen reconstruyendo estado desde el mismo modelo.
- Se cancelan RAF/timeouts pendientes y se invalidan callbacks obsoletos incluso después de Resume. Los callbacks comprueban propiedad antes de dibujar. No se actualizan escenas inactivas por reproducción ni se escriben decoraciones idénticas.
- Comparison y What-If son contextos únicos con sus tracks originales; el modo sincronizado permite ambos, sin autorizar otros laboratorios.
- El coordinador no añade reloj, eventos ni timeline. Cada nueva fuente debe registrar su pausa/estado/rutas y declarar su contexto al controlador existente. Medir cancelación, retorno, callbacks tardíos, visibilidad, hashes/historial y Presentation antes de aceptarla.


### Interiores semánticos Master

La carcasa compartida no basta para distinguir operadores. Los interiores específicos se habilitan solo con metadatos `masterVisual`: límites de clave, resultado ternario, almacenamiento/frontera CTE, filas y bracket de frame, y acumuladores. Siempre se derivan del snapshot anterior durante tránsito y del recibido al100%; sin eventos o relojes nuevos. S9 sin esos metadatos conserva su markup. Las filas repetidas como referencia del operador mantienen rowId y se identifican como referencia lógica.


## Expert Release · referencias de diseño

`ATTRIBUTE_PROJECTED` anima una referencia persistente de atributo en la descomposición; se identifica como metadato educativo. No debe interpretarse como movimiento físico, fila SQL ni ejecución de DDL. La recepción aparece al100%, con el snapshot previo durante tránsito. ER utiliza conexiones PK/FK; temporalidad usa intervalos[desde,hasta), y Star/Snowflake una composición dimensional específica. Mantener panorama legible y Vista completa opcional. La clasificaciónFD, las premisasMVD/JD, las comprobaciones sobre datos y las propiedades no verificadas requieren rótulos distintos.

### Expert: composiciones específicas y referencias lógicas

Atributos, consultas, documentos, chunks, candidatos y mensajes deben tener identidad y procedencia del evento. El grafoHNSW diferencia aristas de búsqueda y conductos de referencias; no es un mapa de distancias. RAG separa preparación,recuperación y contexto;Hybrid conserva dos ramas antes de fusionar;SelectAI presenta una barrera de validación antes del evaluador. No añadir objetos decorativos ni tráfico físico a estas relaciones. Texto completo disponible enDeveloper/Internals cuando una vista general condensa las etiquetas. Liberar escenas inactivas preservando geometría compartida y estado para reconstrucción pausada.


### Expert D–I: semántica visual específica

Los materiales premium se reutilizan; el contenido interior debe expresar el modelo. ML muestra observaciones, ajuste, holdout y predicción recibida. Graph conserva cursor y backtracking. Spatial mantiene geometrías fijas y transporta referencias. Duality distingue la respuesta previa de la relectura sobre las mismas tablas. Integridad distingue contenido, enlace y ancla. Agentes/MCP muestran reglas y mensajes locales, con gate de persona y permiso.

Transacciones requieren versiones y bloqueos identificados; REDO separa confirmación, persistencia y datafile. Particiones muestran asignación y poda justificadas. MV muestra frescura y alcance de refresco. Data Guard distingue recibido de aplicado; GoldenGate conserva unidades comprometidas y checkpoint. RAC utiliza dos instancias y una base compartida, CR frente a current, GCS frente a GES. Exadata distingue regiones leídas/omitidas y bloques completos frente a filas proyectadas. No intercambiar estas arquitecturas por un mismo gráfico sin contenido semántico.

Las miniaturas del catálogo son conceptos estáticos y secundarios. Deben reutilizar definiciones, ser legibles en temas claro/oscuro y no sugerir simulaciones inexistentes. El progreso de Learning Paths debe diferenciar exploración y actividades completas. Conservar teclado, foco visible, responsive y movimiento reducido; certificar WCAG requiere una auditoría más amplia.
