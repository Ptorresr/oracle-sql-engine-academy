# Oracle AI Database Academy — checkpoint de implementación

## Bloque G — integrado localmente; H–I pendientes (vigente)

F guardado en59dce45. G añade capítulo31 agentic-applications-expert, tres variantes (workflow,authorization,mcp),tres casos sintéticos y guía docs/academy-agent-presenter.html. Agentes con objetivo/plan/KB/vector/SQL/validación/respuesta, errores prefijados y doble gate persona+permiso. MCP2025-11-25 local con initialize/capabilities/initialized/list/call/read/get, IDs correlacionados, errores de protocolo y herramienta diferenciados. SinLLM,red,SQLreal oMCPexterno. Skill oracle-ai-agents aplicada solo en patrones compatibles; no beacon/telemetría,Chart.js ni cifras inventadas por restricciones superiores del usuario. Referencias oficiales contradicen APIs antiguas de la skill: se documenta DBMS_CLOUD_AI_AGENT, sin inventar CREATE_AGENT_PROFILE.

Chrome real:1.780checks/435posiciones,error0,sin cruces;9combinaciones,18challenges y controles/ciclo de vida. Seis vistas375/768/1440×claro/oscuro sin overflow ni IDsduplicados. Captura completa inspeccionada agentic-workflow.png fuera del repo. Test específico detectó y corrigió colisión entre ID interno del mensaje y JSON-RPC: messageId separado;initialized no llevaid. Repetir web tras este fix en QAglobal; geometría intacta. Nuevas pruebas exploran todas decisiones/permisos/errores y capacidades. Ver log block-g-node.txt para conteo final. G listo para checkpoint tras auditoría estática; no push/PR parcial.

H siguiente: ocho áreas aceptadas, con modelos y composiciones distintas para transacciones/REDO/particiones/MV/DataGuard/GoldenGate/RAC/Exadata. Icatálogo14áreas/8learningpaths yvalidación integral/CI/evidencias/pushPR,sinmerge. Backup progreso original permanece en sessionStorage expert-qa-storage-backup hasta terminar QA. Alcance completo enEXPERT_RELEASE_SCOPE.md. Aplicación local8765 pausada1×. Los checkpoints inferiores son históricos.

## Bloque F — integrado localmente; G–I pendientes (vigente)

A–F funcionales en la rama Expert; público sigue Master de 22 capítulos. F es capítulo30 `data-integrity-expert`, tres variantes blockchain/immutable/comparison y tres datasets sintéticos (AML, comercio, operaciones). SHA-256 propio contrastado con Nodecrypto; cadena por registro, verificación de contenido/enlaces/secuencia y ancla previa. Rehash puede restaurar integridad interna pero falla frente al ancla. Oracle usa SHA2-512/formato distinto. Retención discreta edad>16/30, días10/40; UPDATE protegido y purga educativa de expiradas con auditoría local. Comparación conserva IDs por instancia y procedencia común. Ninguna conexión, SQL real o certificación de seguridad.

85/85 archivos de pruebas pasan (`/tmp/academy-expert-release/block-f-node.txt`). Chrome real:2.200 comprobaciones,540 posiciones,error máximo0,sin cruces; nueve combinaciones,18challenges, controles, Pause/Resume, navegación libera SVG y regreso pausado. Seis vistas375/768/1440×claro/oscuro sin overflow niIDs duplicados. Ataques none/tamper/rehash y purga día40 comprobados. Inspector distingue EV-2 convencional810 de protegido800. Captura completa real inspeccionada `/tmp/academy-expert-release/integrity-rehash.png`. Reduced/Presentation/visibilidad F se repiten globalmente. Evidencias en sessionStorage expert-qa-block-f/-extra/-responsive.

Fix previo ee64c33: Inspector admite filas actuales contextualizadas por containerId; Duality muestra cantidad3 mientras respuesta anterior conserva1. No nuevo timeline. E.3 en979a74b. F listo para checkpoint; registrar hash tras commit. Sin push/PR Expert. G siguiente: agentes y MCP con mensajes locales, errores, límites y decisión humana, sin APIs. Después H ocho áreas e I catálogo14áreas/ocho learning paths y auditoría integral/CI/PR sin merge. Alcance íntegro aprobado en EXPERT_RELEASE_SCOPE.md; no pedir nuevas aprobaciones por bloque. Backup original del progreso en sessionStorage expert-qa-storage-backup: restaurar SOLO al terminar todo QA. Servidor8765; aplicación pausada1×.

