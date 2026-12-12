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

## Pendiente de implementación

BloquesD–I. No hay publicación Expert, validaciónCI niPR consolidado todavía. Mantener limitaciones históricas: cadencia ocasional, indicador Chrome de memoria alta, mediciones locales, móvil físico sin evaluar, certificaciónWCAG exhaustiva y arranque frío offline pendientes.
