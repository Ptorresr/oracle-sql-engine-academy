# Expert Release — auditoría de preparación y publicación

Corte: 14-12-2026. Rama `feature/oracle-ai-database-academy`. **Dictamen: implementación A–I completa, publicación en espera de evidencia visual final. No hay merge autorizado.**

El [PR consolidado #16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) está abierto como **draft** hacia `main`; GitHub informó `MERGEABLE/CLEAN`. La [CI 49383924953](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49383924953) del head publicado `3b3dbb3` terminó SUCCESS en los jobs Node y `check`. Este resultado corresponde solo a ese SHA; consultar los checks del head vigente del PR. El PR no equivale a dictamen READY ni a despliegue.

## Alcance implementado

A–I están implementados localmente: 39 capítulos, 17 módulos Expert, 88 variantes nuevas, nueve formas/etapas y nueve casos, cinco etapas de Normalization Visual Studio, catorce áreas y ocho Learning Paths. Se preservan Master/S9, rutas, progreso, modelos y recursos aprobados. No hay dependencias runtime, backend, SQL, LLM o MCP reales.

## Evidencia terminada

**Reconciliación de Sprint 9 (14-12-2026):** la rama visual antigua no necesita integración. El diff de los ocho archivos del Pipeline respecto a Expert solo cambia dos rótulos de marca; el compositor y materiales aprobados ya están presentes tras el squash de Sprint 9 en main. Buffer Cache, JOINs premium, Workarea/TEMP y escenas Master/Expert usan el componente compartido donde hay transferencia. Property Graph mantiene una conexión lógica deliberadamente más fina, con ruta y control de estado comunes. Exadata local mostró cinco rutas únicas, 18 capas por ruta y luz localizada solo en TRANSFERRING. Repetición local: 95/95 pruebas Node correctas. El progreso original se restauró; la evidencia de navegador pendiente sigue impidiendo recomendar merge.

- 95/95 archivos de pruebas Node locales y en CI remota, sin skips/fallos. [Run 49320025551](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49320025551), commit `cd878e1`, ambos jobs SUCCESS, Node 24.22.3.
- [Run 49381126406](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49381126406) en `203efb8`: los jobs Node y `check` terminaron SUCCESS; sintaxis y 95/95 suites. La CI de cualquier commit documental posterior se debe consultar después del push.
- 205 destinos de navegación; 36 fuentes Presentation/Inspector.
- Controles/lifecycle en 17 Expert, siete Master y doce S9; seis JOIN interactivas y movimiento reducido nativo.
- 63.025 comprobaciones Expert/15.975 posiciones; regresión Master 8.093 y S9 1.434 posiciones, error cero.
- Responsive por bloque y catálogo; recursos locales HTTP/SHA; secretos por patrones; geometría/modelos deterministas.
- Mediciones breves de cadencia, vista CSS 375 y retención, con entorno y límites explícitos.
- Respaldo privado recibido: cuatro claves/valores de progreso y tema, 983 bytes, SHA-256 verificado. Restauración limitada a esas claves confirmada por consola y por dashboard tras recarga: 15/39 explorados, cero completados, respaldo intacto. Después de corregir el texto JSON sin espacios del inspector AI Internals, 234 vistas combinadas (39 × tres anchuras × dos temas) sin overflow ni IDs duplicados. Normalization avanzó con Enter y retrocedió con Space. Comparison sincronizado avanzó ambos tracks, Pause los congeló y Reset los devolvió al inicio. Repetición posterior: 95/95 Node.

Resultados y detalles en [EXPERT_RELEASE_VALIDATION.md](EXPERT_RELEASE_VALIDATION.md), [modelos](EXPERT_RELEASE_MODELS.md), [fuentes](EXPERT_RELEASE_SOURCES.md) y [alcance](EXPERT_RELEASE_SCOPE.md).

## Hallazgos y condiciones

| Severidad | Hallazgo | Estado / mitigación |
| --- | --- | --- |
| Bloqueante para recomendar merge | Evidencias finales de navegador incompletas | El progreso original se restauró y la matriz viewport/tema, teclado y avance sincronizado A/B están comprobados. Persisten medición de cadencia con dos tracks, capturas archivadas por caso/forma y de las composiciones parciales, carga/decodificación gráfica medida y MP4. No declarar READY ni recomendar merge hasta resolverlas o registrar una decisión explícita de alcance. Un PR draft puede exponer el código completo y estos límites sin integrarlo. |
| Media | Pausas ocasionales y memoria alta de Chrome en sesiones acumuladas | Conservar liberación de escenas y cancelación por contexto; mediciones locales breves y límites documentados. No afirmar ausencia de fugas. |
| Media | Oracle/LLM/MCP no ejecutados | Diseño deliberadamente estático; SQL revisado, modelos específicos y límites visibles. No certificar producción ni licencias/ediciones. |
| Baja / pendiente de cobertura | Móvil físico, WCAG exhaustiva y arranque frío offline | Fuera de certificación actual, no presentarlos como validados. |
| Resuelto | Tres supuestos incorrectos en helpers manuales | Informe inicializado, Resume admite avanzar de índice y variante AI preparada antes de ruta. Runtime preservado; repetir pruebas correcto. |
| Resuelto | Búsqueda en español no hallaba Normalization | Keywords normalizadas; seis vistas y búsqueda correctas. |

## Git y publicación

El primer `git fetch origin` del 14-12-2026 falló por DNS dentro del sandbox; la repetición con acceso de red autorizado **sí se completó**. `origin/main` es ancestro de HEAD y la rama remota Expert se sincronizó en `203efb8`. Se conservaron `b48872b` y `5cb8d05`; trabajo incremental en feature. Sin cambios directos en main. Capturas y evidencia temporal están fuera del repositorio; MP4 final todavía no existe. Sin tokens conocidos ni dependencias nuevas. El único ajuste funcional de este corte es la partición de texto del inspector AI Internals en móvil, con invalidación de caché v23.

La rama se publicó sin force push y CI es correcta en `203efb8`. Se puede abrir un PR consolidado en estado draft para revisión del código A–I completo, manteniendo explícitos los pendientes visuales. No se hará force push ni merge. GitHub Pages sigue sirviendo Master desde main; publicar la rama o abrir el PR no constituye despliegue Expert.

## Recomendación en este corte

Continuar el cierre autorizado. **No integrar todavía:** completar evidencia de navegador y emitir dictamen READY solo con evidencia verificable. El progreso original está restaurado. Un PR draft es apropiado para revisión mientras permanezcan los pendientes; el merge final sigue sujeto a autorización del usuario.
