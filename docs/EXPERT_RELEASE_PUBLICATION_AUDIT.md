# Expert Release — auditoría de preparación y publicación

Corte: 14-12-2026. Rama `feature/oracle-ai-database-academy`. **Auditoría en curso; todavía no hay dictamen final ni merge autorizado.**

## Alcance implementado

A–I están implementados localmente: 39 capítulos, 17 módulos Expert, 88 variantes nuevas, nueve formas/etapas y nueve casos, cinco etapas de Normalization Visual Studio, catorce áreas y ocho Learning Paths. Se preservan Master/S9, rutas, progreso, modelos y recursos aprobados. No hay dependencias runtime, backend, SQL, LLM o MCP reales.

## Evidencia terminada

**Reconciliación de Sprint 9 (14-12-2026):** la rama visual antigua no necesita integración. El diff de los ocho archivos del Pipeline respecto a Expert solo cambia dos rótulos de marca; el compositor y materiales aprobados ya están presentes tras el squash de Sprint 9 en main. Buffer Cache, JOINs premium, Workarea/TEMP y escenas Master/Expert usan el componente compartido donde hay transferencia. Property Graph mantiene una conexión lógica deliberadamente más fina, con ruta y control de estado comunes. Exadata local mostró cinco rutas únicas, 18 capas por ruta y luz localizada solo en TRANSFERRING. Repetición local: 95/95 pruebas Node correctas. La evidencia de navegador pendiente y la restauración del progreso siguen bloqueando el dictamen final.

- 95/95 archivos de pruebas Node locales y en CI remota, sin skips/fallos. [Run 49320025551](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49320025551), commit `cd878e1`, ambos jobs SUCCESS, Node 24.22.3.
- El log externo `ci-push-b7ff81e.log` comprueba checkout de `b7ff81e`, 95/95 Node y pasos del job `check` sin error. Falta consultar de nuevo el estado remoto por DNS y verificar la CI del futuro commit documental.
- 205 destinos de navegación; 36 fuentes Presentation/Inspector.
- Controles/lifecycle en 17 Expert, siete Master y doce S9; seis JOIN interactivas y movimiento reducido nativo.
- 63.025 comprobaciones Expert/15.975 posiciones; regresión Master 8.093 y S9 1.434 posiciones, error cero.
- Responsive por bloque y catálogo; recursos locales HTTP/SHA; secretos por patrones; geometría/modelos deterministas.
- Mediciones breves de cadencia, vista CSS 375 y retención, con entorno y límites explícitos.

Resultados y detalles en [EXPERT_RELEASE_VALIDATION.md](EXPERT_RELEASE_VALIDATION.md), [modelos](EXPERT_RELEASE_MODELS.md), [fuentes](EXPERT_RELEASE_SOURCES.md) y [alcance](EXPERT_RELEASE_SCOPE.md).

## Hallazgos y condiciones

| Severidad | Hallazgo | Estado / mitigación |
| --- | --- | --- |
| Bloqueante para dictamen final | Faltan evidencias finales de navegador y restauración del progreso local | La pestaña local está accesible, pero el control DOM no expone `sessionStorage`. Se solicitó exportar literalmente solo `expert-qa-storage-backup`; el archivo y su formato aún no se han validado. Terminar viewport/teclado/Comparison/capturas/MP4 únicamente después; luego restaurar y verificar. PR pendiente del cierre. |
| Media | Pausas ocasionales y memoria alta de Chrome en sesiones acumuladas | Conservar liberación de escenas y cancelación por contexto; mediciones locales breves y límites documentados. No afirmar ausencia de fugas. |
| Media | Oracle/LLM/MCP no ejecutados | Diseño deliberadamente estático; SQL revisado, modelos específicos y límites visibles. No certificar producción ni licencias/ediciones. |
| Baja / pendiente de cobertura | Móvil físico, WCAG exhaustiva y arranque frío offline | Fuera de certificación actual, no presentarlos como validados. |
| Resuelto | Tres supuestos incorrectos en helpers manuales | Informe inicializado, Resume admite avanzar de índice y variante AI preparada antes de ruta. Runtime preservado; repetir pruebas correcto. |
| Resuelto | Búsqueda en español no hallaba Normalization | Keywords normalizadas; seis vistas y búsqueda correctas. |

## Git y publicación

Un fetch anterior verificó `origin/main` y merge-base en `2b8f0aad2b6ce3c54424d2e9dcbc522a880d99eb`, sin commits remotos inesperados en ese corte. El nuevo `git fetch origin` del 14-12-2026 falló con `Could not resolve host: github.com`: las referencias locales no prueban ausencia actual de divergencia. Se conservaron `b48872b` y `5cb8d05`; trabajo incremental en feature. Sin cambios directos en main. Capturas y evidencia temporal están fuera del repositorio; MP4 final todavía no existe. Sin tokens conocidos, dependencias nuevas o gráficos premium alterados.

La rama se publicó sin force push y CI es correcta en `cd878e1`. Después se abrirá un PR consolidado al cerrar la auditoría. No se hará force push ni merge. GitHub Pages sigue sirviendo Master desde main; publicar la rama o abrir el PR no constituye despliegue Expert.

## Recomendación en este corte

Continuar el cierre autorizado. No integrar todavía: restaurar progreso, completar evidencia de navegador y emitir dictamen final con limitaciones reales. No solicitar aprobaciones por módulo; el único merge final permanece sujeto a autorización del usuario.
