ORACLE AI DATABASE ACADEMY

EXPERT RELEASE A–I

From Data Modeling to Intelligent Applications

1. PERSISTENCIA OBLIGATORIA DEL CONTEXTO

Antes de continuar, guardar esta especificación completa en:

docs/EXPERT_RELEASE_SCOPE.md

Actualizar también:

* AGENTS.md: referencia obligatoria al alcance durante Expert Release.
* SESSION_HANDOFF.md: referencia al alcance y checkpoint actual.
* ROADMAP.md: bloques A–I.
* docs/EXPERT_RELEASE_CHECKPOINT.md: estado de implementación.

En futuras sesiones, consultar estos archivos antes de solicitar información adicional al usuario.

No depender de conversaciones anteriores para recuperar el alcance.

2. ESTADO ACTUAL

Rama:

feature/oracle-ai-database-academy

Trabajo completado:

* b48872b: identidad Oracle AI Database Academy y nuevo lema.
* 5cb8d05: núcleo formal de normalización, cierres, claves candidatas, preservación de dependencias y chase.
* 66/66 suites correctas.
* Árbol limpio.
* Main y GitHub Pages intactos.
* Sin push ni PR de Expert Release.

Preservar estos commits.

Continuar directamente con Normalization Visual Studio y los casos prácticos.

3. AUTORIZACIÓN

Implementar todos los bloques A–I descritos en este documento.

No solicitar aprobaciones individuales por bloque, laboratorio o funcionalidad.

No detenerse después de elaborar un plan.

Utilizar commits incrementales, checkpoints y validaciones internas.

Continuar hasta completar el alcance, preparar la auditoría y abrir un PR consolidado.

El merge final requiere autorización del usuario.

BLOQUE A — DATA MODELING & NORMALIZATION

A.1. Diseño relacional

Implementar:

* Entidades y atributos.
* Relaciones.
* Cardinalidades.
* Participación opcional y obligatoria.
* Relaciones 1:1, 1:N y N:M.
* Tablas asociativas.
* Claves primarias y foráneas.
* Claves candidatas.
* Claves alternativas.
* Claves compuestas.
* Superclaves.
* Atributos primos y no primos.
* Dominios.
* Restricciones.
* Integridad referencial.
* Modelado conceptual, lógico y físico.
* Diagramas entidad-relación.
* Transformación del modelo ER al modelo relacional.

A.2. Núcleo formal

Reutilizar el núcleo implementado en 5cb8d05 y ampliarlo únicamente cuando sea necesario.

Incluir:

* Dependencias funcionales.
* Dependencias parciales.
* Dependencias transitivas.
* Dependencias multivaluadas.
* Dependencias de combinación.
* Axiomas de Armstrong.
* Cierre de atributos.
* Claves candidatas.
* Superclaves.
* Cobertura mínima.
* Síntesis 3NF.
* Descomposición BCNF.
* Preservación de dependencias.
* Descomposición sin pérdida.
* Chase cuando corresponda al modelo soportado.

No inferir restricciones universales únicamente observando datasets pequeños.

Diferenciar propiedades formalmente demostradas, restricciones declaradas, comprobaciones sobre datos y propiedades no verificadas.

A.3. Formas normales obligatorias

UNF / 0NF

Etapa previa a la normalización.

Mostrar listas, grupos repetitivos y estructuras sin normalizar.

1NF

Valores atómicos respecto a sus dominios y eliminación de grupos repetitivos.

2NF

Cumplimiento de 1NF y ausencia de dependencias parciales de atributos no primos respecto a cualquier clave candidata.

3NF

Para toda dependencia funcional no trivial X → A implicada por las restricciones declaradas:

* X es una superclave, o
* A es un atributo primo.

Explicar las dependencias transitivas problemáticas.

BCNF

Para toda dependencia funcional no trivial X → Y, X debe ser una superclave.

Mostrar casos en 3NF que incumplen BCNF.

Explicar que BCNF puede no preservar todas las dependencias.

4NF

Para toda dependencia multivaluada no trivial X →→ Y, X debe ser una superclave.

Mostrar atributos multivaluados independientes.

5NF / PJNF

Explicar dependencias de combinación.

