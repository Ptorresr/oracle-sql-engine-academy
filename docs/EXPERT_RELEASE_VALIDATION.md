# Expert Release — validación

## Verificación posterior al merge y pública — 14-12-2026

[PR #16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) quedó `MERGED` en el squash `9d88c57c9a5d7a4ee2a56f8e548862812f7f5b0d`. `main` local quedó sincronizado con `origin/main` y `node --test tests/*.test.js` volvió a dar **95/95**, sin fallos ni skips. La [CI de main](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49415235873) y [Pages](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49415233043) pasaron sobre ese SHA. En la [versión pública](https://ptorresr.github.io/oracle-sql-engine-academy/#dashboard), un navegador aislado abrió 39/39 rutas con la sección correcta, confirmó 14 áreas/ocho Learning Paths y cuatro archivos servidos idénticos byte a byte al squash. El catálogo y los laboratorios incluyeron las experiencias A–I y controles de reproducción; el dashboard quedó sin Play activo. Cuatro capturas JPEG públicas están en la carpeta externa de evidencias.

El control «Descargar .sql» y el SQL del caso se mostraron en la etapa 05 de Normalization; la descarga efectiva no pudo observarse porque el navegador de control agotó su sesión. La evidencia existente de 105 PNG/MP4 y las mediciones locales anteriores siguen válidas; no se repitieron. El QA público no compartió el almacenamiento del Chrome original: el último estado original verificado fue 15/39 explorados y cero completados, y ambas copias del respaldo siguen intactas por SHA-256. Ver [auditoría de publicación](EXPERT_RELEASE_PUBLICATION_AUDIT.md#publicación-verificada--14-12-2026) para los límites aceptados.

## Cierre visual y rendimiento — 14-12-2026

La implementación A–I conserva 39 capítulos, 14 áreas, ocho Learning Paths, 17 módulos Expert y 88 variantes nuevas. El progreso original de Chrome permanece restaurado en **15/39 explorados y cero completados**. El respaldo descargado y su copia privada vuelven a coincidir por SHA-256 `ba7f141f6f59d6d884503b5de92acbd6b5b4a34b59fd72207d292833883f2719`. Todo el QA adicional se hizo con un perfil de Chrome temporal y aislado, sin usar el almacenamiento del navegador original.

**Evidencia visual final externa:** galería HTML externa `/Users/pedrotor/Documents/CODEX/oracle-ai-database-academy-evidence/2026-12-14/expert-release-gallery.html` y manifiesto en `/Users/pedrotor/Documents/CODEX/oracle-ai-database-academy-evidence/2026-12-14/`. Contiene **105 PNG reales en 18 grupos**: las nueve formas normales; los nueve casos con contexto, análisis de dependencias, validación/resultados, SQL y dos vistas de la escena; capturas existentes suficientes de Graph, Spatial, Duality, integridad, Agentic y Database Expert; composiciones nuevas de exact/IVF, RAG/Hybrid/Select AI, cuatro modelos ML, Exadata y catálogo. Temporal y Snowflake están cubiertos por los casos 5 y 8. Las cinco capturas históricas parciales se excluyeron. Los 105 PNG pasaron verificación de firma, dimensiones mínimas y SHA-256; 217 enlaces locales de la galería resuelven. El control de navegador impidió abrir `file://`, por lo que la renderización de la página HTML no se inspeccionó visualmente, aunque sí se revisaron capturas representativas. No se transmitieron medios externos ni se agregaron al repositorio.

**Vídeo real:** `expert-release-demo.mp4` en la misma carpeta: 80 fotogramas capturados de la pestaña local de Chrome aislado mientras Play avanzaba en Normalization, exact vector, HNSW, RAG, transacciones, Data Guard, RAC y Exadata. Codificado H.264, 1280×720, 16 s, sin pista de audio. Se inspeccionaron fotogramas iniciales/finales y `ffprobe` confirmó duración, tamaño y ausencia de audio. El vídeo muestra el modelo educativo local, no ejecución Oracle real.

**Legibilidad corregida:** en tema claro, los párrafos de preguntas y procedencia de las tarjetas oscuras de Normalization heredaban un color oscuro de la hoja global. Dos reglas en `assets/expert-release.css` fijan `#e2f5ff` en esas tarjetas; el navegador calculó `rgb(226,245,255)` después de recargar. Se invalidó caché de runtime con v25 en `assets/portal.js` e `index.html`; no se cambiaron motores ni modelos. Solo se renovaron los PNG afectados. Después del cambio, `node --test tests/*.test.js` pasó **95/95**, sin skips ni fallos; `git diff --check`, HTML no vacío y detección de marcadores de conflicto pasaron.

**Comparison con dos tracks simultáneos:** Chrome 159.0.8154.58 headless/macOS, perfil aislado, 1920×1080 CSS px, sin throttling declarado. Muestra de 6.528 ms: 350 callbacks rAF, mediana **16,7 ms**, p95 **16,8 ms**, p99 **33,35 ms**, hueco máximo **50,1 ms**, uno >50 ms y ninguno >100 ms. PerformanceObserver registró una longtask de **55 ms**. Ambos tracks partieron en 1/18 y 1/16, se pausaron en 6/18 y 6/16, permanecieron allí tras 500 ms y Reset devolvió 1/18 y 1/16. El DOM del contenedor volvió a 3.341 nodos/4 SVG. Tres ciclos instrumentados adicionales conservaron el mismo conteo, sin nuevas altas de listeners, rAF pendientes o timers pendientes al final. Es una comprobación acotada, no prueba de ausencia universal de fugas. CDP mostró JSHeapUsedSize de 5,85 a 7,24 MB entre muestras; no es perfilado prolongado ni memoria total del proceso. Datos crudos en `comparison-performance.json` y `comparison-timers.json` junto a la galería.

**Carga gráfica en navegador:** tras limpiar caché, recarga fría del dashboard: FCP **152 ms**, LCP **152 ms** (H1), `loadEventEnd` **991,9 ms**, 4.418.948 bytes transferidos por tres recursos PNG/SVG observados y cero solicitudes fallidas. Recarga caliente del mismo perfil: FCP **140 ms**, LCP **140 ms**, `loadEventEnd` **478,8 ms**, cero bytes transferidos en esos tres recursos y 138 hits de caché registrados. `Image.decode()` posterior a la carga pasó en los siete PNG premium (0,2–24,2 ms); esas duraciones incluyen consulta de red/caché y no representan necesariamente la primera decodificación para pintar. El inventario HTTP separado conserva 12 recursos/10.726.392 bytes, 36/36 GET 200, SHA igual y cero fallos. Datos crudos en `graphic-browser-performance.json`, `graphic-image-decode.json` y `graphic-http-measurement.json`. Son métricas de Chrome headless y servidor local; no se extrapolan a móvil físico o producción.

**CI y PR:** el commit funcional y visual `18f2eb065f17807a9df1bfcaccb9b1707bfdbd45` pasó las [suites de push](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49407715700) y [PR](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49407729034), con 95/95 pruebas Node y los cuatro checks visibles en `COMPLETED/SUCCESS`. La anomalía de estado del check histórico de `e17ac2e` no aparece en ese SHA. El [PR #16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) pasó de Draft a Ready for Review y GitHub informó `MERGEABLE`. No se detectaron reglas de checks o revisiones obligatorias para `main`. Toda confirmación posterior de CI debe usar el HEAD vigente del PR; el cierre documental adicional no modifica el runtime.

## Registro histórico anterior

Corte de preparación: 14-12-2026. Rama `feature/oracle-ai-database-academy`, base `2b8f0aad2b6ce3c54424d2e9dcbc522a880d99eb`. Este registro distingue verificaciones terminadas de evidencia pendiente. No declara publicación en Pages.

**PR/CI de revisión:** [PR #16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) draft, base `main`, sin conflictos según `MERGEABLE/CLEAN`. [Run 49383924953](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49383924953), head `3b3dbb3`, SUCCESS en Node regression suites y `check`; consultar los checks del head vigente para commits posteriores.

**Actualización del cierre:** el archivo privado de respaldo original se recibió y validó antes de continuar QA. La matriz combinada de 39 capítulos × 375/768/1440 px × claro/oscuro pasó en una sesión aislada: 234 estados con ruta correcta, sin desbordamiento del documento ni IDs duplicados. Dos rutas heredadas de AI Internals mostraron un desbordamiento por un JSON sin espacios; se añadió `overflow-wrap:anywhere` al inspector y se repitieron las 234 vistas sin fallos. El cambio de CSS se sirve con `v=23`. `Next` con Enter y `Previous` con Space avanzaron y retrocedieron el timeline de Normalization. Las 95 pruebas Node pasaron de nuevo después del cambio (log externo `node-final-95.log`). Exadata Smart Scan se inspeccionó en una vista completa a 1440 px. Comparison HASH/MERGE sincronizado avanzó los dos tracks de 1 a 5, permaneció en 5 durante Pause y volvió a 1 con Reset. La captura de la pestaña Chrome devolvió un lienzo negro mediante el control disponible; la sesión aislada mostró RAG, IVF, Select AI, ML y Exadata, pero sus capturas aún no están exportadas a archivos completos. No se declara terminada la matriz fotográfica ni el MP4. El progreso original **sí quedó restaurado y verificado tras recarga**: 15/39 explorados y cero completados.

## Automatización Node y estática

95/95 archivos `tests/*.test.js` correctos, sin skips ni fallos. Incluyen las 65 suites de Master y treinta nuevas: formalización/normalización/modelado, vectores, recuperación/contexto, ML, graph, spatial, duality, hash/retención, agente/MCP, ocho áreas Database Expert, renderers e integración/catálogo. Contrastes independientes verifican resultados, aislamiento de training, reconstrucción, pruning, refresco y estados distribuidos soportados.

La infraestructura CI existente ejecuta sintaxis de todos los JS versionados y `node --test tests/*.test.js`, sin instalación de dependencias. CI remota verificada para el commit publicado `203efb890d8c93c1b4e138f4a983b4f099d78839`: [run 49381126406](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49381126406), ambos jobs SUCCESS; el job Node ejecutó sintaxis y 95/95 suites. También se preserva la [run 49320025551](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49320025551) del commit `cd878e1`, con ambos jobs SUCCESS y 95/95. El log guardado `ci-push-b7ff81e.log` muestra checkout de `b7ff81e`, 95/95 y pasos de `check` sin error. Verificar de nuevo la CI del próximo commit documental tras publicarlo. Un resultado local no se confunde con CI.

El alcance completo conserva SHA-256 `69d125d5425c1cf276547d1116366e2bfb34a62c9821e0dabd3f1385a7c8f729`. El escaneo completo de texto versionado no encontró patrones conocidos de clave privada, token GitHub, AWS access key o API key. Es una comprobación por patrones, no certificación exhaustiva de seguridad. No hay medios QA en el repositorio ni dependencias nuevas. Los 31 motores/PNG protegidos del baseline S9 no cambiaron.

## Navegación, controles y sincronización

Chrome real resolvió 205 destinos en 39 capítulos: capítulos, variantes y alias. El conteo incluye puentes y alias que comparten laboratorio; no son 205 simulaciones. Las 88 variantes Expert son nuevas; las 62 variantes Master y rutas previas se mantienen. La matriz exacta está en el JSON de QA externo.

Los 17 módulos Expert, siete Master y doce fuentes S9 pasan pausa/reanudación, pasos, Reset, velocidad, Back/Forward, salida sin autoplay, API inactiva denegada y DOM inactivo sin mutaciones. Presentation funciona en las 36 fuentes con el mismo controlador y cierra/pausa al navegar. Las seis tarjetas JOIN pasan su interacción y semántica de resultados. Los challenges se contrastaron por variante/caso durante QA; ese avance de prueba debe restaurarse al final.

Movimiento reducido nativo de Chrome: doce fuentes S9, siete Master y diecisiete Expert deshabilitan Play y conservan reconstrucción manual. No hay animaciones independientes en esa comprobación. Ocultación real de pestaña en Exadata: hidden/returned conservaron índice 8, progreso 0 y playing=false; retorno sin autoplay. La prueba física de visibilidad se documenta como representativa; el coordinador común y sus pruebas cubren el resto.

Los valores actuales de Inspector se comprobaron expresamente en Duality y GoldenGate. El parche de Inspector está cubierto por Node y recibe valores del contenedor actual, sin volver al dataset inicial ni mezclar identidades. Las escenas usan el snapshot único durante tránsito y recepción.

## Geometría nativa

Muestreo SVG en 0/25/50/75/100 %: getTotalLength/getPointAtLength, centro, ID, ruta visible y recepción al 100 %. Expert suma 63.025 comprobaciones de estado/geometría/controles y 15.975 posiciones nativas, sin fallos ni error de centro reportado. Los detectores de cruce muestrean las rutas frente a límites de otros componentes; son pruebas acotadas, no una demostración universal de ausencia de intersecciones.

| Bloque / módulo | Comprobaciones | Posiciones | Error máximo |
| --- | ---: | ---: | ---: |
| a | 1,190 | 385 | 0 |
| b | 1,387 | 685 | 0 |
| c | 6,500 | 1,615 | 0 |
| d | 7,972 | 1,980 | 0 |
| e-duality | 1,480 | 360 | 0 |
| e-graph | 3,672 | 905 | 0 |
| e-spatial | 3,644 | 895 | 0 |
| f | 2,200 | 540 | 0 |
| g | 1,780 | 435 | 0 |
| h1 | 3,628 | 885 | 0 |
| h2 | 2,440 | 600 | 0 |
| h3 | 5,524 | 1,365 | 0 |
| h4 | 7,708 | 1,905 | 0 |
| h5 | 5,164 | 1,275 | 0 |
| h6 | 3,232 | 795 | 0 |
| h7 | 1,852 | 450 | 0 |
| h8 | 3,652 | 900 | 0 |

Regresión S9 repetida: 1.414 posiciones nativas más 20 Presentation = **1.434**, error cero. Regresión Master en esta ejecución: **8.093 posiciones**, error cero; el registro histórico de Master de 8.118 se conserva como otra configuración/ejecución, no se sustituye ni suma a esta. Las cinco capturas Normalization 0/25/50/75/100 % muestran el mismo objeto sobre la ruta compartida.

Se corrigieron tres supuestos de helpers manuales: inicializar su informe de cierre; considerar cambio de índice al comprobar Resume, además del porcentaje; preparar la variante AI correcta antes de volver a su ruta. No se cambió runtime para hacer pasar esas pruebas. Los intentos fallidos del helper quedan distinguidos de errores de aplicación. El registro global de errores durante la validación final quedó vacío.

## Responsive, temas y teclado

Cada módulo Expert tuvo seis comprobaciones 375/768/1440 × claro/oscuro; A las guarda dentro de su informe principal. No se detectaron overflow del documento ni IDs duplicados en esas 102 combinaciones. El catálogo pasa otras seis combinaciones, con catorce áreas, 39 links y ocho rutas, búsqueda normalizada, detalles nativos y foco al seguir prerrequisitos.

La pasada final combinada y una comprobación nativa de teclado en Normalization se completaron en la actualización de arriba. Faltan capturas de archivo legibles por cada forma y caso, así como el resto de la revisión fotográfica. No equivalen a pruebas en dispositivos físicos ni certificación WCAG exhaustiva.

## Rendimiento medido

Chrome 159 local en macOS, viewport 1553 CSS px y devicePixelRatio observado 0,8, DevTools presente, sin throttling declarado. Son muestras breves del controlador a 1× después de una recarga y preparación local. rAF mide cadencia de callbacks; no certifica FPS pintados ni latencia de Oracle.

| Escena | Duración ms | Callbacks rAF | P95 gap ms | Máximo gap ms | Longtasks |
| --- | ---: | ---: | ---: | ---: | ---: |
| data-modeling | 3023.3 | 299 | 11.0 | 20.3 | 0 |
| vector-search-expert | 3017.8 | 295 | 10.9 | 61.1 | 0 |
| exadata-expert | 3023.2 | 297 | 10.9 | 39.9 | 0 |

Comparison de un track activo: 3.017,4 ms, 291 callbacks, P95 11,0 ms, máximo 33,3 ms y cero longtasks. No representa dos tracks simultáneos; esa muestra queda pendiente en este corte. Una reproducción funcional independiente de HASH/MERGE sincronizados sí verificó avance 1→5 en ambos, Pause estable en 5 y Reset a 1. Vista CSS de 375 px en el mismo equipo: 3.010,6 ms, 297 callbacks, P95 11,0 ms, máximo 39,3 ms y cero longtasks, sin overflow. No es un móvil físico.

Cuatro viajes Normalization → Vector → Exadata → catálogo conservaron 25.506 nodos DOM y 66 SVG al terminar cada ronda. Heap JS observado 13.195.001–15.226.752 bytes sin forzar GC. No prueba ausencia de fugas ni mide memoria GPU/proceso completo. Chrome mostró hasta 1,3 GB en su indicador tras QA acumulado; ese indicador no es un benchmark controlado ni se atribuye causalmente a una sola escena.

Se mantienen las pausas de cadencia históricas. En otra muestra B que incluía preparación/navegación se observó una longtask de 415 ms; no se presenta como Play aislado. Las muestras actuales sin longtasks no invalidan esa limitación ni garantizan comportamiento en sesiones largas.

## Recursos y evidencia

228 archivos estáticos (runtime y guía local) respondieron HTTP 200 y coinciden por SHA-256 con la rama: 12.416.348 bytes en el corte previo al cierre documental/caché. Lectura local concurrente en seis workers: 289,38 ms; **no es tiempo de carga fría de navegador o producción**. El manifiesto externo conserva tamaño/hash de cada archivo. Cambios documentales posteriores no se atribuyen a ese hash de corte.

Doce recursos gráficos, 10.726.392 bytes; siete PNG, 10.711.971 bytes. PNG de 1280×720, Datafile 1024×1536 y tabla 1448×1086. Sin hashes gráficos duplicados ni rutas sin referencia. Son los recursos premium aprobados, sin nuevas imágenes o dependencias.

Evidencia externa: `/tmp/academy-expert-release/`. JSON de navegador, logs Node/estáticos, manifiesto HTTP/SHA, capturas por bloque y cinco posiciones de Normalization. Las capturas temporal/snowflake/ML y RAG iniciales son parciales y no se presentan como arquitectura completa. Pendientes: repetición de esas figuras, archivo de capturas Exadata/catálogo y MP4 de una pestaña de academia. La sesión aislada mostró la composición completa de Exadata a 1440 px, pero la captura no se guardó como archivo. El backup de progreso se exportó manualmente solo desde la pestaña local del usuario, se validó antes del QA y se restauró allí después. No se capturó otra actividad.

### Inventario visual que evita duplicar evidencias

| Área | Evidencia conservada | Falta para el cierre visual |
| --- | --- | --- |
| Normalization Visual Studio | Cinco capturas reales 0/25/50/75/100 % y QA funcional de nueve formas/etapas y nueve casos | Captura legible de cada forma y cada caso; la secuencia de cinco no sustituye esa matriz |
| AI Vector Search | Captura HNSW con composición por capas y nodos | IVF y contraste visual de la búsqueda exacta |
| RAG, Select AI y ML | RAG y regresión tienen capturas iniciales parciales | Composiciones completas de RAG, Select AI y modelos ML restantes |
| Property Graph, Spatial y Duality | Capturas `graph-pattern`, `spatial-mbr` y `duality-reread` inspeccionadas | Ninguna recaptura obligatoria mientras sigan válidas; QA global combinada pendiente |
| Blockchain/Immutable y Agentic/MCP | `integrity-rehash` y `agentic-workflow` inspeccionadas | Ninguna recaptura obligatoria mientras sigan válidas |
| Transacciones, REDO, Partitioning, MV, Data Guard, GoldenGate y RAC | Una captura completa inspeccionada por laboratorio | Ninguna recaptura obligatoria mientras sigan válidas |
| Exadata y catálogo final | Exadata inspeccionado en DOM, cinco conductos; catálogo probado en seis vistas | Capturas completas de ambos |
| Temporal y Snowflake | Capturas iniciales parciales | Capturas completas |

Las comprobaciones de modelos, controles y geometría documentadas arriba son independientes de esta matriz de capturas. Ninguna de las imágenes pendientes se marca como obtenida hasta verla en el navegador real y revisar su encuadre.

## Recuperación del progreso antes del QA restante

El respaldo manual original permanece en `sessionStorage['expert-qa-storage-backup']` de la pestaña local `http://127.0.0.1:8765/`. No lo crea el runtime ni `tests/browser-expert-final-qa.js`; este helper excluye expresamente la clave de su JSON de evidencias. El usuario exportó el valor literal de **esa sola clave** a `~/Downloads/academy-expert-original-progress-backup.json`. Se validó sin imprimir sus valores y se copió, con los mismos bytes, a `/tmp/academy-expert-release/original-progress-backup.json`. Son archivos privados fuera de Git: 983 bytes, SHA-256 `ba7f141f6f59d6d884503b5de92acbd6b5b4a34b59fd72207d292833883f2719`.

El archivo es un objeto JSON de cuatro pares clave/valor literales, todos string. Contiene exactamente `oracle-sql-academy.joins.progress.v1`, `oracle-sql-academy.challenges.v1`, `oracle-sql-academy.ai-internals.progress.v1` y `oracle-sql-academy.theme.v2`. Los tres primeros valores son JSON serializado; el cuarto es el modo de tema. Se comprobaron las formas, unicidad de arrays, subconjunto de completados, actividades y scores numéricos. Conteos originales: JOINs 14 visitados, cero completados y dos claves de actividades; challenges uno iniciado, uno completado y un score; AI Internals cinco visitados y cinco completados. `goldengate-expert` no está en el respaldo, pero la exploración manual posterior se observó en Chrome y debe añadirse solo a `visited` durante la restauración.

El runtime guarda progreso en `localStorage` con tres claves: `oracle-sql-academy.joins.progress.v1` (`visited`, `completed`, `activities` por capítulo), `oracle-sql-academy.challenges.v1` (`started`, `completed`, `scores`) y `oracle-sql-academy.ai-internals.progress.v1` (`visited`, `completed`). `oracle-sql-academy.theme.v2` y la clave heredada `theme.v1` son preferencias visuales, no progreso. Los helpers históricos de QA respaldan pares clave/valor literales y restauran las claves de la academia; no demuestran por sí solos el esquema del respaldo manual actual.

Master y Expert usan la misma clave `joins.progress.v1`: `assets/portal.js` filtra identificadores contra el RunBook vigente y conserva las actividades de capítulos válidos; `ui/learning-catalog.js` deriva los ocho Learning Paths de esos mismos `visited`/`completed`. Los capítulos Master preservados son compatibles con Expert en ese contrato. Las claves y las formas de este respaldo concreto coinciden con el runtime Expert. El usuario ejecutó la restauración limitada a esas cuatro claves en Chrome después de comprobar el SHA-256; la consola devolvió `restaurado: true`, `respaldoIntacto: true`, 15 visitados y cero completados. Tras recargar la pestaña local, el dashboard mostró **15 de 39 capítulos explorados · 0 completados (38 %)**. La lectura en UI verifica el agregado de JOIN/progreso; el detalle de challenges y AI Internals se verificó por lectura inmediata de los cuatro valores tras la escritura, no con una navegación adicional que alterase el progreso.

Secuencia ejecutada: la pestaña se comprobó en `http://127.0.0.1:8765/`; el valor de `sessionStorage` coincidió con el SHA-256 anterior y el formato esperado; se guardó el estado QA anterior en `sessionStorage['expert-qa-pre-restore']`; se escribieron y releían las cuatro claves originales en `localStorage`, con `goldengate-expert` añadido únicamente a `visited`; la promesa confirmó que el respaldo seguía intacto. La recarga y el dashboard verificaron el agregado 15/39, cero completados. No se eliminaron claves ajenas ni el respaldo.

## Límites de interpretación

SQL revisado contra referencias aplicables, sin instancia Oracle. No se certifican internals físicos, planes observados, disponibilidad comercial universal, producción AI/MCP o seguridad real. Sin móvil físico, auditoría WCAG exhaustiva o garantía offline fría. Ver EXPERT_RELEASE_MODELS.md. El progreso original se restauró y el respaldo privado permanece disponible; no hay que volver a ejecutar QA que modifique ese estado sin un nuevo resguardo.