Los checkpoints inferiores son registros históricos y no sustituyen este estado.

## Bloques A–E — implementación local completada; F–I pendientes (vigente)

E.3Duality es elcapítulo29`json-duality-expert`,tres rutas(read/update/policy),tres casos comerciales/pedidos1001/1002/1003,cuatro tablas canónicas,proyector,documento ygate de anotaciones. Reutiliza datos yhelpers deA; `dualityUpdate` solo añade parámetroopcionalorder=1001para conservar el comportamiento anterior. UPDATEcantidad modifica la línea identificada; la nueva lectura actualiza el mismoIDdocumental. Otroscampos/INSERT/DELETE/valoresinválidos/líneas inexistentes quedan bloqueados. Metadata/etag/concurrencia omitidos explícitamente. SQL26ai conJSON_TRANSFORM/SAVEPOINT/ROLLBACKrevisado,noejecutado.

82/82suites locales en`/tmp/academy-expert-release/block-e-duality-node.txt`,incluidas las65publicadas. ChromeE.3:1.480checks/360posiciones/error0/sin cruces,9combinaciones variante/caso,18challenges ycontroles/salida-retorno. Prueba realpedido1002/P04:tabla cambiaa5,documento leído conservaba1ytrasrelecturamuestra5;outputúnico. Se corrigió unoverflowmóvil de4pxporuntextosin espacios; repetición6vistas375/768/1440×claro/oscurotodas sin overflow niIDsduplicados. Políticaabrepor defecto nombre_cliente protegido. Captura realcompleta inspeccionada`/tmp/academy-expert-release/duality-reread.png`. QAensessionStorage`expert-qa-block-e-duality`, `...-live`, `...-responsive`. Reduced/Presentation/visibilidad deC/E ylos últimos cambios dewrapse verifican denuevoen rondaglobal.

Commitsanteriores:A c8b4ff7,B6d7f353,C60b3608,D45e42ba,Graphdfd6695,Spatiald05732d. E.3validado para checkpoint:245JS+2inline correctos,184recursos presentes,31archivosS9 protegidos sin cambios,escaneo porpatrones sin indicadores conocidos. No haypush/PRExpert ni merge. 29capítulos locales; público sigueMaster22. LosbloquesF(DataIntegrity),G(Agentic/MCP),H(8áreasDBExpert)eI(catálogo14áreas/8LearningPaths/integración/auditoría/CI/evidencias/push/PR) NOestán implementados. Próximo:FconfuentesOracle26aiverificadas antes de afirmarretención/hashing/restricciones. Leer alcance íntegro; no pedirnuevasespecificaciones niaprobaciones porbloque.

Notas decontinuidad:runtimegenérico admiteinputTables/referencetables,livesQLtablesparaDuality ydefaults porvariante. Componentes premium y motoresprevios preservados,sin dependencias niPNGnuevos. Backuporiginaldeprogresolocal ensessionStorage`expert-qa-storage-backup`:restaurar todos losoracle-sql-academykeys yeliminarbackup SOLOalfinaldetodoQA. CapturasAtemporal/Snowflake yML nodecaptureparciales debenrepetirse conviewport; no citarlas comofigurascompletas. Capturasválidas:normalization0/25/50/75/100,vector-hnsw,graph-pattern,spatial-mbr,duality-reread;RAGtransferparcial declarado. HerramientaDevToolsCaptureNodeScreenshotrecortaalgunosSVG;usarcapturaviewportconencuadreinspeccionado. Fuenteauditoríaestática`/tmp/academy-expert-release/static-audit.py`guardaresumenblock-a;outputsstdoutporbloquesconservarnombresespecíficos,sin alterarevidenciasMaster/S9.


## Bloque E.2 — Spatial integrado localmente (vigente)

Capítulo28 `spatial-expert`, cinco rutas:distancia,vecinos,contención,intersección yMBR. Tres casos locales(logística,sucursales,cobertura). MapaSVGinteractivo específico con puntos/cubos,polilíneas,rectángulos,consulta,ventanaMBRytramos recortados. Referencias viajan por conductos; geometrías delmapa se mantienen fijas. DistanciaEuclidiana/TopK,frontera explícita yclippingLiang–Barsky calculados; MBRdescarta sin medir distancia yconserva losresultados exactos. SinR-TreeOracle,geodesia niAPImapas.