Toda dependencia de combinación no trivial debe estar implicada por las claves candidatas para satisfacer 5NF.

Demostrar descomposiciones válidas y generación de tuplas espurias cuando no existe una dependencia de combinación adecuada.

6NF

Relaciones sin dependencias de combinación no triviales.

Explicar aplicaciones especializadas, particularmente modelado temporal.

No declarar automáticamente una relación temporal como 6NF.

DKNF

Todas las restricciones deben ser consecuencia de restricciones de dominio y clave.

Explicar sus objetivos teóricos y limitaciones prácticas.

No afirmar que PRIMARY KEY y CHECK garantizan por sí solos DKNF.

A.4. Contenido obligatorio por forma normal

Cada forma normal debe incluir:

* Qué es.
* Definición formal.
* Explicación sencilla.
* Requisitos.
* Ejemplo incorrecto.
* Dependencias relevantes.
* Claves candidatas.
* Anomalías.
* Transformación paso a paso.
* Modelo resultante.
* SQL DDL.
* INSERT.
* SELECT.
* Restricciones.
* Validación.
* Ventajas.
* Limitaciones.
* Ejercicio práctico.
* Challenge con explicación de la solución.

No presentar todas las formas normales como una secuencia obligatoria para cualquier sistema.

A.5. Normalization Visual Studio

Crear un laboratorio interactivo con cinco etapas:

01 — Diseñar

Seleccionar entidades, atributos, relaciones y cardinalidades.

02 — Analizar

Identificar dependencias, cierres, claves candidatas, atributos primos y anomalías.

03 — Normalizar

Seleccionar la forma normal objetivo y visualizar la descomposición.

Animar la redistribución de atributos entre tablas y la creación de relaciones PK/FK.

04 — Validar

Verificar las propiedades soportadas por el núcleo formal.

Mostrar preservación de dependencias, reconstrucción mediante JOINs, pérdida de información y tuplas espurias.

Diferenciar verificaciones sobre datasets y demostraciones generales.

05 — Generar SQL

Generar scripts Oracle SQL de los escenarios soportados.

Permitir copiar y descargar.

No ejecutar SQL real.

A.6. NUEVE CASOS PRÁCTICOS OBLIGATORIOS

CASO 1 — SISTEMA COMERCIAL: UNF A 3NF

Dataset inicial:

Pedido	Cliente ID	Cliente	Ciudad	Productos	Cantidades
1001	C01	Pedro	México	Laptop, Mouse	1, 2
1002	C02	Ana	Bogotá	Monitor, Teclado	1, 1
1003	C01	Pedro	México	Monitor	2

Dependencias declaradas:

* pedido_id → cliente_id.
* cliente_id → nombre_cliente, ciudad_cliente.
* producto_id → nombre_producto.
* pedido_id, producto_id → cantidad.

Asumir una única línea por combinación pedido-producto.

Etapas:

UNF:

Productos y cantidades almacenados como grupos repetitivos.

1NF:

Separar productos en filas individuales.

2NF:

Eliminar dependencias parciales respecto a la clave compuesta pedido_id, producto_id.

3NF:

Eliminar dependencias transitivas entre pedido y atributos del cliente.

Modelo final:

CLIENTES:

* cliente_id PK.
* nombre_cliente.
* ciudad_cliente.

PEDIDOS:

* pedido_id PK.
* cliente_id FK.

PRODUCTOS:

* producto_id PK.
* nombre_producto.

DETALLE_PEDIDO:

* pedido_id PK/FK.
* producto_id PK/FK.
* cantidad.

Mostrar:

* Anomalía de inserción.
* Anomalía de actualización.
* Anomalía de eliminación.
* Redundancia.
* Integridad referencial.
* Reconstrucción mediante JOINs.
* Scripts SQL completos.

CASO 2 — UNIVERSIDAD: BCNF

Relación:

ASIGNACION(estudiante, asignatura, profesor)

Reglas:

* Cada combinación estudiante-asignatura tiene un profesor.
* Cada profesor está asociado a una única asignatura dentro del escenario.

Dependencias:

* estudiante, asignatura → profesor.
* profesor → asignatura.

Claves candidatas:

* estudiante, asignatura.
* estudiante, profesor.

Dataset:

