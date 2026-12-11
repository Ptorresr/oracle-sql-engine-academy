# Sprint 9.1 — Cierre local y validación

**10 de diciembre de 2026.** Diseño premium aprobado visualmente por el usuario. Implementación y consolidación validadas localmente en `feature/visual-data-flow`, HEAD `92572b6`. Cambios sin commit. No se ejecutaron commit, push, PR ni merge; no se modificó `main`.

## Resultado definitivo

Buffer Cache & I/O conserva el Datafile premium generado con `image_gen`, tubos transparentes delgados con acoplamientos, cubos de colores persistentes, discos de giro ilustrativo, memoria con profundidad, placa legible, SQL Engine, Results y entorno tecnológico. Un solo timeline mantiene objetos, inspector, iluminación y recepción. Cache Hit no simula I/O de Datafile. Los motores y los datos educativos no tienen cambios respecto a HEAD.

Se consolidó `OraclePremiumGraphics` dentro del archivo de escena existente, sin añadir dependencias ni alterar su orden de carga. Se extrajeron fondo, paquete de fila, iluminación e indicador de evento; se publicaron las funciones existentes de bloques, tuberías, conectores y materiales, con un mapa de símbolos. Se conservó `OracleBufferCacheScene` y la composición aprobada. **864 escenas producen exactamente los mismos SVG antes/después de esta extracción**, y el PNG aprobado conserva su hash. Esta comparación cubrió tres escenarios, capacidades 1/3/4, frío/caliente, ocho solicitudes y residentes previos/actuales; no equivale a una prueba visual automática de píxeles.

Contrato obligatorio y catálogo/API: [PREMIUM_VISUAL_CONTRACT.md](PREMIUM_VISUAL_CONTRACT.md). El estándar rige las siguientes visualizaciones; no implica que los laboratorios anteriores ya tengan ese acabado.

## Pruebas ejecutadas

| Comprobación | Resultado observado |
|---|---|
| 36 suites existentes (`node tests/*.test.js`, cada archivo por separado) | 36 pasan, 0 fallan; incluye motores, renderers, UI, AI, Architecture y Performance |
| Sintaxis JS | Pasan portal, ambos renderers, escena y controlador Buffer Cache |
| HTML / merge / diff | `test -s index.html`, cero marcadores de merge y `git diff --check` pasan |
| Geometría real en Chrome | Cinco posiciones con error de centro 0; todas las capas del tubo comparten el mismo `d` |
| Cuatro puertos | Llegadas `(780,260)`, `(780,316)`, `(780,372)`, `(780,428)` según snapshot del motor |
| Entrada y recepción | Bloque identificado en Datafile; memoria previa durante tránsito; bloque residente y celda actualizados a 100 %; inspector en CACHE_MISS |
| Pause / Resume | Posición, progreso y discos idénticos tras 500 ms de pausa; reanudación continúa |
| Previous / Next / Reset | Reconstruye miss completo / TABLE_ACCESS / READ_BLOCK inicial |
| Velocidad | Cambio conserva posición; ejecuciones completas 1× y 4× terminan en estados lógicos idénticos |
| Selección directa | Cache Hit seleccionado sin bloque viajero ni tubo de I/O activo |
| Responsive / temas | 375, 768, 1440 px en claro y oscuro: ancho de documento igual al viewport; desplazamiento interno móvil y seguimiento verificados |
| Reduced motion | Play deshabilitado, cuatro rotores `rotate(0)`, cero animaciones, Next manual operativo; emulación restaurada |
| Accesibilidad | Tab/Shift+Tab y Enter avanzan; foco visible, SVG con nombre/título y cero IDs duplicados en la escena |
| Recursos | 90 recursos JS/CSS/PNG/SVG cargados del mismo origen con HTTP 200 |
| Otros laboratorios en Chrome | Next/Reset e inspector operativo en Hash Join, Comparison, Workarea/TEMP, Optimizer/Cardinality y What-If |
| Secretos | Escaneo heurístico del árbol publicable sin hallazgos; alcance y reglas en JSON adjunto |

Resultados detallados, nombres de suites y hashes de fuentes: [validation/sprint-9.1-results.json](validation/sprint-9.1-results.json). El escaneo revisa texto versionado y no versionado no ignorado: claves privadas, tokens AWS/GitHub/OpenAI/Slack y asignaciones de secretos; no imprime valores. Excluye historial Git, archivos ignorados y binarios. No sustituye un análisis especializado de seguridad.

### Posiciones y evidencia de la página real

