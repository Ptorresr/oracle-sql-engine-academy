# Referencias técnicas — Master Release

Consultadas el 11-12-2026. Subconjuntos educativos de SQL Oracle documentado en 26; no ejecución de SQL, CBO ni tráfico real. Ejemplos originales sobre datasets sintéticos; no copiar bloques de documentación ni imágenes externas.

- [B-Tree y ROWID — Concepts](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/indexes-and-index-organized-tables.html): claves, hojas, NULL, referencias y clustering.
- [Access Paths — Tuning Guide](https://docs.oracle.com/en/database/oracle/oracle-database/26/tgsql/optimizer-access-paths.html): Unique, Range, Full, Fast Full, Skip y table access; sin inferir elección real del CBO.
- [Subqueries](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Using-Subqueries.html) y [scalar](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Scalar-Subquery-Expressions.html): dependencia lógica y cardinalidad escalar.
- [Comparison Conditions](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Comparison-Conditions.html): ANY/ALL, vacíos y UNKNOWN.
- [SELECT, WITH, SEARCH y CYCLE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html): anchor/recursive UNION ALL, alias y terminación de ciclos.
- [Query Transformations](https://docs.oracle.com/en/database/oracle/oracle-database/26/tgsql/query-transformations.html): equivalencias condicionadas, no garantía de transformación.
- [Analytic Functions](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Analytic-Functions.html), [NTILE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NTILE.html) y [LAST_VALUE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/LAST_VALUE.html): partición, empates, ROWS/RANGE y distribución de buckets.
- [Aggregates](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Aggregate-Functions.html): grupos, HAVING, DISTINCT, NULL y vacíos.
- [Parallel Execution](https://docs.oracle.com/en/database/oracle/oracle-database/26/vldbg/using-parallel.html) y [Process Architecture](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/process-architecture.html): coordinador, sets, queues y distribución.

Los modelos declaran explícitamente sus propias reglas de almacenamiento, FIFO, hash local, orden pedagógico y presupuesto de memoria. No son algoritmos privados de Oracle ni cifras de producción.