Estudiante	Asignatura	Profesor
E01	SQL	P01
E02	SQL	P01
E01	Redes	P02
E03	SQL	P03

Demostrar:

* La relación cumple 3NF.
* Profesor → asignatura incumple BCNF.
* Asignatura es atributo primo.
* Profesor no es una superclave.

Descomposición:

PROFESOR_ASIGNATURA(profesor, asignatura)

ESTUDIANTE_PROFESOR(estudiante, profesor)

Verificar descomposición sin pérdida.

Mostrar que la dependencia estudiante, asignatura → profesor puede dejar de preservarse localmente.

Explicar el compromiso entre 3NF y BCNF.

CASO 3 — RECURSOS HUMANOS: 4NF

Relación:

EMPLEADO_HABILIDAD_IDIOMA(empleado, habilidad, idioma)

Dataset:

Empleado	Habilidad	Idioma
E01	SQL	Español
E01	SQL	Inglés
E01	Python	Español
E01	Python	Inglés

Dependencias declaradas:

* empleado →→ habilidad.
* empleado →→ idioma.

Las habilidades y los idiomas son independientes en este escenario.

Permitir agregar habilidades e idiomas y observar el crecimiento de combinaciones.

Descomponer:

EMPLEADO_HABILIDAD(empleado, habilidad)

EMPLEADO_IDIOMA(empleado, idioma)

Reconstruir mediante JOINs.

Diferenciar dependencias funcionales y multivaluadas.

CASO 4 — PROVEEDORES, PRODUCTOS Y PROYECTOS: 5NF

Relación:

SUMINISTRO(proveedor, producto, proyecto)

Proyecciones:

* PROVEEDOR_PRODUCTO.
* PROVEEDOR_PROYECTO.
* PRODUCTO_PROYECTO.

Escenario A:

Existe una regla empresarial explícita que establece que una combinación ternaria es válida si y solo si las tres relaciones binarias correspondientes son válidas.

Mostrar reconstrucción válida.

Escenario B:

No existe dicha regla.

Dataset:

Proveedor	Producto	Proyecto
S1	P1	J1
S1	P2	J2
S2	P1	J2

Proyectar las tres relaciones binarias y reconstruir mediante JOINs.

Mostrar la aparición de la tupla espuria:

S1, P1, J2.

Explicar por qué no puede asumirse una dependencia de combinación únicamente por tener tres entidades relacionadas.

CASO 5 — INFORMACIÓN TEMPORAL: 6NF

Escenario:

Un empleado cambia de salario, departamento y cargo en diferentes fechas.

Modelo inicial:

EMPLEADO_HISTORIAL(
empleado,
salario,
departamento,
cargo,
vigencia_desde,
vigencia_hasta
)

Descomposición educativa:

* EMPLEADO_SALARIO_HISTORIAL.
* EMPLEADO_DEPARTAMENTO_HISTORIAL.
* EMPLEADO_CARGO_HISTORIAL.

Cada relación contiene:

* Identificador del empleado.
* Valor del atributo.
* Inicio de vigencia.
* Fin de vigencia.

Mostrar líneas temporales independientes.

Permitir seleccionar una fecha y reconstruir el estado del empleado.

Definir explícitamente reglas de intervalos.

Mostrar redundancia causada por cambios independientes.

No afirmar cumplimiento formal de 6NF sin analizar las dependencias de combinación.

CASO 6 — DOMINIOS Y CLAVES: DKNF

Modelo:

PRODUCTOS(
producto_id,
nombre,
precio,
estado
)

Restricciones:

* Identificador único.
* Nombre obligatorio.
* Precio no negativo.
* Estado ACTIVO o INACTIVO.

Mostrar restricciones expresables mediante dominios y claves.

Crear un segundo escenario donde el descuento permitido dependa de la categoría comercial.

Explicar por qué esa restricción entre atributos puede no derivarse exclusivamente de dominios individuales y claves.

Diferenciar:

* Dominios.
* CHECK.
* PRIMARY KEY.
* UNIQUE.
* Reglas empresariales adicionales.

CASO 7 — COMERCIO ELECTRÓNICO: DESNORMALIZACIÓN

Comparar:

Modelo normalizado:

