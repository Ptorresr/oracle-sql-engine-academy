# Oracle SQL & AI Database Engine Academy

> **Desarrollo Expert Release:** `feature/oracle-ai-database-academy`. [Alcance A–I](docs/EXPERT_RELEASE_SCOPE.md) · [Checkpoint](docs/EXPERT_RELEASE_CHECKPOINT.md). Normalization Visual Studio está integrado localmente; los bloques restantes siguen en implementación. La URL pública conserva Master Release hasta completar la validación y obtener aprobación final de merge.


Academia estática para aprender SQL, planes e internos de Oracle mediante modelos educativos deterministas y gráficos premium interactivos. HTML/CSS/JavaScript/SVG locales, sin dependencias de runtime externas, backend, conexión a Oracle ni ejecución real de SQL/LLM.

La [versión pública](https://ptorresr.github.io/oracle-sql-engine-academy/) incluye **Master Release A–H**, integrado por el [PR #14](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/14), squash `652b36f178e24680c6b57ee4120d2f60847f9203`. Ofrece **22 capítulos**, 62 variantes nuevas, 69 rutas nuevas y 19 fuentes Presentation/Inspector. **65/65 suites Node** locales y en CI. Los 15 capítulos y laboratorios premium de Sprint 9 se conservan.

Publicación comprobada directamente en Chrome: rutas, controles, Inspector, Presentation, challenges y cancelación por navegación. Los 150 archivos runtime públicos respondieron HTTP 200 y coinciden por SHA-256 con el commit integrado. Se mantienen las condiciones de cadencia/memoria y los límites de los modelos educativos; ver la auditoría.

## Probar localmente

Desde la raíz:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
node --test tests/*.test.js
```

Abrir [el catálogo local](http://127.0.0.1:8765/#dashboard). Play/Pause/Resume, pasos, Reset, velocidad y selección comparten el timeline de cada track. Reduced motion conserva controles manuales; las escenas permiten panorama/seguimiento y vista completa.

Los contadores y estrategias son educativos; no son métricas Oracle ni decisiones del CBO. Planes pegados se analizan localmente con origen no verificado y no se ejecutan ni transmiten. Anatomía física exacta, SQL arbitrario, WCAG exhaustivo, móvil físico y arranque frío offline no son garantías de esta versión.

## Documentación

- [Modelos y alcance](docs/MASTER_RELEASE_MODELS.md).
- [Validación real](docs/MASTER_RELEASE_VALIDATION.md) y [auditoría de publicación](docs/MASTER_RELEASE_PUBLICATION_AUDIT.md).
- [Arquitectura](docs/ARCHITECTURE.md),[contrato premium](docs/PREMIUM_VISUAL_CONTRACT.md),[inventario](docs/MASTER_RELEASE_INVENTORY.md).
- [Roadmap](ROADMAP.md),[contexto](PROJECT_CONTEXT.md),[handoff](SESSION_HANDOFF.md).

GitHub Pages sirve la raíz de main. No incorporar credenciales ni archivos multimedia de QA. La CI existente ejecuta sintaxis JavaScript y todas las pruebas `tests/*.test.js` en push y Pull Request.