80/80suites locales en`/tmp/academy-expert-release/block-e-spatial-node.txt`. Chrome:3.644checks/895posiciones/error0/sin cruces;15combinaciones variante/caso,30challenges ycontroles/salida-retorno. Seis vistas375/768/1440×claro/oscuro sin overflow niIDsduplicados. BordeZ1=[2,4.5] validado comoBOUNDARYcon0resultados; intersección oculta controles/punto irrelevantes. Captura real completa inspeccionada:`/tmp/academy-expert-release/spatial-mbr.png`. sessionStorage`expert-qa-block-e-spatial` y`expert-qa-block-e-spatial-responsive`. Reduced/Presentation/visibilidadSpatial pendientes de rondaglobal. Registrar recursoOracleJVMparaSDO_ANYINTERACTenAutonomousAIServerlesssegún26ai.

Graph guardado endfd6695,D45e42ba,C60b3608,B6d7f353,A c8b4ff7. E.2listo para checkpoint:239JS+2inline correctos,180recursos presentes,31archivosS9 protegidos sin cambios,escaneo porpatrones sin indicadores conocidos; no push/PRparcial. SiguienteE.3:ampliarDualityreutilizando helpers deA(`dualityDocument`,`dualityUpdate`) ydatos comerciales,con órdenes1001/1002/1003,mapeoPK/FK,lectura,petición de cambio,gate de permisos,cantidadpermitida/otroscamposprotegidos,relectura. `dualityDocument(rows,order)` yaadmiteorden; `dualityUpdate`fija1001 ynecesita parámetroopcionalorder=1001preservandodefaults. Renderer específico:cuatrotablas→proyector→documento, retorno porgate haciaDETALLE, sin copiar físicamenteJSON. F/G/H/I siguen pendientes. No pedir nuevamentealcance niaprobaciones porbloque. Restaurarbackuporiginaldeprogresolocal alfinaldetodoQA.


## Bloque E.1 — Property Graph integrado localmente

Capítulo27 `property-graph-expert`, tres rutas recorrido/caminos/patrón, cuatro casos sintéticos:fraude,AML,clientes,recomendaciones. Vértices/aristas/propiedades/dirección explícitos. DFS simple acotado1–3saltos con filtros de relación/peso; patrónexacto2aristas. El cursor conservaID`graph-query`, avanza/retrocede continuamente por la misma geometría, y cada resultado conserva su secuencia de aristas y vértices. SQLGRAPH_TABLE generado con formas fijas1–3saltos y filtros del caso, revisado estáticamente, no ejecutado.

78/78suites Node en `/tmp/academy-expert-release/block-e-graph-node.txt`; dos nuevas comparan contra enumeración independiente y verifican continuidad/identidad/rutas. Chrome final después de compactar composición:3.672checks/905posiciones/error0,sin cruces,12combinaciones variante/caso,24challenges ycontroles/salida-retorno. Seis vistas375/768/1440×claro/oscuro sin overflow niIDsduplicados. Captura real completa deldiagrama inspeccionada:`/tmp/academy-expert-release/graph-pattern.png`. QAen sessionStorage `expert-qa-block-e-graph` y `expert-qa-block-e-graph-responsive`. Falta reduced/Presentation/visibilidad deGraphen la ronda global.

D guardado45e42ba. E.1listo para checkpoint:233JS+2inline válidos,recursos presentes,31archivosS9 protegidos sin cambios y escaneo sin indicadores conocidos. E.2Spatial iniciado SOLO encontent/expert-spatial-data.js ysimulation/expert-spatial-engine.js; aún no está registrado ni visible, faltan renderer,lecciones,integration ypruebas. E.3ampliaciónDuality, F/G/H/I todavía pendientes. Siguiente:Spatial con mapas cartesianos sintéticos, distancias/contención/intersección/vecinos y filtradoMBR conceptual; luego ampliar elcaso9sin duplicar motores. No publicar unPRparcial. Mantener alcance íntegro y backup deprogreso local; no pedir más aprobaciones por bloque. Se redujo elpayload repetido deML:analysis/model/current solo viajan al nodo que losdibuja; no cambia elmodelo ni timeline. Medir en auditoría global antes de atribuirle mejoras de rendimiento.


## Bloque D — implementado localmente (vigente)