* CLIENTES.
* PEDIDOS.
* PRODUCTOS.
* DETALLE_PEDIDO.

Modelo desnormalizado:

Estructura orientada a consultas que incorpora datos redundantes derivados.

Simular:

* Inserciones.
* Actualizaciones.
* Eliminaciones.
* Consultas.
* Redundancia.
* Inconsistencia.
* Mantenimiento de datos derivados.
* JOINs requeridos.
* Información desactualizada.

Diferenciar datos redundantes de hechos históricos independientes, como el precio acordado al realizar una compra.

No afirmar mejoras de rendimiento reales sin mediciones.

CASO 8 — DATA WAREHOUSE: STAR Y SNOWFLAKE

Modelo estrella:

FACT_VENTAS:

* fecha_id.
* cliente_id.
* producto_id.
* tienda_id.
* cantidad.
* importe.

Dimensiones:

* DIM_FECHA.
* DIM_CLIENTE.
* DIM_PRODUCTO.
* DIM_TIENDA.

Modelo Snowflake:

Descomponer dimensiones en estructuras relacionadas, por ejemplo:

* PRODUCTO.
* SUBCATEGORIA.
* CATEGORIA.

Explicar:

* Grano.
* Hechos.
* Medidas.
* Dimensiones.
* Claves sustitutas.
* OLTP.
* OLAP.
* Redundancia controlada.
* Consultas analíticas.

Mostrar consultas equivalentes y relaciones requeridas.

No presentar el modelo dimensional como un diseño incorrecto por utilizar desnormalización.

CASO 9 — JSON RELATIONAL DUALITY

Reutilizar:

* CLIENTES.
* PEDIDOS.
* PRODUCTOS.
* DETALLE_PEDIDO.

Documento educativo:

{
“pedidoId”: 1001,
“cliente”: {
“id”: “C01”,
“nombre”: “Pedro”
},
“productos”: [
{
“id”: “P01”,
“nombre”: “Laptop”,
“cantidad”: 1
},
{
“id”: “P02”,
“nombre”: “Mouse”,
“cantidad”: 2
}
]
}

Mostrar:

* Tablas normalizadas.
* Relaciones.
* Construcción del documento.
* Lectura.
* Modificaciones permitidas.
* Propagación conceptual de cambios.
* Restricciones de actualización.

Verificar la sintaxis y las capacidades específicas de Oracle JSON Relational Duality.

No asumir que todos los atributos son actualizables.

No presentar una copia física redundante del documento como requisito de la dualidad.

A.7. Generador SQL

Generar ejemplos compatibles con Oracle Database:

* CREATE TABLE.
* PRIMARY KEY.
* FOREIGN KEY.
* UNIQUE.
* CHECK.
* NOT NULL.
* INSERT.
* UPDATE.
* DELETE.
* SELECT.
* JOIN.
* GROUP BY.

Permitir copiar y descargar scripts.

BLOQUE B — AI VECTOR SEARCH

Implementar:

B.1. Embeddings

* Dimensionalidad.
* Vectores sintéticos.
* Representación semántica.
* Distancia coseno.
* Distancia euclidiana.
* Producto interno.
* Top-K.

B.2. Vector Search

* Búsqueda exacta.
* Búsqueda aproximada.
* Filtros relacionales.
* Ranking.
* Recall educativo.
* Comparación de estrategias.

B.3. HNSW

* Capas.
* Nodos.
* Vecinos.
* Punto de entrada.
* Recorrido.
* Candidatos.
* Resultados.

B.4. IVF

* Centroides.
* Grupos.
* Particiones.
* Selección de candidatos.
* Búsqueda.
* Resultados.

Comparar búsqueda exacta, HNSW e IVF con datasets equivalentes.

Utilizar embeddings sintéticos claramente etiquetados.

No afirmar que los modelos reproducen exactamente los internals de Oracle.

BLOQUE C — GENERATIVE AI

C.1. RAG

Visualizar:

Documentos → Ingestión → Chunking → Embeddings → Vector Store → Consulta → Recuperación → Ranking → Contexto → Prompt → Respuesta simulada.

Incluir referencias a documentos sintéticos.

C.2. Hybrid Search

