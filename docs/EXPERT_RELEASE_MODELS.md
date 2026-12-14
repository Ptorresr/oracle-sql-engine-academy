# Expert Release — modelos educativos y límites

El [alcance A–I](EXPERT_RELEASE_SCOPE.md) define esta entrega. Los 17 módulos nuevos son modelos locales deterministas. No hay backend, conexión Oracle, SQL ejecutado, inferencia LLM ni transporte MCP real. Las [referencias verificadas](EXPERT_RELEASE_SOURCES.md) documentan la versión aplicable y los requisitos; no son dependencias runtime. Ninguna cifra del modelo constituye una medición de Oracle.

## A — Diseño relacional y Normalization Visual Studio

El [núcleo formal](NORMALIZATION_FORMAL_CORE.md) calcula cierres, claves candidatas, implicación, cobertura mínima, proyección, síntesis 3NF, descomposición BCNF, preservación y chase de reconstrucción sin pérdida bajo FDs declaradas. La enumeración formal se limita a doce atributos. No se deducen restricciones universales a partir de un dataset pequeño. Las comprobaciones de instancias, las premisas empresariales y las demostraciones generales se rotulan por separado.

Las cinco etapas son Diseñar, Analizar, Normalizar, Validar y Generar SQL. Las nueve formas/etapas son UNF/0NF, 1NF, 2NF, 3NF, BCNF, 4NF, 5NF/PJNF, 6NF y DKNF. No son una receta obligatoria para toda aplicación. Las referencias de atributos conservan identidad durante la descomposición; no representan movimiento físico ni ejecución DDL.

Los nueve casos aceptados están implementados:

1. Comercial: listas UNF, atomicidad, dependencias parciales/transitivas, cuatro tablas, anomalías, integridad y reconstrucción mediante JOIN.
2. Universidad: las claves estudiante-asignatura y estudiante-profesor hacen primo a asignatura. Profesor → asignatura viola BCNF. La descomposición sin pérdida puede dejar de preservar localmente estudiante-asignatura → profesor.
3. RR. HH.: habilidades e idiomas independientes bajo MVD declarada. Agregar valores muestra el producto de combinaciones y su reconstrucción; no se confunde MVD con FD.
4. Suministro: una JD empresarial explícita permite reconstrucción válida. Sin esa regla, el ejemplo produce la tupla espuria S1/P1/J2. Tres entidades no implican automáticamente una JD.
5. Temporal: historiales independientes de salario, departamento y cargo, intervalos [desde, hasta) y reconstrucción a una fecha. No se certifica 6NF general ni que cualquier tabla temporal la cumpla.
6. DKNF: dominios, claves y restricciones simples frente a descuento dependiente de categoría. PK/CHECK no demuestran por sí solos DKNF.
7. Desnormalización: DML, redundancia, mantenimiento de derivados y estados obsoletos. El precio histórico acordado se distingue de una copia redundante del precio actual. No se promete aceleración.
8. Star/Snowflake: grano, hechos, medidas, dimensiones, claves sustitutas y consultas equivalentes. El diseño dimensional no se presenta como un error de normalización.
9. Dualidad JSON: mismas tablas comerciales, documento proyectado y actualización limitada de cantidades. No exige otra copia persistente completa del documento.

El diseñador ER cubre 1:1, 1:N, N:M, opcionalidad y tablas asociativas. Una FK no garantiza que cada padre tenga un hijo. El SQL de prácticas se puede copiar y descargar; se revisó estáticamente, sin ejecutarlo. Las premisas MVD/JD justifican los casos concretos; no existe un verificador general de implicación MVD/JD, 5NF, 6NF temporal o DKNF.

## B — AI Vector Search

Tres corpora de ocho documentos usan vectores sintéticos de dos o tres dimensiones. COSINE, EUCLIDEAN y DOT negado reutilizan las distancias existentes. La búsqueda exacta filtra, evalúa y ordena por distancia/ID. JavaScript Number no garantiza identidad numérica con Oracle FLOAT32.

HNSW educativo tiene niveles fijos, vecindades k-NN simétricas, avance greedy superior y cola best-first acotada en L0. Los candidatos incluyen toda distancia calculada, no solo expansiones. No reproduce construcción ni internals Oracle. El filtro se aplica al resultado conocido y puede devolver menos de K filas.

