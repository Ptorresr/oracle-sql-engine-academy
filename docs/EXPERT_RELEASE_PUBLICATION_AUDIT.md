# Expert Release — auditoría de preparación y publicación

## Publicación verificada — 14-12-2026

**Estado: PUBLICADO CON LIMITACIONES DOCUMENTADAS.** El [PR #16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) está `MERGED` por Squash and Merge en `9d88c57c9a5d7a4ee2a56f8e548862812f7f5b0d`; la rama `feature/oracle-ai-database-academy` se conservó. Antes del merge el HEAD aprobado era `77ebeebd61e2802b5fd1143ade8377238ebfea83`, con cuatro checks `SUCCESS`, `MERGEABLE/CLEAN` y sin revisiones obligatorias. `main` local avanzó por fast-forward y las 95 suites pasaron de nuevo. La [CI de main](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49415235873) y el [despliegue de Pages](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49415233043) concluyeron `SUCCESS` sobre el squash commit.

La [URL pública](https://ptorresr.github.io/oracle-sql-engine-academy/#dashboard) se abrió en un navegador de QA aislado: identidad y lema correctos, 14 áreas, ocho Learning Paths y 39/39 rutas de capítulo con sección activa visible y contenido propio. Se comprobó presencia pública de las nueve formas y nueve casos de Normalization Visual Studio, las cinco etapas, SQL y el control «Descargar .sql»; Vector Search con HNSW/IVF; RAG/Select AI; ML; Graph/Spatial; Duality; integridad; Agentic/MCP; Database Expert, Data Guard, GoldenGate, RAC y Exadata. Inspector, Presentation, Challenges, Play/Pause/Reset y velocidad 1× aparecieron en los laboratorios inspeccionados. `index.html`, `assets/portal.js`, `assets/expert-release.css` y `content/expert-release-catalog.js` se descargaron desde Pages y coincidieron byte a byte con `main`. Se guardaron cuatro capturas JPEG de la versión pública junto a la galería externa. El dashboard público quedó abierto sin reproducción activa. La transferencia efectiva del archivo `.sql` no pudo confirmarse porque el control del navegador agotó su sesión durante la captura de la descarga; el botón y el ejemplo SQL sí estaban presentes. No se interpreta el éxito del workflow como única prueba de publicación.

El progreso original de Chrome no se tocó durante el QA público y las dos copias privadas del respaldo conservan el SHA-256 `ba7f141f6f59d6d884503b5de92acbd6b5b4a34b59fd72207d292833883f2719`. El último estado original verificado fue 15/39 explorados y cero completados; la sesión aislada de QA llegó a 39/39 visitas y no es el progreso del usuario. Se aceptan los límites históricos: móvil físico, WCAG exhaustiva, memoria prolongada, arranque frío offline, pausas ocasionales de cadencia, modelos educativos sin Oracle real y renderización de la galería HTML no inspeccionada visualmente aunque sus imágenes, hashes y enlaces sí se verificaron. Las secciones siguientes son registros anteriores al merge.

## Dictamen previo al merge — 14-12-2026

**Clasificación técnica: READY WITH CONDITIONS para revisión del PR; merge todavía no ejecutado ni autorizado.** A–I están completos con 39 capítulos, 14 áreas, ocho Learning Paths, 17 módulos Expert y 88 variantes nuevas. No se identificó un defecto funcional bloqueante nuevo. La corrección de contraste de Normalization en tema claro quedó verificada en Chrome aislado y las 95 suites Node pasaron de nuevo. El progreso original permanece restaurado en 15/39 explorados, cero completados y respaldo SHA-256 intacto.

La galería final externa `/Users/pedrotor/Documents/CODEX/oracle-ai-database-academy-evidence/2026-12-14/expert-release-gallery.html` reúne 105 PNG reales en 18 grupos, incluidos nueve formas y nueve casos con sus dependencias, transformaciones, resultados y escenas; módulos Expert pendientes, Exadata y catálogo. El MP4 representativo de ocho laboratorios tiene 80 fotogramas reales/16 s/1280×720 y ninguna pista de audio. Los archivos permanecen fuera del repositorio. La galería no pudo abrirse con `file://` en el control de navegador, pero se comprobaron sus 217 referencias y muestras de imágenes. No se exige una captura adicional de variantes ya suficientemente inspeccionadas.

Comparison simultáneo: 6.528 ms/350 rAF, mediana 16,7 ms, p95 16,8 ms, p99 33,35 ms, un hueco de 50,1 ms y una longtask de 55 ms. Pause congeló ambos tracks; Reset y tres ciclos instrumentados conservaron 3.341 nodos/4 SVG y sin timers o callbacks pendientes detectados. Dashboard frío/caliente: FCP/LCP 152/152 ms frente a 140/140 ms, `loadEventEnd` 991,9 frente a 478,8 ms, cero solicitudes fallidas; siete PNG pasaron decode posterior a carga. Las métricas y sus límites están en [validación](EXPERT_RELEASE_VALIDATION.md#cierre-visual-y-rendimiento--14-12-2026).

El PR [#16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) está en **Ready for Review** y GitHub informó `MERGEABLE`. El commit funcional/visual `18f2eb065f17807a9df1bfcaccb9b1707bfdbd45` terminó con 95/95 suites en las [CI de push](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49407715700) y [PR](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49407729034); sus cuatro checks visibles están `COMPLETED/SUCCESS`. La anomalía contradictoria del check histórico de `e17ac2e` queda registrada en validación, pero no se atribuye al commit nuevo. No se encontraron reglas de checks o revisiones obligatorios para `main`. El HEAD vigente debe comprobarse después de cualquier commit documental adicional. No modificar `main` ni Pages.

Las condiciones de merge que permanecen son la revisión humana del PR y la autorización explícita del usuario. Como límites históricos no resueltos, conservar móvil físico, WCAG exhaustiva, perfilado prolongado de memoria y garantía de arranque frío offline. No se atribuye rendimiento de Oracle real ni producción a los modelos locales. Las secciones siguientes registran cortes históricos.

## Registro histórico anterior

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