* Búsqueda textual.
* Búsqueda vectorial.
* Filtros.
* Ranking.
* Combinación de resultados.

C.3. Select AI

Lenguaje natural → Metadatos → Contexto → SQL generado de forma simulada → Validación → Resultado educativo.

Incluir ejemplos de generación correcta e incorrecta.

No ejecutar SQL ni utilizar LLM reales.

BLOQUE D — MACHINE LEARNING IN DATABASE

Implementar:

* Clasificación.
* Regresión.
* Clustering.
* Detección de anomalías.
* Preparación de datos.
* Entrenamiento.
* Validación.
* Inferencia.
* Métricas.

Casos prácticos:

1. Predicción de abandono de clientes.
2. Segmentación comercial.
3. Estimación de ventas.
4. Detección de transacciones anómalas.

Utilizar modelos deterministas y datasets pequeños.

Diferenciar los algoritmos educativos JavaScript de Oracle Machine Learning.

BLOQUE E — GRAPH, SPATIAL & JSON

E.1. Property Graph

* Vértices.
* Aristas.
* Propiedades.
* Direccionalidad.
* Recorridos.
* Caminos.
* Pattern Matching conceptual.

Casos de fraude, prevención de lavado de dinero, relaciones de clientes y recomendaciones.

E.2. Spatial

* Puntos.
* Líneas.
* Polígonos.
* Distancia.
* Proximidad.
* Intersección.
* Contención.
* Vecinos.
* Índices espaciales conceptuales.

Casos de logística, sucursales y cobertura geográfica.

Utilizar mapas y coordenadas sintéticas locales.

E.3. JSON Relational Duality

Ampliar el caso 9 de Normalization Visual Studio.

Mostrar relaciones normalizadas, proyección documental y modificaciones permitidas.

BLOQUE F — DATA INTEGRITY

F.1. Blockchain Tables

* Inserción.
* Encadenamiento de hashes.
* Validación.
* Detección de modificaciones.
* Retención conceptual.

Caso práctico de prevención de lavado de dinero.

F.2. Immutable Tables

* Protección frente a modificaciones.
* Restricciones de eliminación.
* Retención.
* Auditoría.

Comparar:

* Tablas convencionales.
* Immutable Tables.
* Blockchain Tables.

Verificar las restricciones específicas de la versión de Oracle documentada.

BLOQUE G — AGENTIC APPLICATIONS & MCP

G.1. Agentic Applications

Visualizar:

* Usuario.
* Objetivo.
* Agente.
* Planificación.
* Herramientas.
* Base de conocimiento.
* Vector Search.
* SQL.
* Validación.
* Respuesta.

Incluir errores, decisiones predefinidas, límites de autorización y aprobación humana.

G.2. MCP

Explicar:

* Host.
* Client.
* Server.
* Tools.
* Resources.
* Prompts.
* Solicitudes y respuestas.
* Autorización.

Crear un simulador local de mensajes.

No realizar conexiones MCP reales.

BLOQUE H — DATABASE EXPERT EDITION

H.1. Transactions & Concurrency

* ACID.
* COMMIT.
* ROLLBACK.
* SAVEPOINT.
* MVCC.
* Read Consistency.
* UNDO.
* Locks.
* Sesiones concurrentes.
* Deadlocks.
* Latches y Mutexes conceptuales.

H.2. REDO & Recovery

* REDO Log Buffer.
* Online REDO Logs.
* LGWR.
* DBWR.
* Checkpoints.
* UNDO.
* Instance Recovery.

Diferenciar COMMIT, persistencia de REDO y escritura de bloques modificados.

H.3. Partitioning

* Range.
* List.
* Hash.
* Composite.
* Partition Pruning.

Mostrar distribución de filas, predicados y particiones seleccionadas.

H.4. Materialized Views

* Materialización inicial.
* Complete Refresh.
* Fast Refresh.
* PCT.
* LPCT cuando esté respaldado por documentación oficial.
* Query Rewrite.
* Comparación con consultas directas.

Explicar requisitos y restricciones de refresco.

H.5. Data Guard

* Primary.
* Standby.
* REDO Transport.
* REDO Apply.
* Protection Modes.
* Switchover.
* Failover.
* RPO.
* RTO.

