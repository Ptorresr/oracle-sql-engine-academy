# Master Release — modelos educativos A–G

Implementación determinista de subconjuntos explícitos, no ejecución de SQL ni réplica de los algoritmos privados de Oracle. Fuentes verificadas y relación con Oracle en [MASTER_RELEASE_SOURCES.md](MASTER_RELEASE_SOURCES.md). Cada capítulo integra definición, mecanismo, propósito/cuándo, límites, SQL copiable, entradas completas, resultado esperado, Developer/Plan conceptual/Internals sincronizados, Inspector y cuatro niveles de challenge.

## Datos y contrato común

`content/master-release-data.js` declara tres dominios sintéticos: Retail (equipos/ventas), Finanzas (importes desconocidos y empates) y Warehouse (lotes, duplicados y jerarquía). Cada dominio incluye ocho filas staff y un conjunto rules; hay `NULL`, salarios repetidos, departamentos repetidos y referencias duplicadas en Warehouse. Las tablas de la interfaz muestran valores e identidades, no solo una imagen. Los botones de los tres casos aplican el dataset al modelo y actualizan SQL, parámetros, resultado esperado y explicación.

`simulation/sql-semantic-core.js` normaliza NULL/undefined/cadena vacía, igualdad y comparaciones ternarias, ANY/ALL y agregados. WHERE conserva únicamente TRUE. Los eventos mantienen `{step, type, source, target, rowIds, blockIds, label, illustrativeMetrics}` y añaden movimientos declarados y snapshots congelados. Resultados, métricas y eventos se construyen sin temporizadores; repetir parámetros reproduce el mismo timeline. rAF solo presenta progreso. No hay intérprete SQL arbitrario ni precisión decimal de Oracle NUMBER: las cantidades pequeñas usan Number de JavaScript.

## A — Index & Access Path Internals

Diez variantes: B-Tree, Unique, Range, Full, Fast Full, Skip, ROWID, Table Full, Optimization y Comparison. Parámetros: columnas/orden, clave/rango, departamento, niveles 2/3, distribución clustered/scattered, cobertura, caché y capacidad.

Árbol pequeño de entradas ordenadas: dos entradas por hoja y dos hojas por branch. Root/Branch/Leaf permanecen en su posición; viaja la clave lógica de búsqueda con identidad estable. Unique requiere unicidad; Range/Full recorren hojas; Skip realiza búsquedas por cada prefijo inicial e intercala sus entradas. El índice compuesto omite entradas donde todas las columnas indexadas son NULL. Full y Fast Full incorporan un predicado de no nulidad que evita afirmar equivalencia sobre filas omitidas. Fast Full modela lectura sin orden de hojas garantizado y proyección cubierta; no es Full Scan ordenado.

ROWID es una dirección sintética fichero/bloque/slot, no un ROWID codificado de Oracle. La colocación de filas determina bloques solicitados y un contador educativo de transiciones, no el clustering factor real. Los accesos a bloques se entregan al motor Buffer Cache FIFO S9; solo sus CACHE_MISS producen el movimiento físico conceptual Datafile→Cache. La caché caliente puede sufrir reemplazo; no se garantiza hit universal. Una fila con todas las claves NULL sigue accesible por ROWID/tabla. ORDER BY se aplica explícitamente al resultado, sin atribuir orden físico a FTS/FFS.

Comparison enumera alternativas compatibles sobre la misma pregunta; Tuning ofrece A/B funcional con controles independientes. Casos: buscar una venta por clave única; leer un rango y distinguir acceso cubierto; contrastar distribución dispersa y solicitudes de bloque con el mismo resultado. Las pruebas comprueban identidades/valores contra filtrado directo y casos sin coincidencia.

## B — Subqueries & Three-Valued Logic

Nueve variantes: no correlacionada, correlacionada, escalar, EXISTS, NOT EXISTS, IN, NOT IN, ANY y ALL. Conjuntos internos declarado, una fila, vacío o con NULL. Se muestran entradas internas y externas, dependencias lógicas y TRUE/FALSE/UNKNOWN.

