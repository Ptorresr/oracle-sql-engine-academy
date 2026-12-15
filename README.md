# Oracle AI Database Academy

From Data Modeling to Intelligent Applications.

**Edición multilingüe en desarrollo:** `feature/multilingual-academy` incorpora un selector local ES/EN/PT-BR y el núcleo i18n. El contenido de los 39 capítulos y laboratorios aún no está traducido por completo; esta rama no es una publicación. [Alcance](docs/MULTILINGUAL_EDITION_SCOPE.md) · [implementación y cobertura](docs/MULTILINGUAL_EDITION_IMPLEMENTATION.md). La versión pública Expert A–I sigue en `main` (`e9cc94be8900b2e96640dbd1a479a0699cbb5523`).

Academia estática de SQL, modelado, optimización, componentes internos e inteligencia aplicada. HTML, CSS, JavaScript y SVG locales; sin dependencias runtime externas, backend, conexión Oracle, ejecución SQL o inferencia LLM. Las experiencias AI/MCP se identifican como modelos locales.

**Expert Release A–I publicado:** integrado mediante [PR #16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) y squash commit `9d88c57c9a5d7a4ee2a56f8e548862812f7f5b0d`. Incluye **39 capítulos**, **17 módulos Expert**, **88 variantes Expert**, catorce áreas y ocho Learning Paths. Se comprobaron **205 destinos de navegación**, incluidas variantes y alias, y **36 fuentes Presentation/Inspector**. Las **95 suites Node** pasaron después del merge, localmente y en [CI de main](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49415235873).

La [academia pública](https://ptorresr.github.io/oracle-sql-engine-academy/#dashboard) sirve **Expert Release A–I** desde `main`. El [despliegue de Pages](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49415233043) terminó en SUCCESS para el squash commit; se abrieron y verificaron las 39 rutas públicas, y `index.html` más tres recursos críticos coincidieron byte a byte con `main`. Repositorio, URL, rutas y claves de progreso anteriores se conservan. [Auditoría y límites](docs/EXPERT_RELEASE_PUBLICATION_AUDIT.md).

## Probar localmente

```sh
python3 -m http.server 8765 --bind 127.0.0.1
node --test tests/*.test.js
```

Abrir [el catálogo](http://127.0.0.1:8765/#dashboard) o [Normalization Visual Studio](http://127.0.0.1:8765/#normalization-studio). Play/Pause/Resume, Previous/Next/Reset, selección y velocidad comparten el timeline del laboratorio. Reduced motion conserva navegación manual. Las escenas permiten seguimiento y vista completa; Presentation utiliza el mismo controlador.

## Expert Release

| Bloque | Experiencias |
| --- | --- |
| A | Diseñador ER, núcleo formal, nueve formas/etapas, nueve casos, cinco etapas de Normalization Visual Studio y SQL copiable/descargable. |
| B | Embeddings sintéticos, exacta, HNSW, IVF y comparación con recall calculado. |
| C | RAG con procedencia, Hybrid/RRF y Select AI catalogado con validación. |
| D | Clasificación, regresión, clustering y anomalías con training/holdout separados. |
| E | Property Graph, Spatial y JSON Relational Duality con actualización limitada. |
| F | Cadena SHA-256 educativa, retención immutable y comparación de políticas. |
| G | Plan de agente por reglas, herramientas, aprobación humana y mensajes MCP locales. |
| H | Transacciones, REDO/recuperación, particiones, vistas materializadas, Data Guard, GoldenGate, RAC y Exadata. |
| I | Catorce áreas, ocho Learning Paths, progreso existente e integración transversal. |

Se mantienen los 22 capítulos de Master, los laboratorios premium de Sprint 9 y las seis tarjetas JOIN interactivas. Las composiciones nuevas representan estructuras específicas de cada tema: no aplican un mismo diagrama genérico a todos los modelos.

## Alcance y límites

Las demostraciones formales requieren sus premisas y límites explícitos. Datasets pequeños no prueban restricciones universales. No existe un certificador general de 5NF/6NF/DKNF, un intérprete SQL o un motor Oracle/AI real. El SQL de prácticas fue revisado contra documentación aplicable, sin ejecución en una instancia. Versiones, servicio, edición, licencia y privilegios deben comprobarse en el entorno real.

Los conteos educativos no son medidas de CPU, I/O, latencia o velocidad Oracle. Persisten pausas ocasionales de cadencia e indicador Chrome de memoria alta en algunas sesiones. Mediciones limitadas al entorno evaluado; sin validación en móvil físico, certificación WCAG exhaustiva o garantía de arranque frío offline.

## Documentación

- [Alcance completo A–I](docs/EXPERT_RELEASE_SCOPE.md), [checkpoint](docs/EXPERT_RELEASE_CHECKPOINT.md) y [modelos/límites](docs/EXPERT_RELEASE_MODELS.md).
- [Fuentes Oracle y técnicas](docs/EXPERT_RELEASE_SOURCES.md), [núcleo formal](docs/NORMALIZATION_FORMAL_CORE.md).
- [Validación](docs/EXPERT_RELEASE_VALIDATION.md), [auditoría](docs/EXPERT_RELEASE_PUBLICATION_AUDIT.md) e [inventario](docs/EXPERT_RELEASE_INVENTORY.md).
- [Arquitectura](docs/ARCHITECTURE.md), [contrato premium](docs/PREMIUM_VISUAL_CONTRACT.md).
- [Roadmap](ROADMAP.md), [contexto](PROJECT_CONTEXT.md), [handoff](SESSION_HANDOFF.md).
- Históricos: [Master Release](docs/MASTER_RELEASE_PUBLICATION_AUDIT.md), [Sprint 9](docs/SPRINT9_PUBLICATION_AUDIT.md).

GitHub Pages sirve la raíz de main. La CI existente comprueba sintaxis y descubre todas las pruebas `tests/*.test.js` en push/PR, sin instalar dependencias. Capturas, MP4 y evidencia temporal permanecen fuera del repositorio. El merge Expert requiere aprobación final del usuario.
