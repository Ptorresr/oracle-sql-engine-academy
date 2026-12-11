# Master Release — auditoría de publicación

**Resultado: READY WITH CONDITIONS para publicar la rama y abrir el PR de revisión.** No hay defectos bloqueantes abiertos en el alcance comprobado. No equivale a aprobación visual final, merge ni despliegue del Master. Fecha: 11-12-2026, America/Mexico_City.

## Alcance y base

A–H implementados incrementalmente en `feature/academy-master-release`. Base `b4c0ce811c32673e84ad4137411a2aef303e6c34` (S9 + PR #13 documental). `git fetch origin` confirmó la misma base antes del cierre; no hay cambios remotos que reconciliar. Solo siete commits funcionales A–G esperados preceden al cierre H. No se modifica main ni se realiza merge/force push.

22 capítulos, primeros15 preservados, 62 variantes nuevas/69 rutas nuevas, 19 fuentes Presentation y 21 contextos. No confundir los22 destinos del tour (incluye actividades AI) con los22 capítulos del RunBook. Los módulos se limitan a los modelos descritos en [MASTER_RELEASE_MODELS.md](MASTER_RELEASE_MODELS.md).

## Verificaciones

| Área | Resultado y alcance |
| --- | --- |
| Node | 64/64 archivos de suite, cero fallos; 54 originales preservados +10 nuevos |
| Sintaxis |191 JS y2 scripts inline correctos |
| Geometría |8.118 posiciones Master +1.046 regresión S9 +20 Presentation S9, error máximo0; histórico1.434 conservado por separado |
| Modelos/rutas |153 timelines/4.019 movimientos/4.851 segmentos en Node; 18.954 muestras nativas de obstáculos frontales |
| UI |22 capítulos,69 rutas nuevas, seis JOIN,19 fuentes Presentation, Inspector/challenges/controles/lifecycle verificados |
| Responsive/temas |42 combinaciones nuevas a375/768/1440; 192 muestras de seguimiento visibles; sin overflow de documento |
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

El Master no está publicado en Pages: requiere revisión/merge autorizado y despliegue verificado después. S9 sigue en la URL pública. Recomendación: publicar este PR, revisar visualmente los siete capítulos y las condiciones, y decidir merge en un paso posterior.

## Git y CI

[PR #14](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/14) abierto hacia main desde feature/academy-master-release, sin conflictos. Commit funcional H: `b6729bb8dce5ce5820e2816f2080e9776b053344`. Push completado sin force push. Inventario final: 51 archivos (34 nuevos,17 modificados); árbol limpio después de cada commit.

CI real del commit funcional: **4/4 checks SUCCESS** (estático + Node en push y pull_request), incluidas **64/64 suites**. Ejecuciones [push 48871849575](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/48871849575) y [PR 48872043313](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/48872043313), ambas success. El cierre documental posterior se valida de nuevo automáticamente; el [estado del PR](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/14/checks) muestra los checks del último head.

Aviso heredado no bloqueante de Actions: checkout@v4 declara Node20 y el runner fuerza Node24. Se ejecutaron sintaxis y pruebas correctamente. Actualizar esa acción queda como mantenimiento futuro revisado; no se añadió una dependencia ni se cambió el workflow para ocultar el aviso.

Recomendación: revisión visual integral del PR con las condiciones documentadas; técnicamente preparado para considerar integración después de la aprobación del usuario. No merge ni despliegue del Master realizados.
