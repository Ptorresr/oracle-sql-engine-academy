# Master Release — auditoría de publicación

**Estado: PUBLICADO. Clasificación: READY WITH CONDITIONS, sin bloqueantes abiertos.** PR #14 MERGED por squash `652b36f178e24680c6b57ee4120d2f60847f9203`. Pages del squash built/success y validación directa en Chrome completadas el 11-12-2026 (America/Mexico_City). Las condiciones de rendimiento y cobertura de QA se conservan; las evidencias previas siguen identificadas por su corte.

## Alcance y base

A–H implementados incrementalmente en `feature/academy-master-release`. Base `b4c0ce811c32673e84ad4137411a2aef303e6c34` (S9 + PR #13 documental). `git fetch origin` confirmó la misma base antes del cierre; no hay cambios remotos que reconciliar. Solo siete commits funcionales A–G esperados preceden al cierre H. La integración autorizada se realizó por squash del PR #14; no hubo commits directos a main ni force push.

22 capítulos, primeros15 preservados, 62 variantes nuevas/69 rutas nuevas, 19 fuentes Presentation y 21 contextos. No confundir los22 destinos del tour (incluye actividades AI) con los22 capítulos del RunBook. Los módulos se limitan a los modelos descritos en [MASTER_RELEASE_MODELS.md](MASTER_RELEASE_MODELS.md).

## Verificaciones

| Área | Resultado y alcance |
| --- | --- |
| Node | 65/65 archivos de suite, cero fallos; 54 originales preservados +11 nuevos |
| Sintaxis |192 JS y2 scripts inline correctos |
| Geometría |8.118 posiciones Master +1.046 regresión S9 +20 Presentation S9, error máximo0; histórico1.434 conservado por separado |
| Modelos/rutas |153 timelines/4.019 movimientos/4.851 segmentos en Node; 18.954 muestras nativas de obstáculos frontales |
| UI |22 capítulos,69 rutas nuevas, seis JOIN,19 fuentes Presentation, Inspector/challenges/controles/lifecycle verificados |
| Responsive/temas |42 combinaciones nuevas a 375/768/1440; 192 muestras de seguimiento visibles; sin overflow de documento |
| Reduced/teclado |Emulación nativa reduce; 7 nuevos +12 S9 manuales; Tab/Enter/Shift+Tab/Escape con retorno de foco |
| Recursos |148 referencias locales estáticas resueltas; 146 HEAD200 en recorrido browser, incluyendo helpers; sin faltantes |
| Regresión protegida |Baseline240 hashes; 31 motores S9/PNG protegidos sin cambios |
| Dependencias |Sin paquete, librería, backend o servicio externo nuevo; CI existente cubre tests/*.test.js |
| Seguridad |Cero indicadores añadidos de claves privadas/tokens GitHub/AWS/API; sin llamadas runtime HTTP externas literales; texto de planes escapado/local |
| Higiene |Entrada no vacía, marcadores de merge ausentes, git diff --check correcto; sin capturas/MP4/tmp de QA versionados |

El escaneo de indicadores no garantiza matemáticamente ausencia de todo secreto posible. Se revisaron los archivos añadidos y el diff; no incluyen datos privados ni credenciales. La app conserva únicamente datasets sintéticos y progreso local. Fuentes Oracle en documentación son enlaces, no recursos remotos runtime.

## Hallazgos y condiciones

| ID | Severidad | Estado / resolución |
| --- | --- | --- |
| MR-H01 | Media | Letterboxing y legibilidad nuevos corregidos: tamaño natural, seguimiento con bounds y vista completa; 42 pruebas responsive repetidas |
| MR-H02 | Media | CTE antes/después reforzadas con evaluadores independientes y fases seleccionables; 1.280 posiciones revalidadas |
| MR-H03 | Media | Tuning conservaba selector genérico data-phase que podía vaciar el SVG nativo: aislado como data-track-phase; 22tracks/1.733 posiciones correctas |
| MR-H04 | Media | Confusores default Access/Challenges corregidos (misma caché/layout); Cache usa misma clave cold/warm; pruebas de comparabilidad correctas |
| MR-H05 | Media, condición conocida | Pausas ocasionales: PX2 intervalos>50 ms, Tuning2 y1longtask53 ms, Comparison2/máximo110,9 ms en muestras locales de2s. No impide estudiar el timeline; requiere perfil prolongado antes de afirmar fluidez universal |
| MR-H06 | Media, condición conocida | Chrome señaló memoria alta hasta1,1 GB tras QA artificial completo. Sin perfil GC/larga duración; no atribuir fuga ni ausencia de fuga. Mantener seguimiento |
| MR-H07 | Baja, pendiente futura | Validación móvil física, lector de pantalla/WCAG exhaustivo y arranque frío offline no completados; no se anuncian garantías |
| MR-H08 | Baja | Referencias a pendientes de S9 actualizadas como historia; modelos nuevos documentados como subconjuntos, no implementación física de Oracle |

Las condiciones de rendimiento/accesibilidad heredadas y observadas se publican expresamente; no se ocultan mediante simplificación gráfica ni cifras de mejora no medidas. No se requiere una refactorización amplia como condición de este PR educativo. Nuevas capacidades fuera de los subconjuntos (SQL arbitrario, frames de fechas, internals físicos, CBO real) son trabajo futuro, no funcionalidades implementadas.

## Recursos gráficos

12 archivos gráficos locales, **10.726.392 bytes (10,23MiB)**:7 PNG (10.711.971 bytes) y5 SVG (14.421 bytes). No se añadieron imágenes binarias: se reutilizan materiales/PNG premium aprobados y se amplían componentes SVG funcionales. Todas las imágenes tienen referencias; no hay duplicados por SHA-256. Recursos legacy siguen referenciados por fallback/Presentation y se conservan para evitar regresión. Detalle por archivo en [inventario](MASTER_RELEASE_INVENTORY.md).

QA multimedia solo en `/tmp/academy-master-release/` y descargas locales del navegador, nunca en Git. No se suben a servicios externos. Capturas reales revisadas; algunos recortes de nodo se identifican como detalles. Sin MP4 nuevo por falta de herramienta de grabación válida disponible.

## Rendimiento y límites de publicación

Resultados medidos y método en [validación](MASTER_RELEASE_VALIDATION.md). Resource Timing14 entradas locales3,5–1.808 ms, sin carga fría controlada. No hay benchmark Oracle ni móvil físico. Las optimizaciones son acotadas: geometría por timeline, escenas retenidas y paneles actualizados al cambiar estado; no se declara speedup.

Master está publicado en [GitHub Pages](https://ptorresr.github.io/oracle-sql-engine-academy/), con commit funcional `652b36f178e24680c6b57ee4120d2f60847f9203`. La verificación pública incluyó recursos, interacción y navegación; no se infiere solo del workflow. No se inician nuevos módulos.

## Git y CI

[PR #14](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/14) MERGED hacia main desde feature/academy-master-release, sin conflictos. Commit funcional H: `b6729bb8dce5ce5820e2816f2080e9776b053344`. Push completado sin force push. Inventario final: 52 archivos (35 nuevos,17 modificados); árbol limpio después de cada commit.

CI real del commit funcional: **4/4 checks SUCCESS** (estático + Node en push y pull_request), incluidas **64/64 suites**. Ejecuciones [push 48871849575](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/48871849575) y [PR 48872043313](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/48872043313), ambas success. El cierre documental posterior se valida de nuevo automáticamente; el [estado del PR](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/14/checks) muestra los checks del último head.

Aviso heredado no bloqueante de Actions: checkout@v4 declara Node20 y el runner fuerza Node24. Se ejecutaron sintaxis y pruebas correctamente. Actualizar esa acción queda como mantenimiento futuro revisado; no se añadió una dependencia ni se cambió el workflow para ocultar el aviso.

Revisión final delegada completada, integración autorizada realizada y despliegue verificado. Mantener las condiciones documentadas y no iniciar contenido nuevo.


## Revisión final autorizada antes de publicación

MR-V01 (media, corregido): los interiores de Subqueries/CTE/Window/Aggregation eran demasiado uniformes. Se conservan geometrías, materiales y motores. Ahora los nodos muestran exclusivamente información de snapshots: tres indicadores TRUE/FALSE/UNKNOWN, frontera recursiva con profundidad/CYCLE, filas ACTUAL/IN/PEER con bracket de frame y acumuladores de grupo con presupuesto/contadores TEMP. Root/Branch añaden límites de clave derivados del árbol. Subtítulos breves evitan recortar la explicación larga, que permanece en el texto y nombre accesible. Tuning hereda estas composiciones al delegar sus modelos; los diseños S9 mantienen su contenido por defecto. `master-visual-roles.test.js` verifica identidad, recepción, valores del modelo, escaping y aislamiento legacy.65/65 suites.

Retención local: cuatro recorridos por los siete módulos con Play/Pause/pasos/Reset y abrir/cerrar Presentation, tras calentamiento. En cada punto final:35.259 nodos,66 SVG, mismos listeners observados en window/document/roots/stages y todas las fuentes detenidas. Heap JS sin forzar GC:22.731.575 /24.410.031 /28.923.949 /27.371.299 bytes. No se reprodujo crecimiento de DOM/listeners ni reproducción huérfana; no es prueba exhaustiva de ausencia de fuga. Maps de escenas/variantes son acotados; geometría usa WeakMap. Código y suites de control confirman cancelación/token de generación y un único rAF pendiente por controlador. No se añaden timers o listeners gráficos.

Resume PX: una aserción manual fija a160 ms no observó dos callbacks. Medición real a1× durante1,5s:42 callbacks, separación máxima80 ms, progreso0,2→0,5983 y pestaña visible. Se conserva la condición de cadencia; el helper ahora espera hasta3s por avance real en lugar de suponer dos frames en160 ms. No se cambió duración ni controlador para hacer pasar la prueba.

Revisión educativa: los modelos y SQL conservan NULL/3VL, escalar/vacíos, recursión, ROWS/RANGE/peers, DISTINCT/HAVING, parciales TEMP, distribución y comparabilidad. Reconsultados [Access Paths](https://docs.oracle.com/en/database/oracle/oracle-database/26/tgsql/optimizer-access-paths.html),[Analytic Functions](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Analytic-Functions.html) e [IN Condition](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/IN-Condition.html). No se modifica ningún motor educativo ni se amplía el subconjunto.


Revalidación final local tras MR-V01:65/65 suites,192 JS+2 inline,148 referencias locales, sin faltantes/indicadores de secretos/marcadores/diff whitespace. Los31motores S9/PNG protegidos conservan hash. Browser:7 lifecycle Master,12 S9,7 Presentation Master,28 challenges, seisJOIN y Comparison/What-If A/B correctos,0errores de aplicación. Reduced motion nativo7+12,42combinaciones responsive/tema sin overflow. Las esperas del helper para Back/Forward ahora comprueban ruta+owner hasta3s; el destino real correcto se observó tras agotar la antigua espera fija180 ms. Revisión visual directa de siete módulos y comparación con Buffer/Hash aprobados completada; sin nueva transformación general.


## Verificación pública posterior al squash

- **PR #14 MERGED**,52 archivos integrados y rama feature conservada. Main local se actualizó por fast-forward; árbol limpio tras el merge.
- **65/65 suites Node postmerge**,192 JS+2 inline correctos, recursos locales, secretos, marcadores y git diff --check correctos. CI de main [48893402768](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/48893402768) SUCCESS.
- **Pages built/success para652b36f**,[despliegue48893362127](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/48893362127). Los150 archivos runtime públicos (11.883.190 bytes) respondieron HTTP200 y coinciden por SHA-256 con el squash. Cero faltantes o diferencias; los12 gráficos premium cargan.
- Chrome público:22 capítulos, catálogo,69 rutas nuevas,62 variantes y 19 fuentes Presentation comprobadas mediante7+12 aperturas/controles reales. Master7 lifecycle,12 S9, seisJOIN, Comparison/What-If A/B,28 challenges, Inspector y cancelación por navegación correctos. Play/Pause/Resume/Previous/Next/Reset/velocidad/selección/Back/Forward preservados.
- **610 posiciones nativas públicas/error0**, muestra de las primeras variantes A–F, además de las pruebas locales y evidencia histórica preservada. No sustituir los8.118 originales por esta muestra distinta.
- **42 viewport-temas públicos** a 375/768/1440; sin overflow. Reduced motion nativo7nuevos+12 S9, controles manuales y legacy correctos.0errores de aplicación registrados y 0 recursos con estado >=400 en ResourceTiming del recorrido. No es auditoría exhaustiva de consola/extensiones ni móvil físico.
- Capturas reales de siete módulos y catálogo en `/tmp/academy-master-publication/`:index.png, subqueries.png, cte.png, window-range.png, aggregate-temp.png, px-dop4.png, tuning.png, catalog.png. Inspeccionadas, fuera de Git, sin transmisión externa. Se observan UNKNOWN, frontera CTE, peers de RANGE, parcial TEMP, cuatro productores PX y clave B-Tree dentro del tubo.
- Aplicación pública abierta en #dashboard, con preferencias/progreso originales restaurados, fuentes reiniciadas/pausadas1× y sin DevTools/helpers. No nuevos módulos.

El cierre documental usa una rama/PR independiente y no cambia runtime. El despliegue de ese cierre conserva los mismos150 archivos funcionales; su comprobación final se presenta en la entrega. Permanecen pausas de cadencia, indicador Chrome de memoria alta, medición local/no móvil físico, WCAG exhaustiva y arranque frío offline pendientes. No se detectó acumulación reproducible de DOM/listeners en la muestra; no se afirma ausencia universal de fuga.
