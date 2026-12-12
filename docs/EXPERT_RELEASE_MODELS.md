# Expert Release — modelos y límites

El alcance aceptado está en [EXPERT_RELEASE_SCOPE.md](EXPERT_RELEASE_SCOPE.md). Este registro describe lo implementado; no atribuye al navegador capacidades de Oracle. No hay backend, SQL ejecutado, modelos AI, claves, llamadas MCP ni métricas Oracle.

## A — modelado relacional

Ver [NORMALIZATION_FORMAL_CORE.md](NORMALIZATION_FORMAL_CORE.md). Cierres, claves, implicación, proyección y chase FD son demostraciones bajo restricciones declaradas y límites explícitos. Instancias pequeñas no establecen dependencias universales. MVD/JD de los casos4NF/5NF requieren las premisas empresariales indicadas. Temporal, DKNF y normalización superior no reciben certificación general. Los eventos redistribuyen referencias de atributos; no son migración física. Diseñador ER, desnormalización, Star/Snowflake y dualidad tienen operaciones y límites propios.

## B — vectores

Tres corpora de ocho documentos, vectores sintéticos de dos/tres dimensiones. COSINE, EUCLIDEAN y DOT negado usan el motor de distancias existente. El scan exacto filtra y ordena por distancia/ID. HNSW educativo tiene niveles fijos, vecindades k-NN simétricas, greedy en capas altas y cola best-first acotada enL0; no reproduce la construcción ni internals Oracle. Los candidatos incluyen toda distancia calculada, no solo nodos expandidos. IVF usa tres centroides, inicialización determinista por puntos alejados y hasta ocho iteraciones k-meansL2; no es el entrenamiento de Oracle. Consultar todos los grupos recupera la referencia exacta en este modelo.

La comparación mantiene corpus, consulta, dimensiones, métrica, filtro yK. Recall = intersección del resultado aproximado con Top-K exacto / tamaño de este último; si el denominador es0 se declara no aplicable. Comparaciones, candidatos y expansiones son conteos del modelo, no tiempos, CPU, memoria o costes Oracle. NumberJS puede diferir de FLOAT32. Consulta lógica por aristas diferenciadas; las referencias de vectores viajan por conductos compartidos. Escenas inactivas se liberan sin borrar estado ni autoplay al volver.

## C — Generative AI

RAG ingiere referencias documentales, segmenta por puntuación o documento completo y asigna a cada chunk el vector sintético de su documento. Cada ID conserva docId, offset1-based y longitud. El chunker JS no equivale a UTL_TO_CHUNKS. La recuperación exacta aplica filtro/COSINE, ordena por distancia/ID, seleccionaK y construye contexto/prompt. La respuesta es concatenación extractiva determinista con IDs citados. No hayLLM. Sin evidencia se abstiene. Los documentos se tratan como datos no confiables, no instrucciones; el laboratorio no certifica veracidad ni una defensa de seguridad de producción.

Hybrid mantiene filtro común, calcula intersección de tokens únicos normalizados (sinBM25/stemming), distanciaCOSINE y dos rankings acotados. FusiónUNION porID, RRF = suma de1/(penalty+posición), ausente aporta0; despuésTop-K. El score local no está normalizado a100 ni reproduce el score Oracle. Consulta textual alternativa mantiene explícitamente fijo el vector para mostrar desacuerdo de señales.

SelectAI tiene tres casos empresariales con metadatos y funciones de evaluación conocidos. Cuatro candidatos: correcto, columna inexistente, DELETE denegado y filtro contrario a la intención. El validador reconoce exclusivamente el catálogo; no parseaSQL ni constituye frontera de seguridad general. Solo el candidato aceptado habilita el evaluadorJS; los rechazados emiten razón y cero filas. SQL Oracle y sintaxis SelectAI son referencias estáticas, no ejecutadas. Los requisitos reales de soporte, proveedor, perfil y privilegios siguen aplicando.

Los tres laboratorios tienen composiciones propias y un timeline compartido con controles/Presentation/Inspector. Las referencias animadas son lógicas; no se presentan como tráfico de red, embeddings generados ni bloques físicos.

## D — Machine Learning

Cuatro tareas por escenario sintético: abandono (stump binario1D), ventas (OLS1D), segmentación (k-means2D), transacciones (baselinez-score1D). Diez filas por tarea; training4/6filas, resto holdout. Imputación con media de training; clustering estandariza usando desviación poblacional de training (escala1si constante). La partición se define por orden declarado, no se aleatoriza ni optimiza con holdout. Nunca usar las etiquetas de referencia como features de clustering/anomalías.