IVF usa tres centroides, inicialización determinista por puntos alejados y hasta ocho iteraciones k-means L2. El entrenamiento y el ranking tienen sus métricas explícitas. Consultar todos los grupos recupera la referencia exacta filtrada en este modelo; no constituye una promesa de rendimiento.

Comparación mantiene corpus, consulta, dimensiones, métrica, filtro y K. Recall = intersección con Top-K exacto / tamaño de esa referencia; denominador cero se muestra no aplicable. Comparaciones, candidatos y expansiones son conteos, no CPU, memoria o tiempo. Aristas de búsqueda y conductos de referencias tienen semánticas diferenciadas.

## C — RAG, Hybrid Search y Select AI

RAG segmenta por puntuación o documento completo; cada chunk conserva documento, offset de base uno y longitud, y hereda su vector sintético. No equivale a UTL_TO_CHUNKS, tokenización o embeddings reales. Recuperación exacta filtrada → ranking → contexto → prompt → respuesta extractiva simulada con citas. Sin evidencia se abstiene. Un documento recuperado se trata como dato no confiable; no se certifica una defensa productiva ni la verdad de su contenido.

Hybrid aplica un filtro común, intersección de tokens únicos normalizados y distancia COSINE en dos ramas. Fusiona por ID con RRF = suma de 1/(penalty + posición); ausencia aporta cero. No usa BM25 ni stemming, ni normaliza el score a 100 como el producto documentado. Una consulta textual alternativa mantiene fijo el vector para enseñar desacuerdo.

Select AI ofrece tres casos y cuatro candidatos SQL catalogados: correcto, columna inexistente, DELETE denegado y filtro contrario a la intención. El gate reconoce ese catálogo; no es parser SQL ni frontera de seguridad general. Solo el candidato aceptado habilita una función JS conocida. Rechazos generan razón y cero filas. El producto real requiere soporte de versión/servicio, perfil, proveedor y privilegios; la academia no configura credenciales ni ejecuta inferencia.

## D — Machine Learning

Cuatro tareas con diez filas por caso: abandono mediante stump 1D, ventas mediante OLS 1D, segmentación mediante k-means 2D y anomalías mediante baseline z-score 1D. Partición fija por orden: cuatro o seis filas de training y el resto holdout. Imputación y estandarización se ajustan únicamente con training. No se filtran etiquetas de referencia como features.

El stump minimiza errores de training con umbrales, sentidos y desempate deterministas. OLS usa pendiente cero/media Y si X es constante. K-means conserva el centro de un grupo vacío y se limita a doce iteraciones; no certifica óptimo global. El baseline aplica |z| ≥ umbral; con sigma cero, un valor distinto genera alerta con z NULL.

Holdout calcula TP/TN/FP/FN, accuracy/precision/recall, MAE/RMSE/R² o inercia/distancias según la tarea. Denominadores vacíos producen NULL; inercia no es accuracy. NEW-1 no tiene target y no integra ninguna métrica. Oracle PREDICTION de anomalías usa 0=anómalo/1=típico; el modelo local usa 1=alerta y explica la diferencia. No hay probabilidades, causalidad, garantía comercial ni decisiones sobre personas reales. Estos algoritmos JS no son las implementaciones privadas de Oracle Machine Learning.

## E — Graph, Spatial y JSON Relational Duality

**Graph:** cuatro casos sintéticos, hasta nueve vértices y dieciséis aristas. DFS de caminos simples con uno a tres saltos, relación y peso. Recorrido deduplica vértices; caminos conserva secuencias al destino; patrón utiliza exactamente dos aristas y tres vértices distintos. Un cursor estable avanza y retrocede sobre la misma geometría; volver no invierte la relación empresarial. Los resultados conservan procedencia. No hay shortest-path general, motor PGQ o prueba de fraude/AML/causalidad. SQL GRAPH_TABLE usa formas de longitud fija y no se ejecuta.

