# Oracle SQL & AI Database Engine Academy

Academia estática para aprender SQL, planes e internos de Oracle mediante modelos educativos deterministas y gráficos premium interactivos. HTML/CSS/JavaScript/SVG locales, sin dependencias de runtime externas, backend, conexión a Oracle ni ejecución real de SQL/LLM.

La [versión pública](https://ptorresr.github.io/oracle-sql-engine-academy/) conserva Sprint9. La rama `feature/academy-master-release` propone22 capítulos: los15 existentes +índices,subconsultas,CTEs,analíticas,agregación,PX y tuning.62 variantes nuevas,19 fuentes Presentation/Inspector y64 suites Node. El Master requiere revisión y merge antes de anunciarse como publicado.

## Probar localmente

Desde la raíz:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
node --test tests/*.test.js
```

Abrir [el catálogo local](http://127.0.0.1:8765/#dashboard). Play/Pause/Resume, pasos,Reset,velocidad y selección comparten el timeline de cada track. Reduced motion conserva controles manuales; las escenas permiten panorama/seguimiento y vista completa.

Los contadores y estrategias son educativos;no son métricas Oracle ni decisiones del CBO. Planes pegados se analizan localmente con origen no verificado y no se ejecutan ni transmiten. Anatomía física exacta,SQL arbitrario,WCAG exhaustivo,móvil físico y arranque frío offline no son garantías de esta versión.

## Documentación

- [Modelos y alcance](docs/MASTER_RELEASE_MODELS.md).
- [Validación real](docs/MASTER_RELEASE_VALIDATION.md) y [auditoría de publicación](docs/MASTER_RELEASE_PUBLICATION_AUDIT.md).
- [Arquitectura](docs/ARCHITECTURE.md),[contrato premium](docs/PREMIUM_VISUAL_CONTRACT.md),[inventario](docs/MASTER_RELEASE_INVENTORY.md).
- [Roadmap](ROADMAP.md),[contexto](PROJECT_CONTEXT.md),[handoff](SESSION_HANDOFF.md).

GitHub Pages sirve la raíz de main. No incorporar credenciales ni archivos multimedia de QA. La CI existente ejecuta sintaxis JavaScript y todas las pruebas `tests/*.test.js` en push y Pull Request.