| Progreso | Centro SVG medido | Residentes al reconstruir |
|---|---|---|
| 0 % | `(240, 340)` | Ninguno |
| 25 % | `(378.895, 257.418)` | Ninguno |
| 50 % | `(500, 323.082)` | Ninguno |
| 75 % | `(650.877, 387.911)` | Ninguno |
| 100 % | `(780, 260)` | `ORDERS-B01` |

Capturas reales mediante Chrome DevTools, conservadas como evidencia temporal de sesión en `/tmp/academy-sprint9-1-validation/`: `path-000.png`, `path-025.png`, `path-050.png`, `path-075.png`, `path-100.png`. Informe crudo: `browser-validation.json`; suites: `node-suites.json`; escaneo: `secret-scan.json`. Las capturas reflejan el diseño aprobado actual, no son renders generados ni activos de la aplicación.

La grabación previa `/tmp/oracle-buffer-cache-premium/buffer-cache-premium.mp4` corresponde a una revisión anterior a los últimos ajustes de grosor, color, discos y placa; no se presenta como grabación de este cierre. Esta consolidación no genera un nuevo MP4.

Para repetir la medida: seleccionar el primer CACHE_MISS con `OracleBufferCacheLab.select(1)` y utilizar `setVisualProgress(0/.25/.5/.75/1)`; comparar la matriz de `.animated-flow-object` con `getPointAtLength(getTotalLength()*p)` de `[data-route-path]`. El helper usa el mismo renderer y snapshots, sin añadir otro timeline. Play real se probó aparte a ambas velocidades.

## Inventario completo del trabajo de Sprint 9.1

| Archivos | Responsabilidad / estado Git |
|---|---|
| `renderer/buffer-cache-scene.js` | Nuevo: escena premium, símbolos, materiales y biblioteca reutilizable |
| `assets/illustrations/buffer-datafile-premium-v2.png`, `.md` | Nuevos: componente local aprobado y procedencia/prompt |
| `renderer/animated-data-flow-renderer.js` | Modificado: rutas compartidas, tangentes, progreso e iluminación de Buffer Cache; conserva rama legacy de otros laboratorios |
| `renderer/buffer-cache-renderer.js` | Modificado: escenario principal SVG interactivo |
| `ui/buffer-cache-lab.js` | Modificado: presentación por progreso en el timeline existente y controles |
| `index.html`, `assets/portal.js`, `assets/buffer-cache-lab.css` | Modificados: integración, carga y escenario de ancho principal |
| `assets/illustrations/buffer-cache-tech.svg` | Modificado: ilustración legacy/presentación, sin tubos duplicados; no es la escena premium |
| `tests/animated-data-flow.test.js`, `tests/buffer-cache-renderer.test.js` | Modificados: geometría, identidad, giro, reduced motion, símbolos y renderer |
| `AGENTS.md`, `ROADMAP.md`, `docs/VISUAL_ASSETS.md`, `SESSION_HANDOFF.md` | Modificados: estándar obligatorio, estado, procedencia y continuidad |
| `docs/PREMIUM_VISUAL_CONTRACT.md`, este informe, `docs/validation/sprint-9.1-results.json`, `docs/SPRINT_9_2_JOIN_PROPOSAL.md` | Nuevos: contrato, validación y propuesta futura |

Los cambios ya existentes de Sprint 9.1 se conservaron. En esta consolidación se modificaron únicamente la escena para exponer/extractar primitivas sin cambiar su salida y la documentación. No hay cambios en `simulation/` ni `content/`, nuevas dependencias, backend o conexiones Oracle. La aplicación sigue siendo estática y compatible por diseño con rutas relativas de GitHub Pages; la validación se ejecutó en Chrome local, sin despliegue nuevo.

## Riesgos y siguiente actividad

- La biblioteca conserva coordenadas, viewBox y extensiones de máscara de Buffer Cache. Parametrizar de forma incremental al migrar otro layout; comprobar nuevamente curvas, puertos y proporciones.
- No cambiar la paleta por evento ni eliminar las pinturas explícitas de símbolos `<use>`; se perdería la identidad o la reproducción de color en Chrome.
- Las capturas temporales pueden desaparecer; el informe y hashes quedan en el repositorio. Conservar/copiar evidencia de sesión si se necesita un archivo permanente de aprobación.
- Sprint 9.2 cuenta solo con [propuesta de reutilización](SPRINT_9_2_JOIN_PROPOSAL.md). No se implementó ningún algoritmo ni se migró otro laboratorio. La siguiente actividad es revisar esa propuesta y autorizar su implementación por separado.