La escalar devuelve NULL con cero filas, un valor con una y un estado de error de cardinalidad con más de una; no entrega resultados parciales como si el SQL hubiese terminado. ANY vacío es FALSE; ALL vacío es TRUE, incluso cuando el valor externo es NULL. NOT IN con NULL se diferencia de NOT EXISTS; duplicados no se convierten en resultados adicionales de una prueba de existencia. Las comparaciones numéricas de ANY/ALL son configurables. La correlacionada usa una entrada interna identificada; su recorrido representa dependencia semántica, no una promesa de ejecución física por fila.

Casos: pertenencia a equipos Retail; conciliación financiera con valores desconocidos; comprobar ausencia en un catálogo Warehouse con duplicados. La UI cambia SQL y esperado junto al conjunto; los tests cubren 108 combinaciones semánticas y vacíos/cardinalidad/NULL.

## C — CTEs & Query Transformations

Ocho variantes: WITH, múltiples, inline, materialized, recursive, pushdown, unnesting y merging. Umbral, profundidad y jerarquía cíclica/aciclica configurables. Las expresiones reutilizadas tienen dos consumidores identificados A/B; inline evalúa dos veces y materialización una, conservando resultados equivalentes. Es una estrategia pedagógica elegida, no una garantía del CBO sobre WITH.

Recursión: anchor y UNION ALL, búsqueda por niveles, columna SEARCH, marca CYCLE y límite declarado. La fila que cierra un ciclo se muestra marcada y no vuelve a expandirse; alcanzar el límite se explica. Los escenarios no son un motor general de grafos SQL.

Transformaciones muestran dos formas conceptuales seleccionables y fases ANTES/DESPUÉS en el mismo timeline. Se evalúan independientemente proyección→filtro y filtro→proyección; EXISTS por pares frente a semijoin de claves no NULL deduplicadas. Se compara identidad y valores. Los intermedios ANTES se conservan como evidencia; solo DESPUÉS se entrega a Results. Las equivalencias se limitan al subconjunto de predicados/proyecciones puros mostrado; no se extrapolan a funciones con efectos, agregados o SQL arbitrario.

Casos: reutilizar un conjunto elegible Retail; obtener totales por dependencia financiera; recorrer la jerarquía Warehouse con terminación/ciclos. No se asegura materialización, unnesting, pushdown ni view merging real de una versión de Oracle.

## D — Analytic Functions & Window Frames

Once funciones: ROW_NUMBER, RANK, DENSE_RANK, NTILE, LAG, LEAD, FIRST_VALUE, LAST_VALUE, SUM, AVG y COUNT OVER. Se conserva cada fila, su partición, posición, peers, frame y valor analítico. La función no colapsa filas como GROUP BY.

El SQL filtra `salary IS NOT NULL` antes de OVER para delimitar el modelo de RANGE numérico. ROWS usa salario + staff_id como orden total; RANGE usa salario e incluye peers empatados. RANK/DENSE_RANK comparan salario; ROW_NUMBER/NTILE/LAG/LEAD usan orden total declarado. NTILE distribuye cociente y resto sin saltos y no crea grupos vacíos cuando buckets>N.

Frames: inicio unbounded/2 preceding/1 preceding/current y fin current/1 following/2 following/unbounded. No se admite todo el espacio de sintaxis de ventanas Oracle ni RANGE de fechas/intervalos. Funciones que no admiten frame no muestran una cláusula inválida. FIRST/LAST respetan el frame seleccionado; LAG/LEAD devuelven NULL en los extremos.

Casos: ranking de vendedores con empates; promedio móvil financiero; acumulados por departamento Warehouse. Tests: 66 combinaciones función/dataset/frame y 32 límites, preservación de identidad, partición y diferencia ROWS/RANGE.

## E — Aggregation Internals