Capítulo26 `machine-learning-expert`, cuatro rutas: abandono/clasificación, ventas/regresión, segmentación/k-means y transacciones/anomalías; tres contextos empresariales. Ajuste real de stump/OLS/k-means/z-scoreJS, preparación solo con training, holdout separado, métricas derivadas yNEW-1sin verdad de referencia. ModelosSVG específicos:árbol de umbral, recta/observaciones, scattercentroides y bandaμ±zσ. Flujos/recepción y controles comparten timeline,Inspector yPresentation.

76/76suites locales correctas (dos nuevas deML), log `/tmp/academy-expert-release/block-d-node.txt`. Chrome:7.972checks/1.980posiciones,error0,sin cruces; cuatro variantes×tres casos,24challenges,pasos/reset/velocidad/Pause/Resume/salida-retorno pausado. Tercer segmentoK3:cinco posiciones adicionales/error0. Presentation avanzó y pausó exactamente. Seis vistas375/768/1440×claro/oscuro,sin overflow ni IDs duplicados. Evidencia en sessionStorage `expert-qa-block-d`, `expert-qa-block-d-extra`, `expert-qa-block-d-responsive`. Nueva proyección comprobada:NEW-1no aparece al ajustar modelo y sí tras inferencia; métricas coinciden con el estado. Se corrigió wrap de tokensJSON largos. CapturaML parcial en`/tmp/academy-expert-release/ml-regression.png` (nodecaptureChrome recortó el inicio; no evidencia completa). Repetir captura global conviewport. Reduced motion/visibilidad y QAglobal pendientes.

C guardado en60b3608; A/B preservados. D validado para checkpoint:227JS+2inline correctos,172recursos locales presentes,31archivos protegidosS9 sin cambios y sin indicadores conocidos en el escaneo estático. E–I pendientes; siguienteE:PropertyGraph/Spatial y ampliaciónDuality del caso9. No push/PR parcial ni merge. Alcance íntegro enEXPERT_RELEASE_SCOPE.md. Mantener backup local del progreso para restauración al finalizarQA.


## Bloque C — integrado localmente (vigente)

Capítulo25 `generative-ai-expert`, rutas RAG/Hybrid/SelectAI, tres casos empresariales cada una. Arquitecturas diferenciadas, chunks con offset/procedencia, contexto/prompt/citas y respuesta extractiva simulada; dos ramas con filtro común y RRF verificable; cuatro candidatos SQL con validación limitada de metadatos/política/intención y evaluaciónJS. Rechazos sin resultados, sin LLM ni SQL real. Ver `docs/EXPERT_RELEASE_MODELS.md` y referencias oficiales.

74/74 suites Node locales. Chrome:6.500 comprobaciones,1.615posiciones/error0,ningún cruce por terceros, nueve combinaciones variante/escenario,18challenges, pasos/Reset/velocidad/selección/Pause/Resume/salida-retorno pausado y liberaciónSVG. Los tres candidatos incorrectos se detienen en SQL_REJECTED sin output. Seis vistas375/768/1440×claro/oscuro sin overflow niIDs duplicados. QA en sessionStorage `expert-qa-block-c`, `expert-qa-block-c-sql`, `expert-qa-block-c-responsive`; captura real de la preparación/transferencia en `/tmp/academy-expert-release/generative-rag-transfer.png` (vista parcial, no todo el canvas de1900unidades). Reduced motion/Presentation/ocultación deC pendientes de ronda global; B ya los comprobó.

A en c8b4ff7, B en6d7f353. C listo para checkpoint; D–I pendientes. No push/PR parcial, main/publicación intactos. Siguiente trabajo exacto:D, cuatro modelosML deterministas con entrenamiento/validación/inferencia y composiciones propias. Conservar backup de progreso `expert-qa-storage-backup` para restaurar al terminar toda la auditoría. No pedir nuevamente alcance ni aprobaciones intermedias.


## Bloque B — implementado localmente

Capítulo24 `vector-search-expert`, cinco rutas de embeddings/exact/HNSW/IVF/comparación, tres corpora sintéticos de ocho documentos. Tres arquitecturas específicas; capas y aristas de búsqueda, centroides/membresías, ALU de distancias, ranking y recepción. HNSW educativo con niveles fijos, k-NN simétrico y cola acotada; IVF k-means L2 determinista. Filtros, métricas, dimensiones, K y presupuestos reconstruyen un único timeline. Recall usa el mismo problema exacto; sin candidatos elegibles se declara no aplicable. SQL Oracle26ai copiable/descargable, lecciones y dos challenges por variante. No hay inferencia ni índice real.

