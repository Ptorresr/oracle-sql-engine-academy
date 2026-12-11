# Sprint 9.2 — Propuesta de reutilización para JOIN

**Propuesta original. Actualización del 10 de diciembre de 2026:** Nested Loops autorizado e implementado en Sprint 9.2.1, pendiente de revisión visual; Hash Join y Sort Merge siguen sin migrar. Véase [la validación actual](SPRINT_9_2_1_VALIDATION.md). Prioridad: Nested Loops, Hash Join y Sort Merge Join. Adoptar el [contrato premium aprobado](PREMIUM_VISUAL_CONTRACT.md) sin reescribir motores ni crear otro timeline.

| Prioridad | Escena y reutilización | Rutas propuestas → eventos existentes |
|---|---|---|
| 1. Nested Loops | Dos fuentes premium, fila externa retenida, operador SQL y Results. Reutilizar materiales, fondo, iluminación y Data Row; mostrar procedencia del resultado. | `outer-to-loop` → `NESTED_OUTER_ROW`; `loop-to-inner-lookup` → `INDEX_LOOKUP`; `join-to-results` → `EMIT_ROW`. Consulta interna lógica; índice solo si lo declara el escenario. |
| 2. Hash Join | Fuentes Build/Probe, workarea con celdas/buckets derivados del estado y Results. Reutilizar Memory Module, conexiones y bifurcaciones verificadas. | `build-to-workarea` → `HASH_BUILD`; `probe-to-workarea` → `HASH_PROBE`; `hash-to-results` → `EMIT_ROW`. TEMP solo en Hash dedicado cuando emita `SPILL_TEMP`, nunca inferido en Comparison. |
| 3. Sort Merge Join | Dos entradas ordenadas, módulos Sort, carriles y operador Merge. Reutilizar paquetes, celdas, conectores y Results. | `left-to-sort` / `right-to-sort` → `SORT_INPUT`; `ordered-inputs-to-merge` → `MERGE_ADVANCE`; `merge-to-results` → `EMIT_ROW`. No inventar eventos por comparación ni por fila ordenada. |

Fuente principal: `simulation/join-comparison-engine.js`; Hash dedicado conserva `simulation/hash-join-engine.js`. Un adaptador de presentación resolverá eventos a rutas con ID, origen, destino, geometría, dirección y objeto `data-row`. Un evento con varias filas puede tener fases visuales dentro de su mismo progreso; no genera eventos educativos adicionales. Verificar el detalle disponible en cada snapshot antes de diseñar movimiento.

El conducto visible comparte su geometría exacta con paquetes y bifurcaciones. Rotular carriles como flujo lógico; animar bloques físicos solo ante eventos de I/O/caché validados. Conservar IDs de filas y pares de procedencia, multiplicidad y tratamiento de NULL del motor. No ilustrar coincidencias inexistentes.

Implementar un algoritmo a la vez. Aceptación: paridad de resultados/eventos, duplicados y NULL, cinco posiciones por ruta, recepción y procedencia, controles/velocidad, inspector, responsive, teclado, reduced motion y todas las suites. Parametrizar solo el layout necesario; conservar Buffer Cache como referencia. Los activos premium nuevos, si hacen falta, serán locales con procedencia y objetos interactivos SVG.