No garantizar pérdida cero para todos los modos.

H.6. GoldenGate

* Extract.
* Trail Files.
* Distribution.
* Replicat.
* Origen.
* Destino.
* Transacciones.
* Replicación.

Comparar objetivos y arquitectura con Data Guard.

H.7. Oracle RAC

* Múltiples instancias.
* Base de datos compartida.
* Interconnect.
* Cache Fusion.
* Global Cache Service.
* Global Enqueue Service.

H.8. Exadata

* Database Servers.
* Storage Servers.
* Smart Scan.
* Predicate Offload.
* Column Projection.
* Storage Indexes.
* Transferencia de resultados.

Comparar procesamiento convencional frente a procesamiento con offload conceptual.

No inventar porcentajes de rendimiento.

BLOQUE I — INTEGRACIÓN GLOBAL

I.1. Catálogo

Organizar las áreas:

* Data Modeling & Normalization.
* SQL Foundations.
* Advanced SQL.
* SQL Execution Engine.
* Storage & Memory.
* Indexes & Access Paths.
* Optimizer & Performance.
* Database Expert.
* AI Vector Search.
* Generative AI.
* Machine Learning.
* Graph & Spatial.
* Converged Database.
* Agentic Applications.

Preservar rutas y progreso existentes.

I.2. Learning Paths

Crear:

* Database Designer.
* SQL Developer.
* SQL Performance Expert.
* Oracle Database Architect.
* Oracle DBA.
* AI Database Developer.
* Data Scientist.
* Agentic AI Architect.

Mostrar nivel, objetivos, prerrequisitos y progreso.

Reutilizar capítulos existentes.

I.3. Experiencia educativa

Cada tema debe incluir:

* Qué es.
* Cómo funciona.
* Para qué sirve.
* Cuándo utilizarlo.
* Arquitectura.
* Ejemplos prácticos.
* SQL cuando corresponda.
* Limitaciones.
* Challenges.
* Referencias técnicas.

4. CONTRATO VISUAL PREMIUM

Reutilizar OraclePremiumGraphics.

Mantener o superar la calidad gráfica de Buffer Cache y Hash Join.

Incluir:

* Componentes tridimensionales.
* Materiales metálicos.
* Cristal.
* Conductos transparentes.
* Profundidad.
* Reflejos.
* Acoplamientos.
* Iluminación semántica.
* Identidad persistente de objetos.
* Composición específica por arquitectura.

Colores:

* Azul/cian: estructuras y conductos.
* Ámbar: datos en tránsito.
* Verde esmeralda: recepción, resultados y coincidencias.
* Coral: ausencia de coincidencias y advertencias.
* Gris metálico: estados inactivos.

No utilizar un diagrama genérico para todos los temas.

Utilizar recursos gráficos locales premium cuando sea necesario y las herramientas estén disponibles.

5. CONTRATO DINÁMICO

Preservar:

* Geometría compartida.
* getTotalLength().
* getPointAtLength().
* Identidad persistente.
* Progreso normalizado.
* Timeline.
* Play.
* Pause.
* Resume.
* Previous.
* Next.
* Reset.
* Velocidad.
* Selección directa.
* Inspector.
* Presentation Mode.
* Reduced motion.

Cada movimiento debe corresponder a un evento educativo.

Utilizar conductos cuando exista una transferencia.

En relaciones, grafos, dependencias y estructuras B-Tree utilizar conexiones acordes con su semántica.

No inventar movimientos decorativos que puedan interpretarse como operaciones reales.

6. REFERENCIAS TÉCNICAS

Verificar las funcionalidades específicas de Oracle contra documentación oficial aplicable.

Priorizar Oracle AI Database 26ai cuando corresponda.

Documentar:

* Versión.
* Requisitos.
* Restricciones.
* Diferencias por edición y servicio.
* SQL.
* Capacidades simuladas.
* Límites del modelo.

No inventar características ni disponibilidad comercial.

7. RENDIMIENTO Y CICLO DE VIDA

Preservar las correcciones S9-A01 y S9-A02.

Ninguna simulación debe continuar fuera de su contexto activo.

Mantener estado al navegar.

No reanudar automáticamente.

