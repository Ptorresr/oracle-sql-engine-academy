# Expert Release — referencias verificadas

Registro incremental. Consulta inicial: 11-12-2026. Las referencias se usan para revisar afirmaciones y sintaxis; no son recursos runtime. Los módulos no conectan con Oracle ni ejecutan SQL.

## A — Diseño y normalización

| Referencia | Uso y límites |
| --- | --- |
| [Oracle AI Database 26ai — Constraints](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html) | PK, FK, UNIQUE, CHECK y NOT NULL. El diseñador distingue nulabilidad de FK y participación del padre; una FK no garantiza que cada padre tenga un hijo. |
| [26ai — Nulls](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html) | Separar semántica SQL con NULL del modelo relacional de conjuntos y valores completos. |
| [26ai — CREATE JSON RELATIONAL DUALITY VIEW](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/create-json-relational-duality-view.html) | Documento raíz con `_id`, tablas identificables, arrays por relaciones 1:N y documento ensamblado sobre tablas. |
| [26ai — Creating Duality Views](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/creating-duality-views.html) | Estructura limitada de SQL/JSON; relaciones entre subconsultas y claves. El ejemplo usa el mismo esquema comercial del caso1. |
| [26ai — Updating annotations](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/annotations-no-update-no-insert-no-delete-allow-disallow-updating-operations.html) | Solo lectura por defecto; anotación de columna puede sobrescribir la de tabla. Cantidad admite UPDATE en la vista del caso; el DML directo depende de privilegios y restricciones propios. |
| [26ai — Nesting / unnesting](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/duality-view-nesting-and-unnesting.html) | `UNNEST` incorpora nombre de producto en el objeto de la línea, conservando el mapeo relacional. |
| [RPI — Normalization](https://www.cs.rpi.edu/academics/courses/fall24/csci4380/fall2024/course_notes/normalization.html) | Contraste de cierre, claves, proyección, cobertura y chase FD. Implementación y datos propios. |
| [Fagin, 1981 — Domain-Key Normal Form](https://s3.us.cloud-object-storage.appdomain.cloud/res-files/500-tods81.pdf) | DKNF como consecuencia de dominios y claves; no equipararla automáticamente a usar PK y CHECK. |
| [Boston University — Normal Forms](https://www.cs.bu.edu/fac/gkollios/cs460f17/Slides/NF.pdf) | Contraste docente de MVD/JD y definiciones superiores. La academia no ofrece un verificador general de implicación MVD/JD, 6NF temporal o DKNF. |

Los scripts se revisaron estáticamente contra estas referencias. No se probaron en una instancia Oracle. No se afirma disponibilidad comercial universal por edición o servicio; el usuario debe comprobar soporte, privilegios y requisitos de su entorno 26ai. Los ejemplos solo son material de prácticas.