El stump evalúa umbrales de training y ambos sentidos y minimiza errores con desempate determinista. OLS estima coeficientes con training;X constante produce pendiente0/mediaY. K-means usa puntos alejados, asignaciónL2/medias y hasta12iteraciones; un grupo vacío conserva su centro anterior. No se certifica óptimo global. El baseline ajustaμ/σ;|z|≥umbral marca1=alerta;σ0yvalor diferente genera alerta conzNULL. OraclePREDICTION de anomalías usa0=anómalo/1=típico: la diferencia está visible.

Holdout calcula confusionmatrix/accuracy/precision/recall,MAE/RMSE/R² o distancias cuadráticas/inercia según la tarea. Denominadores vacíos producenNULL. Inercia no es accuracy. NEW-1no tiene target y no forma parte de ninguna métrica. Los charts representan observaciones/modelo; las alertas y la predicción nueva solo se muestran después del evento correspondiente. No se inventan probabilidades ni intervalos de confianza. Estos algoritmosJS no son los algoritmos privados/ajustes deOracleML. SQL26ai es material estático con tablas de prácticas y privilegios como prerrequisitos; no ejecutado. No se aplica a datos privados ni determina resultados sobre personas reales.

## E.1 — Property Graph

Grafo dirigido de2–9vértices y hasta16aristas; datasets de fraude/AML/clientes/recomendaciones sintéticos. DFS con caminos simples, profundidad1–3, filtro de relación y peso por arista. Recorrido deduplica vértices alcanzados; caminos conserva todas las secuencias de aristas al destino; patrón usa exactamente dos relaciones con tres vértices distintos. Backtracking vuelve por la misma ruta en sentido inverso sin invertir la relación empresarial. El cursor permanece estable; cada path-record tieneIDderivado de aristas y procedencia de vértices. Rechazos muestran filtro o vértice repetido; no hay teletransportes entre búsquedas.

SQLGRAPH_TABLE/CREATEPROPERTYGRAPH26ai se genera con rutas de longitudfija y predicados correspondientes al subconjunto; sinSQLreal ni motorPGQgeneral. Los pesos solo tienen sentido dentro del caso/relación; no comparar sumas de unidades diferentes. Patrones no demuestran fraude,lavado,afinidad,causalidad ni autorización. Los resultados necesitan interpretación y evidencia humana. Mapas Spatial y ampliaciónDuality pendientes.

## E.2 — Spatial

Plano cartesiano2D,SRIDNULL y unidades sintéticas. Hasta30geometrías: puntos,polilíneas(2–16vértices) yrectángulos con límitesno degenerados. No mapas/ubicaciones reales. DistanciaEuclidiana,TopKdistancia/ID,contención estricta(INSIDEvsBOUNDARYvsOUTSIDE) yclippingLiang–Barsky de cada segmento. Un contacto en esquina cuenta como interacción; tramos recortados conservan coordenadas e intervalosparamétricos. EpsilonJS1e−10; no equivale a tolerancias/topología completas deOracle.

MBRde unaventana circular filtra puntos por boundingbox antes de distancia exacta; descartados no calculan distancia. La prueba contrasta resultados con scanexacto ydemuestra falsospositivos. NoR-Tree,páginas,almacenamiento,filtrosOracleprivados ni porcentajesde rendimiento. En vecinos,radio nointerviene ycolor de recepción esperaalTopK. Enintersección,la consulta esZ1,nounpuntoconradio. Tubos transportan referencias; ninguna geometría se traslada por elmapa.

SQL26ai de referencia:SDO_GEOM.SDO_DISTANCE,SDO_CONTAINS,SDO_ANYINTERACT. No se ejecuta ni se afirmausodeíndice en la consulta matemática. OracleJVMesrequisitodeSDO_ANYINTERACTenAutonomousAIServerlesssegúndocumentación consultada. RequisitosdeSRID,metadatos,tolerancia,servicio yprivilegios deben revisarse en unentornoreal.

## E.3 — JSON Relational Duality

Reutiliza caso9/datos comerciales yfunciones deA. `dualityUpdate` recibeorderopcional(default1001) para trabajar pedidos1001/1002/1003sin alterarA. Un documento conserva_id/pedidoId,cliente ylíneas con identificadores; las referencias muestran PK/FK/origen de cada campo. UPDATEsolo cantidad,en línea existente yentero positivo; otroscampos/INSERT/DELETEse deniegan. Cambioaplicado aDETALLE_PEDIDOse refleja al volveraleer eldocumento. Lapantalla puede conservar la respuesta previa,muy claramente etiquetada; no representa almacenamientofísicoduplicado.