QA Chrome real: 1.387 comprobaciones,685 posiciones/error máximo0, sin cruces por componentes con profundidad; recepción solo al100%, rutas inversas, pasos/reset, Pause/Resume, salida de contexto y reconstrucción pausada. Presentation comparte estado. Inspector resuelve el ID de nodo del grafo a su fila original. Seis combinaciones375/768/1440×claro/oscuro sin overflow ni IDs duplicados.

Optimización acotada: se liberan los árboles SVG de laboratorios Expert inactivos y del montaje Presentation al cerrar; el estado lógico sigue vivo. No se reescriben rutas inactivas sin cambios. Cuatro viajes de navegación estabilizaron DOM en25.004 nodos/68SVG; heap JS observado12,16–13,54MB sin GC forzado (no certificación de fugas ni memoriaGPU). En tránsito estable2.003,8ms:197callbacks rAF, gap máximo49,7ms y cero longtasks observadas. Un burst que incluía preparación/QA y navegación tuvo longtask415ms y gap120,7ms; no se presenta como medición aislada de Play. Entorno Chrome local, móvil físico no evaluado. Se mantienen las limitaciones históricas de cadencia/memoria.

Cinco rutas y diez challenges comprobados; reduced motion nativo/avance manual y ocultación real de pestaña correctos. Captura real HNSW inspeccionada en `/tmp/academy-expert-release/vector-hnsw.png`. Registro de evidencia en sessionStorage `expert-qa-block-b` y `expert-qa-block-b-responsive`; exportar a `/tmp/academy-expert-release/` al cerrar QA. A está en c8b4ff7. 72/72 suites Node correctas;215JS+2inline válidos,164recursos locales presentes,31archivos protegidos S9 sin cambios,escaneo de patrones sin indicadores. B listo para checkpoint de commit; C–I pendientes y no hay push/PR parcial. Siguiente implementación: C, RAG/Hybrid/SelectAI, reutilizando corpora y distancias con arquitecturas propias.

## Bloque A — integración local implementada (11-12-2026)

Alcance íntegro en [EXPERT_RELEASE_SCOPE.md](EXPERT_RELEASE_SCOPE.md); no falta información del usuario. Normalization Visual Studio está en el capítulo23 `data-modeling`, con20 rutas específicas más la ruta de capítulo. Nueve formas/etapas y nueve casos, diseñador ER con tres dominios/1:1/1:N/N:M, cierre y claves, cobertura mínima, síntesis3NF/BCNF, validación acotada, SQL copiable/descargable y18 challenges. Núcleo/escenas inmutables; utiliza el controlador/timeline premium existente. Las referencias de atributos conservan identidad y reciben solo al100%. Temporal y dimensional tienen composiciones específicas; las conexiones ER no se presentan como tráfico físico.

- 70/70 suites Node locales en el checkpoint funcional, incluidas las65 publicadas y cinco suites nuevas desde la base main. El núcleo previo ya aportaba una de las cinco. El conteo actual incluye `relational-dependency-core`, algoritmos de normalización, casos, modelado y renderer.
- Chrome real:20 rutas,18 challenges,1.190 comprobaciones/385 posiciones con error máximo0, sin cruces por terceros; Pause/Resume/pasos/Reset/velocidad/navegación, Presentation y ocultación real de pestaña. Seis combinaciones375/768/1440 ×claro/oscuro sin overflow ni IDs duplicados. Reduced motion nativo desactivaPlay y mantieneNext.
- Descarga real `academy-normalization-domains.sql`,1.657bytes, verificada. Cinco capturas0/25/50/75/100% inspeccionadas en `/tmp/academy-expert-release/normalization-*.png`. Capturas seleccionadas de temporal/Snowflake resultaron parciales por recorte de Chrome; repetirlas con el botón Vista completa antes de la auditoría final. No usar esas dos como evidencia completa.
- Límite de pruebas:FDs bajo premisas declaradas; MVD/JD explícitas justifican los casos correspondientes. 5NF/6NF/DKNF generales no certificadas. SQL26ai revisado contra documentación, no ejecutado. No hay estimaciones inventadas de rendimiento. Benchmark y auditoría global pendientes al completar A–I.
- Cambios:contenido `normalization-{cases,forms}`, motores `relational-modeling`/`normalization` y ampliación del núcleo; renderer dedicado; catálogo/bootstrap/UI/CSS Expert, integraciones aditivas de rutas/lifecycle y opciones del runtime compartido. Ningún PNG ni motor educativo previo modificado.
- Siguiente paso exacto: verificar en Chrome las últimas mejoras de Vista completa, tablas vivas de desnormalización/duality y selección de caso por URL; luego implementar B (exacta/HNSW/IVF) reutilizando distancias existentes. B–I continúan pendientes; no publicar un PR parcial ni hacer merge. El consentimiento vigente autoriza completar todos los bloques sin aprobaciones intermedias.


