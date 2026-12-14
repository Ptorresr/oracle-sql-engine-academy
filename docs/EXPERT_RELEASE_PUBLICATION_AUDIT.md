# Expert Release — auditoría de preparación y publicación

Corte: 14-12-2026. Rama `feature/oracle-ai-database-academy`. **Auditoría en curso; todavía no hay dictamen final ni merge autorizado.**

## Alcance implementado

A–I están implementados localmente: 39 capítulos, 17 módulos Expert, 88 variantes nuevas, nueve formas/etapas y nueve casos, cinco etapas de Normalization Visual Studio, catorce áreas y ocho Learning Paths. Se preservan Master/S9, rutas, progreso, modelos y recursos aprobados. No hay dependencias runtime, backend, SQL, LLM o MCP reales.

## Evidencia terminada

- 95/95 archivos de pruebas Node locales, sin skips/fallos.
- 205 destinos de navegación; 36 fuentes Presentation/Inspector.
- Controles/lifecycle en 17 Expert, siete Master y doce S9; seis JOIN interactivas y movimiento reducido nativo.
- 63.025 comprobaciones Expert/15.975 posiciones; regresión Master 8.093 y S9 1.434 posiciones, error cero.
- Responsive por bloque y catálogo; recursos locales HTTP/SHA; secretos por patrones; geometría/modelos deterministas.
- Mediciones breves de cadencia, vista CSS 375 y retención, con entorno y límites explícitos.

Resultados y detalles en [EXPERT_RELEASE_VALIDATION.md](EXPERT_RELEASE_VALIDATION.md), [modelos](EXPERT_RELEASE_MODELS.md), [fuentes](EXPERT_RELEASE_SOURCES.md) y [alcance](EXPERT_RELEASE_SCOPE.md).

## Hallazgos y condiciones

| Severidad | Hallazgo | Estado / mitigación |
| --- | --- | --- |
| Bloqueante para dictamen final | Faltan evidencias finales de navegador y CI remota | Terminar pasada combinada de viewport, teclado, dos tracks Comparison, capturas y MP4; publicar rama/PR y registrar resultados reales. |
| Media | Pausas ocasionales y memoria alta de Chrome en sesiones acumuladas | Conservar liberación de escenas y cancelación por contexto; mediciones locales breves y límites documentados. No afirmar ausencia de fugas. |
| Media | Oracle/LLM/MCP no ejecutados | Diseño deliberadamente estático; SQL revisado, modelos específicos y límites visibles. No certificar producción ni licencias/ediciones. |
| Baja / pendiente de cobertura | Móvil físico, WCAG exhaustiva y arranque frío offline | Fuera de certificación actual, no presentarlos como validados. |
| Resuelto | Tres supuestos incorrectos en helpers manuales | Informe inicializado, Resume admite avanzar de índice y variante AI preparada antes de ruta. Runtime preservado; repetir pruebas correcto. |
| Resuelto | Búsqueda en español no hallaba Normalization | Keywords normalizadas; seis vistas y búsqueda correctas. |

## Git y publicación

Fetch verificó `origin/main` y merge-base en `2b8f0aad2b6ce3c54424d2e9dcbc522a880d99eb`, sin commits remotos inesperados. Se conservaron `b48872b` y `5cb8d05`; trabajo incremental en feature. Sin cambios directos en main. Capturas/MP4 y evidencia temporal están fuera del repositorio. Sin tokens conocidos, dependencias nuevas o gráficos premium alterados.

La rama se publicará para ejecutar CI y después se abrirá un PR consolidado al cerrar la auditoría. No se hará force push ni merge. GitHub Pages sigue sirviendo Master desde main; publicar la rama o abrir el PR no constituye despliegue Expert.

## Recomendación en este corte

Continuar el cierre autorizado. No integrar todavía: completar evidencia/CI y emitir dictamen final con limitaciones reales. No solicitar aprobaciones por módulo; el único merge final permanece sujeto a autorización del usuario.