**Spatial:** coordenadas cartesianas 2D, SRID NULL y unidades sintéticas. Puntos, polilíneas y rectángulos alineados no degenerados. Distancia Euclidiana, Top-K por distancia/ID, interior estricto frente a BOUNDARY/OUTSIDE y recorte Liang–Barsky. Un contacto de esquina cuenta como interacción. Epsilon JS 1e−10 no reproduce toda la tolerancia/topología Oracle. El MBR de una ventana circular descarta sin calcular distancia; candidatos requieren evaluación exacta y pueden ser falsos positivos. No hay R-Tree físico, geodesia, mapas o tráfico reales. El radio no participa en vecinos; en intersección la consulta es Z1. Viajan referencias, las geometrías permanecen fijas. SDO_ANYINTERACT requiere Oracle JVM en Autonomous AI Serverless según la documentación consultada; no se habilita desde la academia.

**Duality:** amplía el caso 9 con pedidos 1001/1002/1003, PK/FK y procedencia de cada campo. Reutiliza los helpers de A; order es opcional con default 1001. Solo UPDATE de cantidad entera positiva en una línea existente. Otros campos e INSERT/DELETE se deniegan. La tabla cambia al recibir el patch; la respuesta anterior permanece rotulada hasta releer el mismo documento. No hay almacenamiento JSON duplicado, ETAG, concurrencia, autorización real ni certificación general de restricciones Oracle. SQL JSON_TRANSFORM y anotaciones son referencias estáticas.

## F — Integridad

Tres casos (AML, comercio, operaciones), cuatro registros. SHA-256 propio con UTF-8, padding y multibloque contrastados con Node crypto. No reproduce el formato ni SHA2-512 de Oracle. La verificación distingue contenido, enlace, secuencia, prefijo confiable y ancla previa. Rehash puede restaurar consistencia interna, pero no el ancla declarada confiable. No hay consenso, firma ni prueba de veracidad de hechos.

Retención usa días discretos 10/40 y edad estrictamente mayor que 16/30; no certifica límites timestamp reales. UPDATE convencional permitido y protegido denegado. La purga educativa presupone privilegio y deja auditoría; blockchain individual conserva el lote para verificar. Comparison utiliza instancias identificadas por política y procedencia común, sin mezclar versiones en Inspector. Tras purgar no se emite certificado de verificación. Revisar COMPATIBLE, versión, APIs, privilegios, backup/recovery y reloj. SQL v1 SHA2_512/NO DROP/NO DELETE es estático.

## G — Agentes y MCP

Objetivo, plan prefijado, política, vector/KB, SQL catalogado, evidencia, validación y respuesta inspeccionables. La traza muestra reglas, no pensamiento privado de un LLM. Pending/reject bloquean; approve exige también permiso write y evidencia válida. Fallo de herramienta o validación impide la propuesta. La única acción registra una revisión local: no pagos, reembolsos ni órdenes externas. La documentación de Select AI Agent usa DBMS_CLOUD_AI_AGENT; el producto real depende de versión/servicio/perfiles/privilegios. No se promete cero egreso.

MCP fija el contrato 2025-11-25 sin afirmar que sea la última revisión. Host, client, server, negociación, capabilities, initialized sin id, descubrimiento y tools/resources/prompts son mensajes locales. messageId visual se separa del id JSON-RPC correlacionado. Método desconocido produce -32601; error de herramienta puede ser result.isError. El gate local no implementa OAuth, transporte, autenticación, sampling, cancelación o servidor productivo. La guía local de presentación complementa el dashboard sin telemetría ni librerías externas.

## H — Database Expert

