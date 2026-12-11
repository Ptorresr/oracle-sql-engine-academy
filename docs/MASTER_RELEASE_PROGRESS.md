# Master Release — checkpoint operativo

Base `b4c0ce811c32673e84ad4137411a2aef303e6c34`, rama `feature/academy-master-release`. Solicitud aceptada: desarrollar íntegramente bloques A–H, sprints 10–16, secuencialmente, sin aprobaciones por módulo. Push/PR consolidados al completar; no merge sin aprobación final.

## Estado

- Foundation: integrada para los módulos habilitados. Metadatos de siete capítulos nuevos; semántica SQL compartida; eventos con snapshots; montaje perezoso sobre PremiumLabRuntime/ExecutionScene/PlaybackLifecycle existentes.
- A Index & Access: modelo e integración implementados (10 variantes / 3 datasets). 56/56 suites previas a la prueba de integración nueva; navegador: 785 posiciones nativas, error cero, Pause/Resume, Previous/Next/Reset/velocidad y responsive 375/768/1440 en temas claro/oscuro. Reduced motion y navegación rápida se repetirán globalmente.
- B Subqueries: 9 variantes / 108 combinaciones semánticas, tres datasets. 58/58 suites. Chrome: 1.355 posiciones (271 transferencias), error cero; Pause/Resume y pausa al navegar; 375/768/1440 en ambos temas sin overflow. Conjunto interno completo visible en Developer.
- C CTE/Transformations: ocho variantes implementadas; 59/59 suites. Equivalencia inline/materialized, semijoin y formas simples; recursión con profundidad/CYCLE. Chrome: 890 posiciones, error cero; Pause/Resume y navegación pausada; responsive/temas sin overflow.
- D Analytic/Frames: 11 funciones, ROWS/RANGE y límites implementados; 60/60 suites. 66 combinaciones función/dataset/frame + 32 límites; Chrome 1.210 posiciones/error cero; controles/lifecycle/responsive/temas correctos en alcance comprobado.
- E Aggregation: Hash/Sort, cinco agregados, DISTINCT/HAVING, grupos NULL y parciales TEMP explícitos. 61/61 suites; equivalencia entre presupuestos/algoritmos, DISTINCT global. Chrome: 940 posiciones con TEMP reverse/error cero; controles, navegación y responsive/temas correctos.
- F Parallel Execution: QC, dos sets DOP 2/4, TQ, HASH/BROADCAST/RANGE y comparación local explícita. 62/62 suites; equivalencia serial, multiplicidad y procedencia de copias. Chrome 815 posiciones/error cero (incluye cuatro flujos), controles/lifecycle y seis viewport/temas sin overflow.
- G Tuning/What-If/Challenges: once casos A/B, parser/analyzer, cuatro niveles de challenge y diagnósticos con procedencia. 63/63 suites; 33 pares caso/dataset. Chrome: 22 tracks y sus posiciones verificadas sin error; independencia de timeline/SVG, comparabilidad, Pause/Resume/Reset, navegación, parser seguro y responsive/temas.
- H integración/QA/publicación rama: pendiente.

## Decisiones vinculantes

22 capítulos al terminar; conservar los primeros 15 y todas las rutas S9. Nuevos modelos en simulation/, contenido en content/, proyección premium en renderer/ y adaptación UI en ui/. No alterar los motores S9. Una secuencia lógica por track; estado de recepción solo al llegar. Claves/ROWID del modelo no son direcciones Oracle reales; costes/tiempos reales no se calculan. Las funciones analíticas que no admiten ventana no mostrarán una cláusula frame SQL inválida. FFS sin orden garantizado; broadcast de entrada pequeña no multiplica por DOP los resultados del JOIN. Fuentes oficiales en docs/MASTER_RELEASE_SOURCES.md. No incorporar el tracker externo de la skill de productos: contradice el contrato local y no está autorizado.

## Evidencia y continuidad

Baseline SHA-256 S9: `/tmp/academy-master-release/sprint9-baseline.json`. QA multimedia y datos temporales fuera del repositorio. Actualizar este archivo y SESSION_HANDOFF al cerrar cada bloque; documentar únicamente validaciones ejecutadas. No reconstruir trabajo completado ni volver a pedir autorizaciones ya dadas.
