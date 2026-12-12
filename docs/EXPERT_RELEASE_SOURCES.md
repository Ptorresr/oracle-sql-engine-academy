# Expert Release — referencias verificadas

Registro incremental. Consulta inicial: 11-12-2026. Las referencias se usan para revisar afirmaciones y sintaxis; no son recursos runtime. Los módulos no conectan con Oracle ni ejecutan SQL.

## A — Diseño y normalización

| Referencia | Uso y límites |
| --- | --- |
| [Oracle AI Database 26ai — Constraints](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html) | PK, FK, UNIQUE, CHECK y NOT NULL. El diseñador distingue nulabilidad de FK y participación del padre; una FK no garantiza que cada padre tenga un hijo. |
| [26ai — Nulls](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html) | Separar semántica SQL con NULL del modelo relacional de conjuntos y valores completos. |
| [26ai — CREATE JSON RELATIONAL DUALITY VIEW](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/create-json-relational-duality-view.html) | Documento raíz con `_id`, tablas identificables, arrays por relaciones 1:N y documento ensamblado sobre tablas. |
| [26ai — Creating Duality Views](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/creating-duality-views.html) | Estructura limitada de SQL/JSON; relaciones entre subconsultas y claves. El ejemplo usa el mismo esquema comercial del caso1. |
| [26ai — Updating annotations](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/annotations-no-update-no-insert-no-delete-allow-disallow-updating-operations.html) | Solo lectura por defecto; anotación de columna puede sobrescribir la de tabla. Cantidad admite UPDATE en la vista del caso; el DML directo depende de privilegios y restricciones propios. |
| [26ai — Nesting / unnesting](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/duality-view-nesting-and-unnesting.html) | `UNNEST` incorpora nombre de producto en el objeto de la línea, conservando el mapeo relacional. |
| [RPI — Normalization](https://www.cs.rpi.edu/academics/courses/fall24/csci4380/fall2024/course_notes/normalization.html) | Contraste de cierre, claves, proyección, cobertura y chase FD. Implementación y datos propios. |
| [Fagin, 1981 — Domain-Key Normal Form](https://s3.us.cloud-object-storage.appdomain.cloud/res-files/500-tods81.pdf) | DKNF como consecuencia de dominios y claves; no equipararla automáticamente a usar PK y CHECK. |
| [Boston University — Normal Forms](https://www.cs.bu.edu/fac/gkollios/cs460f17/Slides/NF.pdf) | Contraste docente de MVD/JD y definiciones superiores. La academia no ofrece un verificador general de implicación MVD/JD, 6NF temporal o DKNF. |

Los scripts se revisaron estáticamente contra estas referencias. No se probaron en una instancia Oracle. No se afirma disponibilidad comercial universal por edición o servicio; el usuario debe comprobar soporte, privilegios y requisitos de su entorno 26ai. Los ejemplos solo son material de prácticas.

## B — AI Vector Search (26ai)

- [VECTOR_DISTANCE](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/vector_distance.html): COSINE, EUCLIDEAN y DOT negado; dimensiones compatibles. JS usa Number; no se afirma identidad numérica con FLOAT32.
- [Exact similarity search](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/perform-exact-similarity-search.html): `FETCH EXACT FIRST`; la referencia exacta mantiene corpus, consulta, filtro, métrica, dimensiones y K.
- [Vector index guidelines](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/guidelines-using-vector-indexes.html), [HNSW](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/hierarchical-navigable-small-world-index-syntax-and-parameters.html) y [CREATE VECTOR INDEX](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/create-vector-index.html): organizaciones INMEMORY NEIGHBOR GRAPH y NEIGHBOR PARTITIONS. Los parámetros del laboratorio no se equiparan a configuración interna Oracle.
- [TO_VECTOR](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/to_vector.html): ejemplos de vectores literales con dimensionalidad y formato explícitos. SQL revisado, no ejecutado.

## C — Generative AI

- [26ai UTL_TO_CHUNKS](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/utl_to_chunks-dbms_vector_chain.html): firma, metadatos, offsets1-based y límites de `by=words/max=50/split=sentence`. El chunkerJS es distinto.
- [26ai Hybrid Search](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/understand-hybrid-search.html) y [SEARCH](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/search.html): ramas,UNION,RRF y normalización de scores. El ejemplo documental usaUNION/RRF; el scoreJS sin normalizar no se equipara al producto.
- [Autonomous AI Database · SelectAI](https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/select-ai-examples.html): SHOWSQL, perfiles, contexto y acciones. La academia no configura perfiles ni evalúa inferencia. SQL y resultados se verifican estáticamente y con el modelo local; no con una instancia Oracle.

## D — Machine Learning

- [26ai DBMS_DATA_MINING](https://docs.oracle.com/en/database/oracle/oracle-database/26/arpls/DBMS_DATA_MINING.html): funciones, algoritmos, ajustes, privilegios y firmaCREATE_MODEL.
- [26ai PREDICTION](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/PREDICTION.html): clasificación/regresión/anomalías,USING y codificación0anómalo/1típico.
- [26ai CLUSTER_ID](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CLUSTER_ID.html): scoring de un modelo de clustering existente.
- Ningún algoritmoJS se equipara a su homónimoOracle. Ejemplos estáticos, sin prueba en instancia ni declaración universal de disponibilidad/licencia por edición.

## E.1 — Property Graph

- [26ai CREATEPROPERTYGRAPH](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/create-property-graph.html):vertex/edge tables,KEY,SOURCE/DESTINATION,labels/properties yprivilegios.
- [26ai GRAPH_TABLE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/graph_table-operator.html):MATCH,condiciones,COLUMNS y patrones dirigidos. SQLestático; no se ejecuta ni se afirma equivalencia de planes/ordenDFSconOracle.

- [26ai Value Expressions forGRAPH_TABLE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/value-expressions-graph_table.html):COLUMNS/WHERE admiten expresionesSQL y propiedades; concatenación y sumas del generador deformas fijas.

## E.2 — Spatial

- [26ai Spatial relationships/filtering](https://docs.oracle.com/en/database/oracle/oracle-database/26/spatl/spatial-relationships-and-filtering.html):relaciones,contención,proximidad yvecinos.
- [26ai SDO_CONTAINS](https://docs.oracle.com/en/database/oracle/oracle-database/26/spatl/sdo_contains.html):contención y requisitosdeloperador.
- [26ai SDO_ANYINTERACT](https://docs.oracle.com/en/database/oracle/oracle-database/26/spatl/sdo_anyinteract.html):contacto/intersección; ejemplo conrectángulo yWHEREboolean; OracleJVMrequerido enAutonomousAIServerless.
- [26ai SDO_GEOM.SDO_DISTANCE](https://docs.oracle.com/en/database/oracle/oracle-database/26/spatl/sdo_geom-sdo_distance.html):firma(tol),SRID,unidades ydistancia mínima. SQLrevisadoestáticamente,noprobadoenOracle.

## E.3 — JSON Relational Duality

- [26ai overview](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/overview-json-relational-duality-views.html):documentos generados sobre lasmismas tablas,no requisito de copiafísica completa.
- [26ai updating documents/data](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/updating-documents-data-duality-views.html):UPDATEdata/JSON_TRANSFORM/SETylecturaantes/trascambio.
- [26ai annotations](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/annotations-no-update-no-insert-no-delete-allow-disallow-updating-operations.html):anotación de columnaUPDATEfrente a operaciones protegidas.
- [26ai rules](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/rules-updating-duality-views.html):compatibilidad de cambios yETAG. El modeloomite concurrencia explícitamente; no pretende certificar estasreglas.

## F — Data Integrity

- [26ai Managing Tables](https://docs.oracle.com/en/database/oracle/oracle-database/26/admin/managing-tables.html): capítulos Immutable/Blockchain, retención, versiones, restricciones y borrado de expiradas mediante paquetes con privilegios; anclas/digests y límites ante recuperación. SQL de referencia v1 y SHA2_512, distinto del modelo.
- [26ai Tables and Table Clusters](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/tables-and-table-clusters.html): tablas protegidas e integridad; no sustituyen veracidad de datos ni revisión de seguridad.

## G — Agentic Applications / MCP

- [Oracle · Getting Started Select AI Agent](https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/getting-started-select-ai-agent.html): DBMS_CLOUD_AI_AGENT con agentes,herramientas,tareas y equipos;revisar prerrequisitos. No se ejecuta.
- [Capability matrix](https://docs.oracle.com/en/database/oracle/oracle-database/26/saicm/index.html): disponibilidad por versión/servicio,no universal.
- MCP2025-11-25:[arquitectura](https://modelcontextprotocol.io/specification/2025-11-25/architecture),[tools](https://modelcontextprotocol.io/specification/2025-11-25/server/tools),[resources](https://modelcontextprotocol.io/specification/2025-11-25/server/resources),[prompts](https://modelcontextprotocol.io/specification/2025-11-25/server/prompts),[autorización](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization). Versión fijada como contrato educativo,sin afirmarla última revisión.

## H.1 / H.2 — Concurrencia y recuperación

- [26ai Transactions](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/transactions.html):ACID,COMMIT,ROLLBACK,SAVEPOINTy sentencia frente a transacción.
- [26ai Data concurrency and consistency](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/data-concurrency-and-consistency.html):lectura consistente,bloqueos,deadlocks,latches/mutexes.
- [26ai Process architecture](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/process-architecture.html):LGWR/DBWn ywrite-ahead logging.
- [26ai Instance recovery](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/oracle-database-instance.html):checkpoint,rollforward/rollback. SQL estático ymodelo local,no probado eninstancia.

## H.3 / H.4 — Particiones y materialización

- [26ai Partitioning concepts](https://docs.oracle.com/en/database/oracle/oracle-database/26/vldbg/partition-concepts.html):range/list/hash/composite.
- [26ai Partition availability/pruning](https://docs.oracle.com/en/database/oracle/oracle-database/26/vldbg/partition-availability.html):pruningporclaves,planes ylimitaciones.
- [26ai Refreshing MVs](https://docs.oracle.com/en/database/oracle/oracle-database/26/dwhsg/refreshing-materialized-views.html):C/F/P/L,logs,trackingyrefrescos.
- [26ai Advanced MVs](https://docs.oracle.com/en/database/oracle/oracle-database/26/dwhsg/advanced-materialized-views.html):requisitosPCT,agrupación/clave/marker yrestricciones.
- [Autonomous LPCT](https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/logical-partition-change-tracking.html):DDLtrackingRANGE/INTERVALdeunaclave,metadatos,freshnessyqueryrewrite. No se afirmaequivalenciadeversiones/serviciosnisintaxisprobadaeninstancia.

## H.5 / H.6 — Continuidad y replicación

- [26ai DataGuard protection](https://docs.oracle.com/en/database/oracle/oracle-database/26/sbydb/oracle-data-guard-protection-modes.html):modos,ASYNC/SYNCydegradación;elmodelo eligesoloSYNC/AFFIRM.
- [26ai role transitions](https://docs.oracle.com/en/database/oracle/oracle-database/26/sbydb/managing-oracle-data-guard-role-transitions.html):switchover/failoveryrequisitos;no se generancomandosdeoperación.
- [GoldenGate26 trails](https://docs.oracle.com/en/database/goldengate/core/26/coredoc/administer-trail-file-management.html):Extract,Distribution,Receiver,Replicatytrails.
- [GoldenGate26 Replicat](https://docs.oracle.com/en/database/goldengate/core/26/coredoc/replicat-parallel-replicat.html):integridad/atomicidaddetransacciones;múltiplesmodos realesfrentealaplicadorlocal simplificado.

## H.7 / H.8 — RAC / Exadata

- [26ai RAC architecture](https://docs.oracle.com/en/database/oracle/oracle-database/26/racad/introduction-to-oracle-rac/overview-of-oracle-rac-architecture-and-processing.html):basecompartida,interconnect,GCS/GES/GRD.
- [26ai RAC statistics](https://docs.oracle.com/en/database/oracle/oracle-database/26/racad/monitoring-performance/monitoring-oracle-rac-statistics-and-wait-events.html):CR/current,transferenciasylecturadisco;laacademianolas mide.
- [Exadata Offloading](https://docs.oracle.com/en/engineered-systems/exadata-database-machine/sagug/offloading-data-search-retrieval-processing.html):predicados/proyeccióndecolumnasyscanselegibles.
- [Exadata StorageIndex](https://docs.oracle.com/en/engineered-systems/exadata-database-machine/dbmso/storage-index.html):min/maxporregiónparaevitarI/O;elmodelonoreproduceimplementaciónfísica. RevisarversionesdeSystemSoftware/plataforma/servicio,noafirmardisponibilidaduniversalporSQL26ai.