| Módulo | Modelo implementado y límites |
| --- | --- |
| Transactions | Dos sesiones/dos filas, READ COMMITTED por sentencia, versiones privadas/comprometidas, UNDO y SCN educativos. COMMIT publica; ROLLBACK deshace; SAVEPOINT conserva lo anterior y el caso termina con rollback completo. Deadlock rechaza una sentencia, luego la aplicación decide rollback de B; no se promete víctima real ni rollback automático de toda la TX. Latch/mutex es conceptual y separado de row locks. |
| REDO/Recovery | TX1 confirmada/TX2 sin confirmar. LGWR persiste antes del ack/DBWR; un datafile puede contener cambios no confirmados. Checkpoint no confirma TX2. Recuperación reaplica ambas TX y deshace TX2. UNDO se supone persistente; se omiten sus propias escrituras. Sin archivelog, media recovery, formato REDO o RTO medido. |
| Partitioning | Seis filas, igualdad por periodo/región/key. Range, list, hash módulo 2 y composite range-hash. Asignación única y pruning por claves contrastados contra scan completo. Hash local no reproduce Oracle. Sin NULL, pruning dinámico, índices o plan observado. |
| Materialized Views | SUM/COUNT no NULL, DML update/insert/delete y frescura. COMPLETE reagrupa; FAST aplica delta; PCT recalcula H1/H2; LPCT recalcula un rango lógico sin mover filas. Faltan requisitos → rechazo incremental/fallback base. Rewrite requiere fresco todo el alcance; sin mezcla parcial ni coste. Se contrasta el resultado real de la MV con agregación independiente. SQL C/F/P/L y LPCT de una clave documentados para 26ai/servicio aplicable, no ejecutados. Sin PMOPS ni certificador completo de capacidades. |
| Data Guard | Tres TX, ASYNC en Performance y SYNC/AFFIRM en Availability/Protection. Fallo antes de TX3: Availability puede continuar degradada; Protection impide nuevos commits. No simula incertidumbre de COMMIT en vuelo. Recepción durable y apply separados. Switchover exige sincronía; failover aísla el primario y aplica REDO disponible. Solo se atribuye pérdida a commits no recibidos. Conteos, sin segundos RPO/RTO, FastSync, far sync, FSFO o fencing real. |
| GoldenGate | TX1/TX3 comprometidas, TX2 revertida excluida. Extract/trails/Distribution/Receiver/Replicat secuenciales, precommit omitido. Filtro en Replicat y aplicación atómica con checkpoint. Una unidad filtrada vacía avanza checkpoint sin inventar transferencia o commit de negocio. Fallo no parcializa TX3; reintento local evita doble efecto, sin promesa universal exactly-once. Sin DDL, bidireccionalidad, conflictos o replicación real. |
| RAC | Dos instancias, un bloque y una base compartida. CR no concede escritura; current concede X a B y conserva CR anterior en A. GES de TX y GCS de bloque separados. COMMIT supone REDO local durable, sin forzar escritura del bloque; writeback es independiente. GCS/GRD son distribuidos aunque se agrupen visualmente. Sin protocolo LMS completo, PI, remastering o failover. Datafile/puerto premium existente y ruta inversa compartida. |
| Exadata | Tres regiones de dos filas/cuatro campos. value > 0/40/80/120 y proyección key/key-value/all. Convencional transporta bloques; Smart Scan elegible se supone y filtra/proyecta en celda. Min/max preexistentes pueden descartar sin leer. Comparación secuencial con mismo input/timeline/arquitectura. Conteos exactos de regiones, bloques, filas y campos, sin bytes, latencias o porcentajes. Sin iDB físico, compresión, cifrado o Bloom filters. |

## I — Catálogo y Learning Paths

Catorce áreas incluyen exactamente una vez los 39 capítulos. Ocho rutas muestran nivel, objetivos, prerrequisitos sugeridos y progreso. No bloquean el acceso ni constituyen certificación. El progreso se deriva de visited/completed y de las actividades existentes; no se crean nuevas claves ni se confunde exploración con finalización. Se preservan rutas y datos previos. Las miniaturas del catálogo son conceptos estáticos específicos, no simulaciones nuevas.

## Límites transversales

Cada laboratorio mantiene su único timeline lógico; la escena recibe snapshots anteriores durante tránsito y actualiza recepción al 100 %. Tubo y movimiento comparten path.d y muestreo SVG nativo. No se agregan relojes de decoración. Al salir se pausa y libera SVG Expert; volver reconstruye el mismo estado pausado. Presentation comparte controlador e Inspector recibe valores actuales en el contenedor seleccionado.

Persisten pausas ocasionales de cadencia y el indicador Chrome de memoria alta bajo determinadas sesiones. Las mediciones se limitan al entorno evaluado. No hay prueba en móviles físicos, certificación WCAG exhaustiva ni garantía de arranque frío offline. La publicación Expert requiere la auditoría/CI y la aprobación de merge; el sitio público mantiene Master hasta entonces.