Evitar timers duplicados, callbacks obsoletos, reconstrucciones SVG innecesarias, escrituras DOM redundantes y acumulación de listeners.

Considerar las pausas de cadencia y el indicador de memoria alta documentados.

No reducir calidad gráfica para mejorar artificialmente el rendimiento.

8. VALIDACIÓN

Después de cada bloque:

* Ejecutar suites existentes.
* Agregar pruebas específicas.
* Verificar modelos educativos.
* Validar resultados.
* Verificar geometría.
* Verificar controles.
* Verificar identidad.
* Validar ciclo de vida.
* Revisar responsive.
* Revisar reduced motion.
* Corregir regresiones.

Al finalizar:

* Ejecutar todas las suites y CI.
* Validar todos los capítulos y rutas.
* Verificar Presentation Mode.
* Verificar Inspector.
* Validar Challenges.
* Probar temas claro y oscuro.
* Probar 375, 768 y 1440 px.
* Validar teclado.
* Validar Back/Forward.
* Validar visibilitychange.
* Verificar recursos.
* Revisar secretos.
* Ejecutar git diff –check.
* Medir rendimiento.
* Ejecutar regresiones de Sprint 9 y Master Release.

Documentar las verificaciones que no puedan realizarse.

9. DOCUMENTACIÓN Y CHECKPOINTS

Mantener actualizados:

* docs/EXPERT_RELEASE_SCOPE.md.
* docs/EXPERT_RELEASE_CHECKPOINT.md.
* ROADMAP.md.
* PROJECT_CONTEXT.md.
* SESSION_HANDOFF.md.
* README.md.
* docs/ARCHITECTURE.md.
* docs/PREMIUM_VISUAL_CONTRACT.md.

Crear documentación específica de modelos, referencias, inventario, pruebas y auditoría.

Después de cada bloque registrar:

* Funcionalidades completadas.
* Commit.
* Archivos.
* Pruebas.
* Limitaciones.
* Siguiente paso exacto.

Si una sesión alcanza sus límites, continuar desde el checkpoint en la siguiente sesión.

No volver a solicitar este alcance al usuario: debe estar disponible en el repositorio.

10. RESTRICCIONES

* Aplicación estática.
* GitHub Pages.
* HTML, CSS, JavaScript y SVG.
* Recursos locales.
* Sin backend.
* Sin conexiones reales a Oracle Database.
* Sin ejecución real de SQL.
* Sin llamadas a LLM.
* Sin MCP externo.
* Sin secretos.
* Sin servicios externos en runtime.
* Sin métricas inventadas.
* Sin regresiones.
* Sin modificaciones directas a main.

11. PUBLICACIÓN

Después de completar todos los bloques:

1. Ejecutar auditoría integral.
2. Resolver bloqueadores.
3. Publicar feature/oracle-ai-database-academy.
4. Crear un PR consolidado.
5. Ejecutar CI.
6. Confirmar ausencia de conflictos.
7. Presentar resultados y limitaciones.

No ejecutar merge sin aprobación final.

12. ENTREGABLE

Una única revisión consolidada que incluya:

* Bloques implementados.
* Capítulos y rutas.
* Laboratorios.
* Formas normales.
* Nueve casos prácticos.
* Normalization Visual Studio.
* SQL descargable.
* Learning Paths.
* Modelos educativos.
* Componentes gráficos.
* Pruebas.
* CI.
* Geometría.
* Auditoría visual.
* Rendimiento.
* Evidencias.
* Limitaciones.
* Estado Git.
* Pull Request.
* URL local.

Mantener capturas y MP4 fuera del repositorio.

Dejar la aplicación abierta, pausada y lista para Play a 1×.

INSTRUCCIÓN FINAL

Guardar inmediatamente esta especificación en docs/EXPERT_RELEASE_SCOPE.md.

Verificar que contiene íntegramente los bloques A–I, las nueve etapas/formas normales y los nueve casos prácticos.

Registrar su ubicación en AGENTS.md y SESSION_HANDOFF.md.

A continuación, continuar desde el commit 5cb8d05.

Implementar Normalization Visual Studio y después todos los bloques restantes.

No repetir los trabajos ya completados.

No solicitar aprobaciones intermedias.

Continuar ahora.