TablasHTMLySVGse actualizan conelestado deltimeline. Un gate visual noescontroldeseguridadgeneral; mapeo limitado,requisitosdeprivilegios de tablas/vista no certificados. _metadata/etag,conflictos yconcurrencia no simulados. SQL26ai utiliza la definición delcaso9yJSON_TRANSFORMenunaactualizaciónpermitidaconrollback. No probadoenOracle. Campos deidentidad/datoscompartidos permanecenprotegidos por elcontratode la vista educativa.

## F — Data Integrity

Tres casos sintéticos: AML, comercio y operaciones; cuatro registros por caso. Canonicalización JSON propia y SHA-256 calculado (UTF-8/padding/multibloque contrastados con Nodecrypto). No reproduce el formato ni SHA2-512 de Oracle. Cada registro tiene receptor y hash previos; verificar distingue contenido, enlace, secuencia, prefijo confiable y ancla previa independiente. Tamper rompe contenido; rehash puede restaurar enlaces pero difiere del ancla. No consenso distribuido, firma ni prueba de veracidad de los hechos.

La retención usa reloj discreto día10/40 y edad estrictamente mayor a16/30; no certifica límites timestamp reales. UPDATE convencional permitido, protegido denegado. Purga del lote solo elimina expiradas en protegidas, suponiendo privilegio educativo y dejando auditoría local. Blockchain individual conserva el lote para verificar y muestra elegibilidad sin purgar. Comparación utiliza instancias regular/immutable/chain con IDs separados y procedencia compartida; evita mezclar versiones en Inspector. Oracle impone requisitos de versión/COMPATIBLE/privilegios, retención y APIs; backup/recovery y reloj siguen siendo relevantes. SQL estático Blockchain VERSION v1, SHA2_512, NO DROP40 y NO DELETE16/30; no ejecutado.

## G — Agentic Applications / MCP

Agente basado en reglas: plan fijo, política seleccionada por caso (sin score inventado),consulta de un registro de catálogo,evidencia y validación. Pending/reject impiden acción;approve exige además write. Errores de herramienta/validación bloquean la propuesta. La acción registra solo una revisión local,no pagos ni decisiones sobre personas. Traza de reglas explícita,no pensamiento privado/inferencia deLLM. SelectAI Agent real administra agentes,herramientas,tareas/equipos medianteDBMS_CLOUD_AI_AGENT; requisitos y flujos de datos dependen de perfil/versión/servicio. No se promete cero egreso.

MCP fijado a especificación2025-11-25. Gate local,noOAuth;sin conexiones. Negociación/capacidades,notificación initialized sinid,descubrimiento y operación por tools/resources/prompts. Solicitudes y respuestas id1/2/3,identidad visual messageId separada. Método desconocido -32601;fallo de herramienta result.isError. El host sigue siendo responsable de consentimiento y contexto. No se implementa todo el protocolo,transporte,seguridad,sampling,cancelación oservidor productivo. Guía de presentación estática local complementa aldashboard integrado; sin telemetría o librerías adicionales.

## H.1 / H.2 — Transactions / REDO & Recovery

Dos sesiones/dos filas conREAD COMMITTED,imágenesUNDO,versiones privadas,bloqueos,esperas ySCNeducativos. COMMITpublica ambos cambios;ROLLBACKrevierte;SAVEPOINTmantiene el cambio previo yel ejemplo termina conrollbackcompleto. LecturaBduranteA usa versión comprometida anterior;la siguiente sentencia después deCOMMITve nuevos valores. Espera deescritura no impide lectura ordinaria. Deadlock rechaza sentenciaBsin deshacer su trabajo previo;la aplicación haceROLLBACKdeB,liberarecursos yAcontinúa. Latch/mutex es representación conceptual separada,no rowlock ni scheduler.

REDOconLSNlocal:TX1confirmado yTX2no confirmado. LGWRpersiste cambio/COMMITantes delack;datafileno necesita actualizarse. Checkpoint escribe ambosbuffers trasREDOdurable;no confirmaTX2. Fallo deinstancia pierdeRAM;rollforwardreaplicaTX1/TX2,UNDOdeshaceTX2. Se suponeUNDOrecuperable/persistente yse omite detalle de sus propias escrituras. Sinmediarecovery,archivelog,temporizaciónni métricasOracle.

## H.3 — Partitioning

Seis filas,igualdadesperiodo/región/key;rangeperiodo<3,listN/S/OTHER,hashkeymod2ycomposite range-hash. Asignaciónúnica,selecciónporclaves de partición independiente deldataset yfiltrado residual. Todas combinacionescontrastadas contra scancompleto;sin podarfalsosnegativos. Hashlocalno reproduceOracle,SQLusaHASHrealconotraasignaciónposible. No pruning dinámico,NULLs,índicesoSQLobservado. Conteos≠tiempo.

## H.4 — Materialized Views