Nueve variantes: Hash/Sort, COUNT/SUM/AVG/MIN/MAX, DISTINCT y HAVING. Se agrupa por departamento (NULL es un grupo), se muestran acumuladores y se aplica HAVING después de agrupar. COUNT(*) y COUNT(salary) se distinguen; los demás agregados ignoran NULL y SUM de solo NULL conserva NULL. DISTINCT se aplica a los valores del grupo completo.

Modelo de memoria explícito `bounded-aggregate-partials-v1`: capacidad en número de grupos, no bytes PGA. Hash expulsa el grupo FIFO como parcial identificado; una segunda fase lee parciales TEMP y los combina por clave. Se preserva el ID del parcial al escribir/leer y DISTINCT se reconcilia globalmente. El tubo al Datafile TEMP usa el mismo path en reversa. No se toma prestada una fórmula de HASH JOIN para justificar este I/O.

Sort recibe el orden ya calculado y finaliza grupos contiguos; su presupuesto excluye la memoria del SORT previo. No predice clasificación Optimal/One-Pass/Multi-Pass de Oracle. Capacidad 16 sin TEMP y capacidad 1 con expulsiones reales del modelo producen resultados equivalentes. Casos: totales Retail; grupos financieros con valores desconocidos; consolidación Warehouse con duplicados y presupuesto limitado.

## F — Parallel Execution

QC, dos sets de productores/consumidores, TQ y DOP 2/4. HASH, BROADCAST y RANGE tienen filas, rutas y copias identificables. Round-robin asigna entradas a productores; el hash educativo es `abs(trunc(dept/10)) mod DOP`, RANGE deriva cortes del rango numérico y NULL se dirige al worker 0 sin hacer verdadera una igualdad NULL.

BROADCAST copia solo la entrada rules a cada consumidor; cada copia mantiene origen e ID `copy:origen@worker`. Staff se distribuye una sola vez. Comparaciones locales y resultados canónicos se contrastan con el JOIN serial; Warehouse conserva diez pares, sin multiplicarlos indebidamente por DOP. Distribución HASH no significa que se modele un HASH JOIN dentro de cada worker. Enlaces QC de control no simulan transferencia de datos.

Casos: repartir pedidos Retail; distribuir reglas de conciliación financieras; estudiar sesgo/multiplicidad Warehouse. Varios movimientos son simultáneos dentro del evento de una única secuencia lógica. No son procesos físicos, granules, hash privado, orden real, costes ni speedup de Oracle.

## G — Performance Tuning Masterclass

Once casos A/B: acceso, cardinalidad/estadísticas, JOIN, caché, PGA/TEMP, subconsulta, agregación, ventana, PX, What-If y challenges. Los casos nativos reutilizan los motores S9 y el mismo array de eventos. Otros componen A–F. Cada track conserva configuración, timeline, escenario, posición y velocidad. Cambiar A conserva B; sincronización coordina eventos, no tiempos Oracle.

La comparación exige misma población, pregunta e identidades/valores. Solo calcula deltas de unidades compatibles; otros contadores quedan separados por método. No se usa igualdad de cardinalidad como prueba de equivalencia. Los defaults de Access/Challenges fijan layout/caché iguales; Cache usa la misma clave/bloque cold vs warm. What-If declara el layout distinto.

Parser/analyzer existentes aceptan texto local escapado y limitado. El fixture por defecto contiene topología y carece de métricas observadas. Texto pegado se rotula como origen no verificado; no cambia resultados A/B, no se ejecuta ni transmite. Evidencia, hipótesis y comprobaciones se muestran separadas. En PGA/TEMP nativo, SQL del negocio es referencia; el SORT de la muestra no se presenta como plan derivado de ese SQL ni como resultado SQL completo.

Los cuatro niveles practican cardinalidad derivada, procedencia, comparabilidad y evidencia antes de recomendar. Los tres casos de negocio aplican ambos tracks. No hay recomendaciones automáticas para producción ni benchmark entre modelos.