## Checkpoint vigente — alcance recibido (11-12-2026)

La especificación completa está preservada sin cambios en [EXPERT_RELEASE_SCOPE.md](EXPERT_RELEASE_SCOPE.md). Se verificaron los nueve bloques, nueve etapas/formas y nueve casos. El impedimento de información descrito más abajo está resuelto; ese texto queda como registro histórico. Se preservan `b48872b` y `5cb8d05`. Implementación actual: bloque A, Normalization Visual Studio, con ampliación formal y casos aprobados. B–I pendientes. No hay push/PR de esta rama todavía. Siguiente paso: clasificador formal, cobertura mínima, síntesis 3NF/BCNF y contratos de datos de los nueve casos.


Fecha: 11-12-2026. Rama: `feature/oracle-ai-database-academy`. Base verificada por fetch: `2b8f0aad2b6ce3c54424d2e9dcbc522a880d99eb`.

## Estado real

Implementación iniciada. La entrega completa A–I permanece pendiente; este checkpoint permite continuar sin alterar la versión publicada ni atribuirle módulos nuevos.

Se buscaron las instrucciones «Complete AI, Data Modeling & Database Expert Release», los bloques A–I y los nueve casos de normalización en la conversación disponible, el repositorio y los adjuntos de texto accesibles. Solo está disponible el alcance del Master Release A–H ya publicado. Se solicitó al usuario el texto faltante, incluidas las formas normales y los nueve casos. Esa información es necesaria para preservar el alcance exacto autorizado. No se han sustituido por casos o bloques inventados.

## Cambios independientes completados

1. Identidad visible: Oracle AI Database Academy; lema From Data Modeling to Intelligent Applications. Encabezado, título de página, pie, Presentation y leyendas premium actualizados. Repositorio, URL, rutas y claves de almacenamiento existentes conservados.
2. [Núcleo formal relacional](NORMALIZATION_FORMAL_CORE.md): cierres, claves candidatas, implicación, preservación, chase de reconstrucción sin pérdida, verificación de muestras y natural JOIN acotado. Modelo puro, inmutable y determinista, sin dependencias.
3. Suite específica con contrastes formales y contraejemplos. La infraestructura CI existente descubre automáticamente `tests/*.test.js`.

## Validación de este checkpoint

- 66/66 archivos de prueba correctos: las 65 suites existentes y la nueva suite relacional. Log: `/tmp/academy-expert-release/foundation-node-tests.txt`.
- 194 archivos JavaScript y dos scripts inline sintácticamente correctos; 148 referencias locales sin recursos ausentes. Se conservan los hashes de los 31 motores/PNG protegidos del baseline S9.
- Escaneo estático sin indicadores de secretos conocidos, marcadores de merge, medios QA en el repositorio ni nuevas llamadas runtime externas. El escaneo por patrones no constituye certificación exhaustiva de ausencia de secretos.
- Chrome local: seis combinaciones 375/768/1440 × claro/oscuro, marca dentro del viewport y sin overflow del documento. Movimiento reducido nativo, foco de teclado visible, progreso previo restaurado. Captura real inspeccionada: `/tmp/academy-expert-release/identity-local-desktop.png`.
- No hay nuevos gráficos binarios, dependencias, backend, conexión Oracle ni inferencia AI. Los 12 recursos gráficos existentes suman 10.726.392 bytes y conservan sus archivos.
- No se repitió la auditoría de rendimiento de toda la aplicación; solo cambian textos de la interfaz. El núcleo relacional permanece fuera del runtime hasta integrar el laboratorio aprobado. Se preservan las limitaciones históricas de cadencia, memoria, mediciones locales, móvil físico, WCAG exhaustiva y arranque frío offline.

## Continuidad

Al recibir el texto A–I, registrarlo como fuente de alcance y continuar la implementación autorizada, con especial atención a Normalization Visual Studio. No generar otro plan maestro ni pedir aprobaciones por bloque. Validar integralmente y abrir un PR consolidado al completar la entrega. No hacer merge sin autorización final. Todavía no hay push ni PR de Expert Release.
