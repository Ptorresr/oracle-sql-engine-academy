# Sprint 9.4 — Cobertura real de Index & Table Access

Revisión del modelo local, 10 de diciembre de 2026. No se incorporó otro motor ni se fabricaron eventos.

| Caso solicitado | Evidencia existente | Tratamiento |
|---|---|---|
| B-Tree root/branch/leaf y claves | No hay nodos, aristas ni escenarios de navegación B-Tree en `content/` o `simulation/` | Brecha explícita. El componente gráfico reutilizable queda disponible, sin instanciar un árbol ficticio. |
| Index Unique / Range Scan | Solo `INDEX_LOOKUP` agregado de JOIN y alternativa `INDEX_LOOKUP_EDUCATIONAL` del Optimizer | Se visualiza el acceso lógico educativo; no se etiqueta como un scan físico ni se inventa recorrido de hojas. |
| Table Access by ROWID | El contrato no contiene referencias ROWID | Brecha; no se crean referencias ni transferencias. |
| Full Table Scan | Buffer Cache tiene lecturas de bloques declaradas; Optimizer tiene alternativa `FULL_SCAN_EDUCATIONAL` y `TABLE_ACCESS` lógico | Se conservan los bloques reales del escenario en Buffer y se mejora la muestra lógica en Optimizer; no se convierte el patrón declarado en una traza de Full Table Scan. |

El nuevo Optimizer Premium muestra tabla, alternativas de acceso/JOIN, filas declaradas y resultados sobre geometría compartida. Las dependencias de cálculo están diferenciadas del transporte de filas. Nested Loops conserva sus búsquedas agregadas. Buffer Cache conserva los accesos de bloques aprobados.

Para completar las animaciones físicas de 9.4 hace falta una historia educativa aceptada con datasets, nodos/puertos, claves, duplicados/NULL, referencias ROWID, eventos de navegación y resultados esperados. Esta entrega no altera la arquitectura acordada para suplir esa ausencia.