SUM/COUNTpor periodo noNULL. BUILDinicial,ONDEMAND,DMLupdate/insert/delete. COMPLETEreagrupatodo;FASTaplicadeltaSUM/COUNT;PCTrecomputaparticiónfísicaH1/H2;LPCTrecomputarangodeunperiodo,sinmoverfilasfísicamente. Freshnessgranular solo sihaycapacidadtrackingdeclarada;faltarequisitomarcaglobalSTALEyrechazarefrescoincremental. QueryRewriteusaMVsolo si todo elalcanceestáfresco;deotro modoagregabase. Noimplementarewriteparcialmixtonicostes. Resultadorealderivado delaMVsecontrastaconagregaciónindependiente,no sesustituyeporla referencia esperada. SQL26aiincluyegrupos/COUNT/logopcional/LPCTdeunaclave yREFRESH C/F/P/Lsegúncaso,conprerrequisitos,noejecutado. NoPMOPSniunvalidadorOraclecompletodecapacidades.

## H.5 — Data Guard

TresTXdeunafila;ASYNCenMaximumPerformanceySYNC/AFFIRMenAvailability/Protection. FallodeenlaceantesTX3:Performance/Availabilitypuedenconfirmarsinrecibir;Availabilitydeclara degradación. ProtectionnoaceptaTX3,nosimulaCOMMITenvueloniincertidumbredeack. RecepciónSRLdurableyapplyseparados;lagdeúltimaTXopcional. Switchoverrequiereenlacesano/sinbrecha ycompletaapplypendiente;failoveraíslaaprimariofallido,promuevestandbyydrenaredodisponible. Pérdidasolo seatribuyeacommitsnorecibidostrasfailover. Exposicióneapplypending enconteos,nosegundos;RPO/RTOno medidos. SinFastSync,far sync,FSFO,fencingreal,reinstatementoconfiguraciónDB.

## H.6 — GoldenGate

UnidadesTX1/TX3comprometidasyTX2revertida. Extract/trails/Distribution/Receiver/Replicatseqüenciales;bufferingprecommitomitido. Filtroregión enReplicat,operacionesseleccionadasaplicadas atómicamente,checkpointtraséxito. Unidadesvacíasavanzancheckpointprocesado,sintransferenciaficticiaocommitdenegocio. Desconexióndejartrail local;applyerrornoparcializaTX3niavanzacheckpoint. Reintento explícitodemodelo evitalosefectosdobles;no certificaexactly-onceuniversal niresolución deconflictos. Fuente/targetmantienendiferenciasreales eInspectorscopedactual. Modelológicodeobjetos,distintodeDataGuardfísicodecontinuidad. SinDDL,bidireccionalidad,redoreplicaciónOracle real.

## H.7 — RAC

Dosinstancias,unbloque,una base compartida. SeeddiscoA,solicitudCRdeB,currentholderAseconserva. TransferenciacurrentconcedeXaByretieneCRanteriorenA;despuésBmodifica/confirmaywritebackopcionalindependiente. GEScasosuponeSELECTFORUPDATEdeA(sincambiovalor),BesperaescrituraperopuederecibirCR;COMMITAliberaenqueueyGCScoordina currentporseparado. GCS/GRDseagrupanlógicamenteperosondistribuidos;norepresentanservidorcentral. DatosSCN10/11educativos,sinprotocolofísico,PIcompletas,remasteringofailover. PuertoDatafilecalculadodesdeassetaprobado,rutasbidireccionalesusanun.dydirecciónopuesta.

## H.8 — Exadata

Tresregionesdedosfilas,cuatrocampos,noNULL. Consulta value>0/40/80/120 yproyecciónkey/key-value/all. Convencionaltransmitebloquescompletosafiltros/proyecciónenDB. SmartScanelegibleseasume:filtrayproyectaenCELL,solotransmitecoincidencias/columnasseleccionadas. MetadataSImin/maxpreexistesegúnpremisas;max≤umbraldescartasinleerfilas. Resultadoindependientecontrastaestrategiasyceros;conteosexactosregiones/bloques/filas/camposescalarestransportados,no bytes,porcentajesotiming. Comparaciónalternaambasconfiguraciones sobreelmismoinputenunúnicotimelineyarquitectura. SinprotocoloSQL/iDBreal,formatosfísicos,bloom,compresiónocifrado. SQLestáticonofuerzaoffloadnideclaraestadísticasobservadas.

## Pendiente de implementación

I e integración global. No hay publicación Expert, validaciónCI niPR consolidado todavía. Mantener limitaciones históricas: cadencia ocasional, indicador Chrome de memoria alta, mediciones locales, móvil físico sin evaluar, certificaciónWCAG exhaustiva y arranque frío offline pendientes.
