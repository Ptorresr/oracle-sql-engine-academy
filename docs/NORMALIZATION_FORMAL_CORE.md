# Normalization Visual Studio — núcleo formal

Estado al 11-12-2026: núcleo ampliado e integrado en Normalization Visual Studio con los nueve casos aprobados; validación local, sin publicación de Expert Release todavía. API local en `simulation/relational-dependency-core.js`, pruebas en `tests/relational-dependency-core.test.js`.

## Qué demuestra

El modelo recibe un esquema y dependencias funcionales declaradas. Calcula el cierre de atributos y todas las claves candidatas mínimas. Comprueba preservación usando las dependencias proyectadas; el chase de igualdad decide si una descomposición es sin pérdida bajo esas dependencias. Una fila distinguida aporta el testigo positivo; un tableau saturado sin ella proporciona un contraejemplo que satisface las dependencias y produce una tupla espuria al reconstruir.

Estas propiedades y los algoritmos de cierre, proyección y chase se contrastaron con las [notas de normalización de CSCI 4380, Rensselaer Polytechnic Institute](https://www.cs.rpi.edu/academics/courses/fall24/csci4380/fall2024/course_notes/normalization.html), consultadas el 11-12-2026. El código y los datasets de prueba son propios; no se incorporan recursos ni dependencias de esa web.

## API y evidencia

Todas las operaciones aceptan un modelo devuelto por `OracleRelationalDependencyCore.createModel({attributes, dependencies})`. Cada dependencia tiene `{id?, left:[], right:[]}`. Los conjuntos de atributos se ordenan según el esquema; se admiten determinantes vacíos y dependencias triviales. Los resultados y el modelo son inmutables; los objetos del llamador conservan su propiedad y mutabilidad.

| Operación | Resultado y alcance |
| --- | --- |
| `closure(model, seed)` | Atributos deducidos y derivación por ID de dependencia. |
| `entails(model, left, right)` | Implicación formal respaldada por cierre. |
| `candidateKeys(model)` | Enumeración completa de claves mínimas dentro del límite declarado. |
| `dependencyPreservation(model, fragments)` | Comprobación formal de cada dependencia original bajo la unión de proyecciones; incluye derivación. |
| `losslessDecomposition(model, fragments)` | Chase determinista, tableaux inicial/final, unificaciones y testigo o contraejemplo. |
| `verifyInstance(model, rows)` | Comprueba las dependencias únicamente sobre las filas suministradas; incluye pares que las infringen. |
| `reconstructInstance(model, rows, fragments)` | Proyección y natural JOIN de conjuntos; identifica tuplas espurias/ausentes sobre esa muestra. |

Las pruebas incluyen 960 contrastes del chase contra el criterio formal binario y verifican 430 contraejemplos. También distinguen descomposiciones sin pérdida que pierden dependencias, implicaciones proyectadas transitivas, un caso multi-fragmento, claves vacías, ciclos y muestras que casualmente reconstruyen bien aunque el diseño sea formalmente con pérdida.

## Límites explícitos

- Semántica relacional de conjuntos, valores escalares completos y comparación tipada por igualdad. Las filas duplicadas se colapsan en la reconstrucción y se informa cuántas. No modela bolsas SQL, intercalaciones, conversiones implícitas, `NULL` ni cadenas vacías de Oracle; se rechazan estos dos últimos valores.
- Referencia de versión: [Oracle AI Database 26ai, SQL Language Reference — Nulls](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html), consultada el 11-12-2026. Documenta el tratamiento actual de cadenas de longitud cero como null y advierte que puede cambiar. El núcleo formal mantiene ese dominio fuera de sus demostraciones.
- La garantía formal se refiere a las dependencias funcionales declaradas. No deduce reglas empresariales de una muestra ni comprueba dependencias multivaluadas, dependencias de reunión u otras restricciones no declaradas.
- Una muestra que satisface una dependencia o reconstruye bien tiene alcance `provided-instance-only`. Las pruebas formales se etiquetan `all-relations-under-declared-fds`. La UI deberá conservar esta distinción.
- Límites actuales: 12 atributos, 64 dependencias, 12 fragmentos, 200 filas de entrada y 10.000 filas por etapa de reconstrucción. Al superar el límite de JOIN, devuelve `limit-exceeded` y `equal:null`, sin certificar un resultado parcial. Las infracciones se cuentan completas; se conservan hasta 200 pares testigo para acotar memoria. Los límites se revisarán frente a los esquemas de los nueve casos aprobados.
- `normalForms` comprueba 2NF/3NF/BCNF sobre F+ dentro del límite de atributos, condicionadas a atomicidad declarada. `minimalCover`, `synthesize3NF` y `decomposeBCNF` aportan derivaciones y verificaciones. `verifyMultivaluedDependency` comprueba MVDs sobre una instancia. No implementa implicación mixta FD/MVD ni una decisión general de 5NF, 6NF o DKNF. No se ha ejecutado SQL contra Oracle Database.

## Integración posterior

El cargador Expert lo incorpora de forma diferida al abrir el capítulo 23. `normalization-engine.js` convierte las operaciones soportadas en un único timeline. `ATTRIBUTE_PROJECTED` transporta referencias de atributos mediante rutas compartidas; no representa I/O físico. La interfaz usa PremiumLabRuntime, Presentation e Inspector existentes. Se preservan motores y recursos publicados.
