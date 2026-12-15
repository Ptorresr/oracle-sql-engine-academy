# Session Handoff — Oracle SQL & AI Database Engine Academy

## Multilingual Edition — avance parcial, 14-12-2026

Se verificó `main=origin/main=e9cc94be8900b2e96640dbd1a479a0699cbb5523` y se creó `feature/multilingual-academy`, sin modificar la aplicación pública. La solicitud íntegra está en `docs/MULTILINGUAL_EDITION_SCOPE.md`. Se añadieron núcleo i18n, diccionarios locales de shell/catálogo/capítulos/primeros controles de normalización, glosario técnico, selector ES/EN/PT-BR y reporte `node scripts/i18n-report.js`. Se actualizaron README, roadmap, contexto, arquitectura y guía de agentes; detalles en `docs/MULTILINGUAL_EDITION_IMPLEMENTATION.md`.

La QA local aislada en `http://127.0.0.1:8766/` comprobó cambio inmediato ES/EN/PT-BR, `lang`, tema conservado y selector en ancho móvil. En Normalization Visual Studio se avanzó el timeline, se ejecutó Play/Pause y se cambió a PT-BR: escenario `commercial`, velocidad 1×, índice avanzado y estado pausado permanecieron. El selector portugués se amplió tras detectar recorte en 338 px; falta volver a verificar esa corrección. El progreso original de Chrome no se utilizó.

**No está listo para publicar:** el reporte de metadatos encontró 538 cadenas candidatas y 440 sin mapeo; además faltan textos dinámicos, narrativas de formas y casos, laboratorios, SVG y QA visual 702. Pasaron 97/97 pruebas Node locales (95 existentes y dos nuevas de i18n); `git diff --check` y los checks estáticos del entrypoint también pasaron. La cobertura i18n aún no satisface la especificación. No convertir un PR de esta rama en Ready ni pedir merge hasta completar y validar el alcance. Siguiente actividad: traducir las cadenas pendientes con revisión técnica, cerrar el reporte, validar los 39 capítulos/temas/anchos y descarga SQL, medir rendimiento, ejecutar CI y preparar la auditoría final.

## Publicación definitiva Expert A–I — 14-12-2026

El [PR #16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) está `MERGED` por Squash and Merge en `9d88c57c9a5d7a4ee2a56f8e548862812f7f5b0d`; `feature/oracle-ai-database-academy` se conservó. Antes del merge, el HEAD aprobado `77ebeebd61e2802b5fd1143ade8377238ebfea83` tenía cuatro checks `SUCCESS`, sin conflictos ni revisiones obligatorias. `main` local se sincronizó con origin por fast-forward, 95/95 Node pasó después del merge y la [CI de main](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49415235873) concluyó `SUCCESS`. [Pages](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49415233043) desplegó el squash commit.

La [versión pública](https://ptorresr.github.io/oracle-sql-engine-academy/#dashboard) se recorrió en el navegador aislado de Codex: 39/39 rutas con capítulo activo y contenido propio, 14 áreas, ocho Learning Paths, Normalization con nueve formas y casos, experiencias Expert A–I, controles Play/Pause/Reset, Inspector y Presentation. Cuatro archivos públicos coincidieron byte a byte con `main`. Se guardaron cuatro capturas JPEG públicas en `/Users/pedrotor/Documents/CODEX/oracle-ai-database-academy-evidence/2026-12-14/`. El dashboard público quedó abierto sin Play activo; el perfil aislado muestra 39/39 visitados y no es el progreso original. El control «Descargar .sql» y SQL se mostraron, pero el navegador de control agotó su sesión al intentar verificar la transferencia efectiva del archivo.

El progreso original de Chrome, previamente verificado en 15/39 explorados y cero completados, no se tocó en este QA. El respaldo y su copia privada conservan SHA-256 `ba7f141f6f59d6d884503b5de92acbd6b5b4a34b59fd72207d292833883f2719`. Se mantienen móvil físico, WCAG exhaustiva, memoria prolongada, arranque frío offline, pausas ocasionales de cadencia, alcance educativo de los modelos y galería HTML sin inspección visual. [Auditoría](docs/EXPERT_RELEASE_PUBLICATION_AUDIT.md#publicación-verificada--14-12-2026) y [validación](docs/EXPERT_RELEASE_VALIDATION.md#verificación-posterior-al-merge-y-pública--14-12-2026). Las secciones siguientes son registros previos al merge.

## Cierre visual Expert previo al merge — 14-12-2026

Rama `feature/oracle-ai-database-academy`, PR [#16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) **Ready for Review** y `MERGEABLE`. A–I completos: 39 capítulos, 14 áreas, ocho Learning Paths, 17 módulos Expert y 88 variantes nuevas. El commit funcional/visual `18f2eb065f17807a9df1bfcaccb9b1707bfdbd45` pasó CI push/PR con 95/95 suites y cuatro checks visibles `COMPLETED/SUCCESS`. Main/Pages intactos. No hacer merge. El check PR histórico `151991443447` de `e17ac2e` mostró `IN_PROGRESS` y `SUCCESS` a la vez; consultar los checks del HEAD vigente tras el cierre documental.

Progreso original de Chrome: 15/39 explorados, cero completados, backup privado y copia temporal de 983 bytes con SHA-256 `ba7f141f6f59d6d884503b5de92acbd6b5b4a34b59fd72207d292833883f2719`. El QA final usó Chrome headless con `--user-data-dir=/tmp/academy-expert-release/isolated-chrome` y CDP local 9223, sin tocar almacenamiento original. Cerrar esa instancia al terminar. No versionar respaldo o perfil.

Evidencia persistente fuera del repo en `/Users/pedrotor/Documents/CODEX/oracle-ai-database-academy-evidence/2026-12-14/`: galería HTML/manifest de 105 PNG en 18 grupos (nueve formas, nueve casos con contexto/análisis/validación/SQL/escenas y composiciones Expert), MP4 H.264 16 s/80 frames/1280×720 sin audio, JSON de Comparison y carga gráfica. Galería y hashes/217 enlaces locales verificados; su render HTML `file://` quedó sin inspección por restricción del control. Fotogramas MP4 representativos inspeccionados y `ffprobe` correcto. Ningún medio entra en Git ni se transmite externamente.

Comparison dual: 6.528 ms/350 rAF, mediana 16,7 ms, p95 16,8 ms, p99 33,35 ms, longtask 55 ms; Pause estable, Reset 1/18 y 1/16, tres ciclos sin crecimiento de DOM/temporizadores/listeners nuevos observados. Gráficos dashboard frío/caliente: FCP/LCP 152/152 frente a 140/140 ms, load 991,9/478,8 ms, cero fallos; siete PNG decodificados después de carga. Dos reglas CSS corrigen contraste de preguntas/veredictos de Normalization en tema claro, runtime cache v25. Chrome calculó `rgb(226,245,255)`; 95/95 suites Node después del cambio. Detalles y limitaciones en `docs/EXPERT_RELEASE_VALIDATION.md`; auditoría en `docs/EXPERT_RELEASE_PUBLICATION_AUDIT.md`.

El cierre documental actualiza el dictamen de validación, auditoría, checkpoint e inventario. El cambio de Draft a Ready ya se completó; la CI del HEAD vigente se comprueba en el PR y los detalles del último commit se consignan en su descripción. La revisión humana y autorización explícita siguen siendo condiciones para el merge. Límites históricos: móvil físico, WCAG exhaustiva, memoria prolongada y arranque frío offline.

## Cierre Expert — 14-12-2026, progreso restaurado

**GitHub:** [PR consolidado #16](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/16) abierto como draft hacia `main`, `MERGEABLE/CLEAN`, sin merge. El head `3b3dbb3` tuvo [CI 49383924953](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49383924953) SUCCESS en Node regression suites y `check`. La rama local y remota estaban sincronizadas en ese corte; consultar los checks del head vigente en el PR para cualquier commit posterior. Pages conserva Master. No convertir el PR en Ready ni recomendar merge con las evidencias pendientes descritas abajo.

El usuario entregó `~/Downloads/academy-expert-original-progress-backup.json`; se validaron 983 bytes, SHA-256 `ba7f141f6f59d6d884503b5de92acbd6b5b4a34b59fd72207d292833883f2719`, cuatro claves literales y estructuras de progreso/tema. Copia idéntica privada en `/tmp/academy-expert-release/original-progress-backup.json`. No versionar ni imprimir valores. El usuario ejecutó en la pestaña local de Chrome la restauración limitada a esas cuatro claves con comprobación SHA-256 y lectura posterior inmediata. La promesa devolvió `restaurado: true`, `respaldoIntacto: true`, `visitados: 15`, `completados: 0`. Los 15 incluyen `goldengate-expert`, visitado manualmente después del respaldo original. Tras recargar, el dashboard mostró **15/39 explorados y cero completados** (38 %). La pestaña quedó abierta en el dashboard. El respaldo original sigue intacto en `sessionStorage['expert-qa-storage-backup']`.

QA adicional en navegador aislado: matriz combinada 39 capítulos × 375/768/1440 px × claro/oscuro, 234/234 rutas sin overflow ni IDs repetidos tras corregir el JSON largo del inspector AI Internals. Se cambió `assets/oracle-ai-internals.css` (partición del texto) y se actualizó caché a v23 en `assets/portal.js` e `index.html`. Enter/Space avanzaron/retrocedieron Normalization; nueve casos y formas abrieron escenarios correctos; diagramas propios de RAG, IVF, Select AI, ML y Exadata observados. En Exadata se inspeccionó la composición completa de la variante Smart Scan a 1440 px. Comparison sincronizado HASH/MERGE avanzó ambos tracks de 1 a 5, conservó ambos en 5 durante Pause y volvió ambos a 1 con Reset; falta la medición de cadencia de dos tracks. 95/95 Node otra vez, log en `/tmp/academy-expert-release/node-final-95.log`. `git fetch origin` se completó con acceso de red autorizado: `origin/main` ancestro y remoto Expert sincronizado. El commit `203efb8` se publicó y [CI 49381126406](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49381126406) terminó SUCCESS en sus dos jobs. Faltan capturas completas archivadas, carga/decodificación gráfica medida y MP4. No declarar READY ni recomendar merge antes de cerrar esas evidencias.

Las secciones siguientes son el checkpoint anterior y registros históricos; sus frases sobre backup sin recibir y DNS persistente ya fueron superadas por esta actualización.

Rama `feature/oracle-ai-database-academy`, HEAD `b7ff81e`; A–I implementados, 39 capítulos, 14 áreas, ocho Learning Paths, 95/95 pruebas locales. La rama visual antigua no tiene mejoras de Pipeline pendientes de trasladar. El log guardado `ci-push-b7ff81e.log` confirma checkout de `b7ff81e`, 95/95 Node y pasos del job `check` sin error; una consulta nueva a GitHub no fue posible por DNS (`git fetch origin`: `Could not resolve host: github.com`). No atribuir estado remoto nuevo ni CI a futuros commits hasta verificarlo.

**Bloqueo de QA:** el respaldo manual original está en `sessionStorage['expert-qa-storage-backup']` de la pestaña Chrome local. El control DOM no puede leer esa API. Se solicitó al usuario exportar **solo esa clave** a un archivo privado; aún no se ha recibido ni validado. No navegar, ejecutar helpers de QA ni modificar `localStorage` antes de inspeccionarlo. El runtime usa `oracle-sql-academy.joins.progress.v1`, `oracle-sql-academy.challenges.v1` y `oracle-sql-academy.ai-internals.progress.v1`; el esquema del respaldo manual no existe en código. Procedimiento y compatibilidad Master/Expert en [validación](docs/EXPERT_RELEASE_VALIDATION.md#recuperación-del-progreso-antes-del-qa-restante). No restauración comprobada todavía.

Las evidencias finales pendientes siguen siendo la matriz combinada 39 capítulos × tres anchuras × dos temas, teclado nativo, Comparison dos tracks, cargas gráficas, capturas completas de las composiciones aún parciales, Exadata/catálogo y MP4. Las cinco capturas de Normalization y capturas por bloque ya válidas se conservan; no repetir su auditoría. Actualizar documentación e inventario, crear commit documental, publicar rama/PR solo tras cierre verificable, comprobar CI de ese head y no ejecutar merge, tocar main ni Pages.

## Checkpoint actual — implementación y CI completas; cierre de navegador pendiente

14-12-2026. Rama `feature/oracle-ai-database-academy` publicada, sin force push. Commit funcional/integral `cd878e1e32ffbe52ebe286629e213bfeb004398e`. CI [49320025551](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49320025551) SUCCESS: dos jobs, sintaxis y 95/95 archivos Node con Node 24.22.3. Árbol limpio antes de esta actualización documental. Main/origin/main siguen en `2b8f0aa`; Pages confirmado como legacy/main, sin Expert desplegado. No hay PR Expert ni merge.

A–I completos, 39 capítulos, 17 módulos, 88 variantes, 14 áreas/8 Learning Paths. 205 destinos/36 Presentation; 63.025 checks Expert/15.975 posiciones; Master8.093 y S9 1.434, error cero. Inventario145 archivos, recursos228 HTTP/SHA correctos, doce gráficos premium sin cambios. Auditoría en curso: no emitir READY ni crear PR parcial antes de cerrar las acciones pendientes descritas abajo.

Impedimento actual de entorno: Chrome pasó a otra actividad del usuario. Se respetó su uso y el browser host aislado no está disponible. Hay una pregunta asíncrona pendiente sobre cuándo retomar solo la pestaña local. No hubo captura activa, audio, micrófono o cámara. No se generó MP4. Si el usuario responde que sigas/que está disponible, reconsultar URL y continuar desde aquí; no pedir otra aprobación por bloque ni volver a solicitar alcance.

**Primero al recuperar la pestaña:** exportar a `/tmp/academy-expert-release/` una copia privada del backup `sessionStorage['expert-qa-storage-backup']` y conservarlo hasta restaurar al terminar QA. El QA modificó el progreso local; el original sigue en esa sesión y NO está en los JSON de evidencia. Preservar además la exploración manual observada de GoldenGate, sin atribuir challenges del QA al usuario. No dejar esos avances de prueba como progreso final. No cerrar la pestaña antes de recuperar/restaurar su backup.

Después: cargar no-store `tests/browser-expert-final-qa.js`; ejecutar chapterViewports(), comparisonMeasure() y graphicLoads(). Terminar teclado nativo, capturas Exadata/catálogo/ML/RAG/temporal/Snowflake y MP4 solo de academia, liberar tracks. Los bloques ya tienen responsive individual y geometría; esta pasada amplía/cierra evidencia, no requiere implementar módulos nuevos. Leer EXPERT_RELEASE_VALIDATION.md y PUBLICATION_AUDIT para no atribuir pruebas pendientes.

Exportaciones actuales: `/tmp/academy-expert-release/browser-validation.json` (53 claves) y `browser-validation-final.json` (58 claves); CI logs, estático, secretos y manifiesto de recursos también ahí. Capturas iniciales temporal/Snowflake/ML/RAG parciales están identificadas como tales. Todas fuera de Git. Versión de carga final v22; navegar con recarga y verificarla antes de capturas para no mostrar metadatos viejos de caché.

Al cerrar navegador: restaurar progreso y recargar aplicación; dejarla abierta pausada1×, preferentemente Normalization Studio. Actualizar auditoría/validación/inventario/contexto/roadmap/handoff, ejecutar diff/estático si hubo código, commit incremental y push sin force. Crear PR consolidado hacia main, registrar CI real de su head y no hacer merge. No rebajar alcance ni simular evidencias. Los apartados siguientes son históricos.


## Checkpoint de cierre A–I — 14-12-2026

Implementación A–I completa localmente en `feature/oracle-ai-database-academy`. Base `origin/main` verificada por fetch: `2b8f0aad2b6ce3c54424d2e9dcbc522a880d99eb`, también merge-base. Preservados los commits iniciales y todos los checkpoints. Últimos funcionales: `93d0985` (I, catálogo/rutas) y `cb51465` (legibilidad). 39 capítulos, 17 módulos Expert, 88 variantes nuevas, catorce áreas y ocho Learning Paths; no quedan bloques funcionales por implementar.

95/95 archivos Node pasan. QA Chrome: 205 destinos, 36 fuentes Presentation, 17 Expert +7 Master +12 S9 con controles/ciclo de vida; seis JOIN; reduced motion nativo en las 36 fuentes. Expert por bloque: 63.025 checks/15.975 posiciones/error cero. Regresión Master actual: 8.093 posiciones/error cero. S9 repetido: 1.414+20=1.434/error cero, evidencia preservada. Se corrigieron tres supuestos de helpers manuales, sin tocar runtime para aprobar pruebas. Inspector actual y geometría compartida comprobados.

Catálogo seis viewports/temas correcto; 102 vistas Expert por bloque correctas. Ocultación real de Exadata conserva índice/progreso y vuelve pausada. Sesión fresca: muestras de 3 s de Normalization/Vector/Exadata y Comparison de un track; datos exactos en EXPERT_RELEASE_VALIDATION.md. Cuatro rondas de navegación estabilizan DOM/SVG, sin certificar fugas. Muestra 375 px en escritorio, no móvil físico. Mantener cadencia, memoria alta, WCAG/offline y demás límites.

Recursos: 228 HTTP 200/SHA coincidente en el corte local, doce gráficos/10.726.392 bytes sin duplicados ni activos huérfanos. Secretos por patrones completos sin indicadores; scope SHA intacto; sin medios QA/dependencias. Versiones de JS/CSS unificadas en v22 para evitar mezcla de cachés. Inventario completo: 145 archivos en este corte; regenerar al finalizar para reflejar tamaños/documentos finales.

Pendiente de cierre: validación combinada de los 39 capítulos a 375/768/1440 × claro/oscuro; teclado nativo final; Comparison con dos tracks medido; cargas/decodificación gráficas; capturas completas pendientes y MP4 real; restaurar progreso; CI remota y PR consolidado. La auditoría todavía está en curso, sin dictamen final. Documentación principal/modelos ya consolidada; actualizar resultados y estado final al terminar.

Chrome pasó a otra actividad del usuario durante captura de Exadata. Se dejó intacta; no hay grabación activa ni permisos de captura concedidos. Pregunta asíncrona pendiente sobre disponibilidad de la pestaña local. NO operar Chrome mientras no esté disponible; continuar Git/CI/documentación independientes. No se ha generado MP4. `/tmp/academy-expert-release/browser-validation-final.json` contiene 58 claves de evidencia; el backup de progreso original sigue en sessionStorage `expert-qa-storage-backup`, excluido de la exportación. Restaurar solo al acabar QA y conservar exploración manual observada de GoldenGate, sin marcar challenges de QA como del usuario.

Próxima acción independiente: comprobar estático final, guardar checkpoint y publicar la rama para ejecutar CI; no abrir un PR parcial ni hacer merge. Cuando vuelva a estar disponible Chrome, cargar `tests/browser-expert-final-qa.js` no-store: nuevas funciones chapterViewports(), comparisonMeasure(), graphicLoads(). Capturas nativas desde DevTools, MP4 solo pestaña Academy/sin audio/externos; liberar tracks al terminar. Después auditoría final, commit de cierre y PR consolidado. Aplicación pública sigue Master, no Expert. Usuario autorizó commits incrementales, push y PR; merge requiere autorización final. Los apartados siguientes son históricos.


## A–I — integración local completa; validación final en curso (14-12-2026)

Los bloques A–H están guardados en commits incrementales hasta `ac21c4f`. El bloque I añade catorce áreas que incluyen exactamente una vez los 39 capítulos y ocho Learning Paths con nivel, objetivos, prerrequisitos y progreso derivado del almacenamiento existente. Explorar no equivale a completar actividades. La búsqueda contempla «normalización» en español; todos los enlaces reutilizan rutas existentes.

95/95 archivos de pruebas Node correctos. En Chrome: 205 rutas resueltas en 39 capítulos; seis vistas del catálogo (375/768/1440 × claro/oscuro), sin overflow ni IDs duplicados; búsqueda y foco de prerrequisitos correctos. Los 17 módulos Expert pasan Pause/Resume, salida de contexto sin mutaciones DOM, Back/Forward, pasos, Reset, velocidad y Presentation con el mismo controlador. Hay 36 fuentes Presentation registradas al cargar todo. Regresión Master: siete controles/ciclo de vida y siete Presentation correctos; 8.093 posiciones con error cero en esta ejecución. Regresión S9 en curso.

Se revisó la legibilidad de textos nuevos; solo cambian lecciones, descripciones y mensajes humanos, no resultados, IDs ni algoritmos. Las 95 pruebas pasan tras esa revisión. No hay dependencias ni recursos binarios nuevos. El público sigue en Master; todavía no se ha publicado la rama Expert ni abierto su PR.

Siguiente paso: completar QA global de S9, reduced motion nativo, visibilidad real, teclado, rendimiento medido, capturas/MP4 y exportación de evidencias. Después actualizar documentación, inventario y auditoría; fetch origin/main, validaciones finales, commit, push y PR consolidado sin merge. El usuario autorizó continuar sin aprobaciones intermedias. No detenerse con una entrega parcial.

El backup original de progreso está en sessionStorage `expert-qa-storage-backup`: exportarlo y restaurarlo al terminar QA, conservando la exploración manual observada de GoldenGate, sin atribuir challenges del QA al usuario. Los medios van fuera del repositorio en `/tmp/academy-expert-release/`. El indicador de Chrome llegó a 1,3 GB tras montar todos los módulos y ejecutar QA; no es una medición controlada ni demuestra una fuga. Medir una sesión fresca y conservar las limitaciones históricas. Los checkpoints siguientes son históricos y no describen el estado vigente.


## A–H — implementados localmente; I e integración final pendientes (vigente)

H.5/H.6 guardados en98209e2,H.3/H.4en1ffd155,H.1/H.2en06c2d75,G17e3ddd,F59dce45. H.7capítulo38rac-expert:dosinstancias,base compartida,CR/current,GCS/GRD,GES,interconnect,almacenamientocompartido ywritebackseparado. ReutilizaDatafilePNGpremiumaprobado ypuerto calibrado;bloqueresidenteesdetalleampliado. H.8capítulo39exadata-expert:convencional/SmartScan/StorageIndex/comparación,una arquitecturafísica ytimelineúnico alternanestrategiasconmismadata/predicado/proyección. Regionesmin/maxpreexistentes;bloquescompletosvsfilasproyectadas,conteoscamposnofísicos. Sinporcentajesni tiemposinventados. Nuevohelperresuelve sentidosinversosporlamismageometría ydeclara tipos/eventos/camposcompatiblesporruta,sinmodificarmotoresS9.

93/93suiteslocales enblock-h7-h8-node.txt. Estático:293JS+2inline,221recursos presentes,31archivosprotegidosS9sin cambios,patrones sinindicadoresconocidos. ChromeH.7:1.852checks/450posiciones;H.8:3.652checks/900posiciones;error0/sincruces,controles/identidad/lifecycle. Docevistas375/768/1440×claro/oscuro sinoverflow/IDsduplicados. CapturaRACcompleta inspeccionada rac-cachefusion.png fuera delrepo. CapturaExadatapendiente:usuario comenzóanavegarmanualmenteGGmientraspreparábamoscaptura;nointerferir. ConteosrealesExadatacommerce80/key-value:conv3regiones/3bloques/24campos;smart2regiones/1omitida/2filas/4campos. No sonbytes/rendimiento. Se corrigiócolisiónanalysis.strategiesconreferenciavectorialgenérica:Exadatausa.modes;se repitióQAconéxito. TestVMnecesitónormalizarprototipos deexpected,nomodelo.

A–Hfuncionaleslocalmente,39capítulos;Ipendiente(14áreas/ochoLearningPaths,validaciónintegral/CI/auditoría/evidencias/pushPRconsolidado,sinmerge). Público sigueMaster22,noExpertpush/PR. SiguienteI:catálogoagrupado por14áreas(39capítulos),ochoLearningPathsconprerrequisitos/nivel/objetivos/progresoderivadodelasclavesexistentes. Noagregartimeline,backend oconexiones. Preservarrecursos/diseñosaprobados yprogreso. DespuésQAglobal(legacy+17Expert),Presentation/Inspector/reduced/teclado/BackForward/visibility/performance/MP4,docs/inventario/secretos/CI.

UsuarioestárevisandoChrome:sedejólatablaGGabierta,sinrequestdetakeoverformal. AlretomarCUAreconsultarestadoantesdeactuar;nopelearconinteracciónmanual. BackuporiginaldelprogresoensessionStorageexpert-qa-storage-backup:restauraralfinalQA;preservarademáslarevisiónmanualobservadaGGcomoexplorada(noinventarchallenges). No borrarbackupantesdeexportar/resolverestecruce. IndicadorChromeHighmemoryusage830MBobservado,medicióncontroladapendiente;nocertificarfugasoincrementoscausales. Servidor8765activo. AlcancecompletoEXPERT_RELEASE_SCOPE.md,sinpediraprobacionesporbloque. Checkpointsinferioreshistóricos.

## H.5 / H.6 — integrados localmente; H.7/H.8 e I pendientes (vigente)

H.3/H.4 guardados en1ffd155;H.1/H.2en06c2d75,G17e3ddd,F59dce45. Capítulo36dataguard-expert:transporte/apply/protection/switchover/failover,tres casos. ASYNCvsSYNC/AFFIRM,fallo antesTX3,availabilitydegradada/protectiondetienenuevoscommits,lagderecepciónvsapply,switchoverbloqueadosinfrescura/enlace,failoveraíslaanterioryexponecommitsnorecibidos. RPOtemporal/RTOno medidos. Capítulo37goldengate-expert:Extract/trails/Distribution/Receiver/Replicat,targetcommit,TX2rollbackexcluida,filtroReplicat,fallos/reintentos/checkpointlocal;unidadesfiltradasvacíasnotransportandatosal target ni inventancommitdenegocio. Noexactly-onceuniversal,replicaciónreal niDBconectada.

92/92suiteslocales enblock-h5-h6-node.txt. ChromeH.5:5.164checks/1.275posiciones;H.6finalpanorámico:3.232checks/795posiciones;error0/sincruces,controles/identidad/lifecycle. Docevistas375/768/1440×claro/oscuro sin overflow/IDsduplicados. Capturas completasinspeccionadas dataguard-failover.png/goldengate-apply-error.png fuera delrepo. Inspector realR4origen97/destino90confirmaestadoactual contextual. SharedsceneahoraexponepayloaddeleventoconIDpropioantesdelallegadayscopedaliaspor sitio;laspruebasaseguranquevaloresidnopisenidentidad. No nuevotimeline. IndicadordeChromeobservadoHighmemoryusage816MBdespuésdelQAconiframes;noseatribuyecausalidadniseextrapola. Medicióncontroladapendienteglobal.

A–G yH.1–H.6funcionaleslocalmente(37capítulos). Pendientes:H.7RAC,H.8Exadata eI(catálogo14áreas/8LearningPaths/integración/auditoría/CI/evidencias/PRconsolidado). No push/PR parcial ni merge. Siguiente:RACdosinstancias,interconnect,GCS/GES,directoriodistribuido,bloqueCRvsownershipysharedstorage;Exadataescaneo/predicados/proyección/storageindexvsconvencionalconresultadosexactos,sinporcentajesinventados. Modelos/diagramasespecíficos. AlcanceíntegroEXPERT_RELEASE_SCOPE.md;sinpediraprobacionesintermedias. Backup progresooriginalensessionStorageexpert-qa-storage-backup hastaQAfinal. Servidor8765,aplicaciónGoldenGatepausada1×. Reduced/Presentation/visibilidad/tecladoyperformanceglobalpendientes. Checkpointsinferioreshistóricos.

## H.3 / H.4 — integrados localmente; H.5–H.8 e I pendientes (vigente)

H.1/H.2 guardados en06c2d75,G en17e3ddd,F en59dce45. Capítulo34partitioning-expert:range/list/hash/composite/pruning,seisfilas,trescasos,predicadosigualdadperiodo/región/key. Distribuciónúnica ypruningporclavescontrastados exhaustivamente contra scancompleto. HASHlocalmod2≠Oracle. Capítulo35materialized-expert:initial/complete/fast/pct/lpct/rewrite/comparison;SUM/COUNTnoNULL,DMLupdate/insert/delete,deltaolog/recomputaciónfísica/lógica,gate decapacidades yfreshness. Requisitomissingrechazarefresco yfallbackbase;rewritepuedeusarunalcancefresco,sinmezclaparcial nioptimizadorreal. SQLLPCT26aiconCREATE LOGICAL PARTITION TRACKING yREFRESH L,revisadooficialmente,noejecutado.

91/91suiteslocales enblock-h3-h4-node.txt. 279JS+2inlineválidos,209recursos presentes,31archivosS9protegidos sin cambios,patrones sin indicadores conocidos. ChromeH.3:5.524checks/1.365posiciones;H.4finaltrascompactarencuadre:7.708checks/1.905posiciones;amboserror0/sincruces. Controles/identidad/ciclo devida y12vistas375/768/1440×claro/oscuro,sinoverflow/IDsduplicados. Capturas reales completasinspeccionadas partitioning-composite.png ymaterialized-lpct.png fuera delrepo. HelperQAmanual incorpora responsive(),no runtime. UnintentodeQAusócopiaencachéantigua sinresponsive;se cargóno-store yrepitiócorrectamente. No erroredelaaplicación. Reduced/Presentation/visibilidad se repiten globalmente.

Siguiente:H.5DataGuard,H.6GoldenGate,H.7RAC,H.8Exadata (modelos/arquitecturasdistintas),despuésI14áreas/8LearningPaths/validaciónintegral/CI/evidencias/pushPRsinmerge. A–G yH.1–H.4funcionaleslocalmente(35capítulos);públicosigueMaster22. Sinpush/PRExpert. Backup progresooriginal ensessionStorageexpert-qa-storage-backup hasta cierreQA. Servidor8765,aplicaciónpausada1×. AlcanceíntegroEXPERT_RELEASE_SCOPE.md;no pediraprobacionesniespecificacionesdenuevo. Checkpointsinferioreshistóricos.

## H.1 / H.2 — integrados localmente; H.3–H.8 e I pendientes (vigente)

G guardado en17e3ddd. Capítulos32transactions-expert(7variantes:COMMIT,ROLLBACK,SAVEPOINT,MVCC,locks,deadlock,latch/mutexconceptual) y33redo-expert(COMMIT,checkpoint,recovery),tres datasets empresariales sintéticos. Modelos específicos de versiones privadas/comprometidas,UNDO,esperas,ciclo ysentencia rechazada,decisión de rollback de aplicación. REDOse persiste antes deCOMMITack/DBWR;datafile puede conservar valoranterior;DBWRpuede escribir no confirmadas;recovery reaplica ambasTXy deshaceTX2sinCOMMIT. UNDOse supone persistente enrecovery;se omiten sus escrituras físicas detalladas. SCN/LSNdiscretos,nointernals reales.

89/89 suites locales. ChromeH1:3.628checks/885posiciones;H2:2.440checks/600posiciones;amboserror0/sincruces ycontroles/identidad/ciclo devida. Doce vistas375/768/1440×claro/oscuro sin overflow/IDsduplicados. Capturas reales completas inspeccionadas transactions-deadlock.png yredo-recovery.png fuera delrepo. Reduced/Presentation/visibilidad se repiten globalmente. Sharedhelpers nuevos database-expert-core/scene/components reutilizanúnicoS.builder/controlador,rutas cacheadas;arquitecturasinteriores propias. No push/PR parcial. FaltaimplementarH.3partitioning,H.4MV(incluirLPCToficialmente documentado),H.5DG,H.6GG,H.7RAC,H.8Exadata eI14áreas/8paths/QA/CI/PRsinmerge. No pedir másaprobaciones. Backup progresooriginal sigue ensessionStorageexpert-qa-storage-backup hasta cierreQA.

## Bloque G — integrado localmente; H–I pendientes (vigente)

F guardado en59dce45. G añade capítulo31 agentic-applications-expert, tres variantes (workflow,authorization,mcp),tres casos sintéticos y guía docs/academy-agent-presenter.html. Agentes con objetivo/plan/KB/vector/SQL/validación/respuesta, errores prefijados y doble gate persona+permiso. MCP2025-11-25 local con initialize/capabilities/initialized/list/call/read/get, IDs correlacionados, errores de protocolo y herramienta diferenciados. SinLLM,red,SQLreal oMCPexterno. Skill oracle-ai-agents aplicada solo en patrones compatibles; no beacon/telemetría,Chart.js ni cifras inventadas por restricciones superiores del usuario. Referencias oficiales contradicen APIs antiguas de la skill: se documenta DBMS_CLOUD_AI_AGENT, sin inventar CREATE_AGENT_PROFILE.

Chrome real:1.780checks/435posiciones,error0,sin cruces;9combinaciones,18challenges y controles/ciclo de vida. Seis vistas375/768/1440×claro/oscuro sin overflow ni IDsduplicados. Captura completa inspeccionada agentic-workflow.png fuera del repo. Test específico detectó y corrigió colisión entre ID interno del mensaje y JSON-RPC: messageId separado;initialized no llevaid. Repetir web tras este fix en QAglobal; geometría intacta. Nuevas pruebas exploran todas decisiones/permisos/errores y capacidades. Ver log block-g-node.txt para conteo final. G listo para checkpoint tras auditoría estática; no push/PR parcial.

H siguiente: ocho áreas aceptadas, con modelos y composiciones distintas para transacciones/REDO/particiones/MV/DataGuard/GoldenGate/RAC/Exadata. Icatálogo14áreas/8learningpaths yvalidación integral/CI/evidencias/pushPR,sinmerge. Backup progreso original permanece en sessionStorage expert-qa-storage-backup hasta terminar QA. Alcance completo enEXPERT_RELEASE_SCOPE.md. Aplicación local8765 pausada1×. Los checkpoints inferiores son históricos.

## Bloque F — integrado localmente; G–I pendientes (vigente)

A–F funcionales en la rama Expert; público sigue Master de 22 capítulos. F es capítulo30 `data-integrity-expert`, tres variantes blockchain/immutable/comparison y tres datasets sintéticos (AML, comercio, operaciones). SHA-256 propio contrastado con Nodecrypto; cadena por registro, verificación de contenido/enlaces/secuencia y ancla previa. Rehash puede restaurar integridad interna pero falla frente al ancla. Oracle usa SHA2-512/formato distinto. Retención discreta edad>16/30, días10/40; UPDATE protegido y purga educativa de expiradas con auditoría local. Comparación conserva IDs por instancia y procedencia común. Ninguna conexión, SQL real o certificación de seguridad.

85/85 archivos de pruebas pasan (`/tmp/academy-expert-release/block-f-node.txt`). Chrome real:2.200 comprobaciones,540 posiciones,error máximo0,sin cruces; nueve combinaciones,18challenges, controles, Pause/Resume, navegación libera SVG y regreso pausado. Seis vistas375/768/1440×claro/oscuro sin overflow niIDs duplicados. Ataques none/tamper/rehash y purga día40 comprobados. Inspector distingue EV-2 convencional810 de protegido800. Captura completa real inspeccionada `/tmp/academy-expert-release/integrity-rehash.png`. Reduced/Presentation/visibilidad F se repiten globalmente. Evidencias en sessionStorage expert-qa-block-f/-extra/-responsive.

Fix previo ee64c33: Inspector admite filas actuales contextualizadas por containerId; Duality muestra cantidad3 mientras respuesta anterior conserva1. No nuevo timeline. E.3 en979a74b. F listo para checkpoint; registrar hash tras commit. Sin push/PR Expert. G siguiente: agentes y MCP con mensajes locales, errores, límites y decisión humana, sin APIs. Después H ocho áreas e I catálogo14áreas/ocho learning paths y auditoría integral/CI/PR sin merge. Alcance íntegro aprobado en EXPERT_RELEASE_SCOPE.md; no pedir nuevas aprobaciones por bloque. Backup original del progreso en sessionStorage expert-qa-storage-backup: restaurar SOLO al terminar todo QA. Servidor8765; aplicación pausada1×.

Los checkpoints inferiores son registros históricos y no sustituyen este estado.

## Bloques A–E — implementación local completada; F–I pendientes (vigente)

E.3Duality es elcapítulo29`json-duality-expert`,tres rutas(read/update/policy),tres casos comerciales/pedidos1001/1002/1003,cuatro tablas canónicas,proyector,documento ygate de anotaciones. Reutiliza datos yhelpers deA; `dualityUpdate` solo añade parámetroopcionalorder=1001para conservar el comportamiento anterior. UPDATEcantidad modifica la línea identificada; la nueva lectura actualiza el mismoIDdocumental. Otroscampos/INSERT/DELETE/valoresinválidos/líneas inexistentes quedan bloqueados. Metadata/etag/concurrencia omitidos explícitamente. SQL26ai conJSON_TRANSFORM/SAVEPOINT/ROLLBACKrevisado,noejecutado.

82/82suites locales en`/tmp/academy-expert-release/block-e-duality-node.txt`,incluidas las65publicadas. ChromeE.3:1.480checks/360posiciones/error0/sin cruces,9combinaciones variante/caso,18challenges ycontroles/salida-retorno. Prueba realpedido1002/P04:tabla cambiaa5,documento leído conservaba1ytrasrelecturamuestra5;outputúnico. Se corrigió unoverflowmóvil de4pxporuntextosin espacios; repetición6vistas375/768/1440×claro/oscurotodas sin overflow niIDsduplicados. Políticaabrepor defecto nombre_cliente protegido. Captura realcompleta inspeccionada`/tmp/academy-expert-release/duality-reread.png`. QAensessionStorage`expert-qa-block-e-duality`, `...-live`, `...-responsive`. Reduced/Presentation/visibilidad deC/E ylos últimos cambios dewrapse verifican denuevoen rondaglobal.

Commitsanteriores:A c8b4ff7,B6d7f353,C60b3608,D45e42ba,Graphdfd6695,Spatiald05732d. E.3validado para checkpoint:245JS+2inline correctos,184recursos presentes,31archivosS9 protegidos sin cambios,escaneo porpatrones sin indicadores conocidos. No haypush/PRExpert ni merge. 29capítulos locales; público sigueMaster22. LosbloquesF(DataIntegrity),G(Agentic/MCP),H(8áreasDBExpert)eI(catálogo14áreas/8LearningPaths/integración/auditoría/CI/evidencias/push/PR) NOestán implementados. Próximo:FconfuentesOracle26aiverificadas antes de afirmarretención/hashing/restricciones. Leer alcance íntegro; no pedirnuevasespecificaciones niaprobaciones porbloque.

Notas decontinuidad:runtimegenérico admiteinputTables/referencetables,livesQLtablesparaDuality ydefaults porvariante. Componentes premium y motoresprevios preservados,sin dependencias niPNGnuevos. Backuporiginaldeprogresolocal ensessionStorage`expert-qa-storage-backup`:restaurar todos losoracle-sql-academykeys yeliminarbackup SOLOalfinaldetodoQA. CapturasAtemporal/Snowflake yML nodecaptureparciales debenrepetirse conviewport; no citarlas comofigurascompletas. Capturasválidas:normalization0/25/50/75/100,vector-hnsw,graph-pattern,spatial-mbr,duality-reread;RAGtransferparcial declarado. HerramientaDevToolsCaptureNodeScreenshotrecortaalgunosSVG;usarcapturaviewportconencuadreinspeccionado. Fuenteauditoríaestática`/tmp/academy-expert-release/static-audit.py`guardaresumenblock-a;outputsstdoutporbloquesconservarnombresespecíficos,sin alterarevidenciasMaster/S9.


## Bloque E.2 — Spatial integrado localmente (vigente)

Capítulo28 `spatial-expert`, cinco rutas:distancia,vecinos,contención,intersección yMBR. Tres casos locales(logística,sucursales,cobertura). MapaSVGinteractivo específico con puntos/cubos,polilíneas,rectángulos,consulta,ventanaMBRytramos recortados. Referencias viajan por conductos; geometrías delmapa se mantienen fijas. DistanciaEuclidiana/TopK,frontera explícita yclippingLiang–Barsky calculados; MBRdescarta sin medir distancia yconserva losresultados exactos. SinR-TreeOracle,geodesia niAPImapas.

80/80suites locales en`/tmp/academy-expert-release/block-e-spatial-node.txt`. Chrome:3.644checks/895posiciones/error0/sin cruces;15combinaciones variante/caso,30challenges ycontroles/salida-retorno. Seis vistas375/768/1440×claro/oscuro sin overflow niIDsduplicados. BordeZ1=[2,4.5] validado comoBOUNDARYcon0resultados; intersección oculta controles/punto irrelevantes. Captura real completa inspeccionada:`/tmp/academy-expert-release/spatial-mbr.png`. sessionStorage`expert-qa-block-e-spatial` y`expert-qa-block-e-spatial-responsive`. Reduced/Presentation/visibilidadSpatial pendientes de rondaglobal. Registrar recursoOracleJVMparaSDO_ANYINTERACTenAutonomousAIServerlesssegún26ai.

Graph guardado endfd6695,D45e42ba,C60b3608,B6d7f353,A c8b4ff7. E.2listo para checkpoint:239JS+2inline correctos,180recursos presentes,31archivosS9 protegidos sin cambios,escaneo porpatrones sin indicadores conocidos; no push/PRparcial. SiguienteE.3:ampliarDualityreutilizando helpers deA(`dualityDocument`,`dualityUpdate`) ydatos comerciales,con órdenes1001/1002/1003,mapeoPK/FK,lectura,petición de cambio,gate de permisos,cantidadpermitida/otroscamposprotegidos,relectura. `dualityDocument(rows,order)` yaadmiteorden; `dualityUpdate`fija1001 ynecesita parámetroopcionalorder=1001preservandodefaults. Renderer específico:cuatrotablas→proyector→documento, retorno porgate haciaDETALLE, sin copiar físicamenteJSON. F/G/H/I siguen pendientes. No pedir nuevamentealcance niaprobaciones porbloque. Restaurarbackuporiginaldeprogresolocal alfinaldetodoQA.


## Bloque E.1 — Property Graph integrado localmente

Capítulo27 `property-graph-expert`, tres rutas recorrido/caminos/patrón, cuatro casos sintéticos:fraude,AML,clientes,recomendaciones. Vértices/aristas/propiedades/dirección explícitos. DFS simple acotado1–3saltos con filtros de relación/peso; patrónexacto2aristas. El cursor conservaID`graph-query`, avanza/retrocede continuamente por la misma geometría, y cada resultado conserva su secuencia de aristas y vértices. SQLGRAPH_TABLE generado con formas fijas1–3saltos y filtros del caso, revisado estáticamente, no ejecutado.

78/78suites Node en `/tmp/academy-expert-release/block-e-graph-node.txt`; dos nuevas comparan contra enumeración independiente y verifican continuidad/identidad/rutas. Chrome final después de compactar composición:3.672checks/905posiciones/error0,sin cruces,12combinaciones variante/caso,24challenges ycontroles/salida-retorno. Seis vistas375/768/1440×claro/oscuro sin overflow niIDsduplicados. Captura real completa deldiagrama inspeccionada:`/tmp/academy-expert-release/graph-pattern.png`. QAen sessionStorage `expert-qa-block-e-graph` y `expert-qa-block-e-graph-responsive`. Falta reduced/Presentation/visibilidad deGraphen la ronda global.

D guardado45e42ba. E.1listo para checkpoint:233JS+2inline válidos,recursos presentes,31archivosS9 protegidos sin cambios y escaneo sin indicadores conocidos. E.2Spatial iniciado SOLO encontent/expert-spatial-data.js ysimulation/expert-spatial-engine.js; aún no está registrado ni visible, faltan renderer,lecciones,integration ypruebas. E.3ampliaciónDuality, F/G/H/I todavía pendientes. Siguiente:Spatial con mapas cartesianos sintéticos, distancias/contención/intersección/vecinos y filtradoMBR conceptual; luego ampliar elcaso9sin duplicar motores. No publicar unPRparcial. Mantener alcance íntegro y backup deprogreso local; no pedir más aprobaciones por bloque. Se redujo elpayload repetido deML:analysis/model/current solo viajan al nodo que losdibuja; no cambia elmodelo ni timeline. Medir en auditoría global antes de atribuirle mejoras de rendimiento.


## Bloque D — implementado localmente (vigente)

Capítulo26 `machine-learning-expert`, cuatro rutas: abandono/clasificación, ventas/regresión, segmentación/k-means y transacciones/anomalías; tres contextos empresariales. Ajuste real de stump/OLS/k-means/z-scoreJS, preparación solo con training, holdout separado, métricas derivadas yNEW-1sin verdad de referencia. ModelosSVG específicos:árbol de umbral, recta/observaciones, scattercentroides y bandaμ±zσ. Flujos/recepción y controles comparten timeline,Inspector yPresentation.

76/76suites locales correctas (dos nuevas deML), log `/tmp/academy-expert-release/block-d-node.txt`. Chrome:7.972checks/1.980posiciones,error0,sin cruces; cuatro variantes×tres casos,24challenges,pasos/reset/velocidad/Pause/Resume/salida-retorno pausado. Tercer segmentoK3:cinco posiciones adicionales/error0. Presentation avanzó y pausó exactamente. Seis vistas375/768/1440×claro/oscuro,sin overflow ni IDs duplicados. Evidencia en sessionStorage `expert-qa-block-d`, `expert-qa-block-d-extra`, `expert-qa-block-d-responsive`. Nueva proyección comprobada:NEW-1no aparece al ajustar modelo y sí tras inferencia; métricas coinciden con el estado. Se corrigió wrap de tokensJSON largos. CapturaML parcial en`/tmp/academy-expert-release/ml-regression.png` (nodecaptureChrome recortó el inicio; no evidencia completa). Repetir captura global conviewport. Reduced motion/visibilidad y QAglobal pendientes.

C guardado en60b3608; A/B preservados. D validado para checkpoint:227JS+2inline correctos,172recursos locales presentes,31archivos protegidosS9 sin cambios y sin indicadores conocidos en el escaneo estático. E–I pendientes; siguienteE:PropertyGraph/Spatial y ampliaciónDuality del caso9. No push/PR parcial ni merge. Alcance íntegro enEXPERT_RELEASE_SCOPE.md. Mantener backup local del progreso para restauración al finalizarQA.


## Bloque C — integrado localmente (vigente)

Capítulo25 `generative-ai-expert`, rutas RAG/Hybrid/SelectAI, tres casos empresariales cada una. Arquitecturas diferenciadas, chunks con offset/procedencia, contexto/prompt/citas y respuesta extractiva simulada; dos ramas con filtro común y RRF verificable; cuatro candidatos SQL con validación limitada de metadatos/política/intención y evaluaciónJS. Rechazos sin resultados, sin LLM ni SQL real. Ver `docs/EXPERT_RELEASE_MODELS.md` y referencias oficiales.

74/74 suites Node locales. Chrome:6.500 comprobaciones,1.615posiciones/error0,ningún cruce por terceros, nueve combinaciones variante/escenario,18challenges, pasos/Reset/velocidad/selección/Pause/Resume/salida-retorno pausado y liberaciónSVG. Los tres candidatos incorrectos se detienen en SQL_REJECTED sin output. Seis vistas375/768/1440×claro/oscuro sin overflow niIDs duplicados. QA en sessionStorage `expert-qa-block-c`, `expert-qa-block-c-sql`, `expert-qa-block-c-responsive`; captura real de la preparación/transferencia en `/tmp/academy-expert-release/generative-rag-transfer.png` (vista parcial, no todo el canvas de1900unidades). Reduced motion/Presentation/ocultación deC pendientes de ronda global; B ya los comprobó.

A en c8b4ff7, B en6d7f353. C listo para checkpoint; D–I pendientes. No push/PR parcial, main/publicación intactos. Siguiente trabajo exacto:D, cuatro modelosML deterministas con entrenamiento/validación/inferencia y composiciones propias. Conservar backup de progreso `expert-qa-storage-backup` para restaurar al terminar toda la auditoría. No pedir nuevamente alcance ni aprobaciones intermedias.


## Bloque B — implementado localmente

Capítulo24 `vector-search-expert`, cinco rutas de embeddings/exact/HNSW/IVF/comparación, tres corpora sintéticos de ocho documentos. Tres arquitecturas específicas; capas y aristas de búsqueda, centroides/membresías, ALU de distancias, ranking y recepción. HNSW educativo con niveles fijos, k-NN simétrico y cola acotada; IVF k-means L2 determinista. Filtros, métricas, dimensiones, K y presupuestos reconstruyen un único timeline. Recall usa el mismo problema exacto; sin candidatos elegibles se declara no aplicable. SQL Oracle26ai copiable/descargable, lecciones y dos challenges por variante. No hay inferencia ni índice real.

QA Chrome real: 1.387 comprobaciones,685 posiciones/error máximo0, sin cruces por componentes con profundidad; recepción solo al100%, rutas inversas, pasos/reset, Pause/Resume, salida de contexto y reconstrucción pausada. Presentation comparte estado. Inspector resuelve el ID de nodo del grafo a su fila original. Seis combinaciones375/768/1440×claro/oscuro sin overflow ni IDs duplicados.

Optimización acotada: se liberan los árboles SVG de laboratorios Expert inactivos y del montaje Presentation al cerrar; el estado lógico sigue vivo. No se reescriben rutas inactivas sin cambios. Cuatro viajes de navegación estabilizaron DOM en25.004 nodos/68SVG; heap JS observado12,16–13,54MB sin GC forzado (no certificación de fugas ni memoriaGPU). En tránsito estable2.003,8ms:197callbacks rAF, gap máximo49,7ms y cero longtasks observadas. Un burst que incluía preparación/QA y navegación tuvo longtask415ms y gap120,7ms; no se presenta como medición aislada de Play. Entorno Chrome local, móvil físico no evaluado. Se mantienen las limitaciones históricas de cadencia/memoria.

Cinco rutas y diez challenges comprobados; reduced motion nativo/avance manual y ocultación real de pestaña correctos. Captura real HNSW inspeccionada en `/tmp/academy-expert-release/vector-hnsw.png`. Registro de evidencia en sessionStorage `expert-qa-block-b` y `expert-qa-block-b-responsive`; exportar a `/tmp/academy-expert-release/` al cerrar QA. A está en c8b4ff7. 72/72 suites Node correctas;215JS+2inline válidos,164recursos locales presentes,31archivos protegidos S9 sin cambios,escaneo de patrones sin indicadores. B listo para checkpoint de commit; C–I pendientes y no hay push/PR parcial. Siguiente implementación: C, RAG/Hybrid/SelectAI, reutilizando corpora y distancias con arquitecturas propias.

## Expert Release — Normalization Visual Studio integrado (vigente)

Leer `docs/EXPERT_RELEASE_SCOPE.md` íntegro y `docs/EXPERT_RELEASE_CHECKPOINT.md`. A–I autorizado; rama `feature/oracle-ai-database-academy`; no solicitar otra vez alcance ni aprobaciones por bloque. Base2b8f0aa; commits de identidad/núcleo preservados; `ee8d889` guarda alcance exacto.

BloqueA implementado localmente:capítulo23,20 variantes/rutas,cinco etapas,nueve formas y nueve casos,ER→relacional,clasificadorFD/cobertura/síntesis/chase,SQLdescargable,18challenges yPresentation.70/70 suites; QAChrome1.190checks/385posiciones/error0,20rutas,18challenges,6responsive-temas,reduced yvisibilidad. Detalle y límites en checkpoint. Capturas5posiciones reales en `/tmp/academy-expert-release/`; dos capturas conceptuales parciales deben repetirse al cierre. Últimos ajustes UI (Vista completa de figuras y tablas vivas) requieren revisión real antes de cerrarA. Después continuarB–I; no entregarA como releasecompleto. Sin push/PR todavía, sin merge. Backup de progreso local previo al QA en sessionStorage `expert-qa-storage-backup`: restaurarlo y eliminarlo al finalizar toda la validación; no borrar datos del usuario.


## Expert Release — alcance recuperado y persistido (11-12-2026)

El usuario proporcionó la especificación completa A–I, nueve formas/etapas y nueve casos. Está guardada íntegramente en [docs/EXPERT_RELEASE_SCOPE.md](docs/EXPERT_RELEASE_SCOPE.md); lectura obligatoria junto con el checkpoint. La falta de alcance del registro anterior está resuelta. No volver a solicitar esta información. Continuar desde `5cb8d05`, empezando por Normalization Visual Studio y luego B–I. Commits incrementales autorizados; push/PR consolidado al completar, sin merge final.


## Expert Release — checkpoint vigente (11-12-2026)

Solicitud actual autoriza implementar Complete AI, Data Modeling & Database Expert Release A–I, commits incrementales y, al completar, push/PR consolidado. **No autoriza merge.** Sustituye la instrucción histórica de no iniciar módulos del Master Release cerrado.

- Rama creada `feature/oracle-ai-database-academy`, desde main/origin/main `2b8f0aad2b6ce3c54424d2e9dcbc522a880d99eb`, base limpia verificada por fetch.
- Falta información requerida: las instrucciones A–I, formas normales aprobadas y nueve casos definidos no están en el contexto, repo ni adjuntos accesibles. Pregunta asíncrona enviada; sin respuesta al guardar este checkpoint. **No inventar alcance, formas o casos.** Los bloques A–H de Master son históricos y no sustituyen el nuevo A–I.
- Trabajo independiente implementado: identidad Oracle AI Database Academy y lema solicitado, conservando rutas/progreso; núcleo formal `simulation/relational-dependency-core.js` para cierres, claves, preservación y chase; comprobación de muestras/natural JOIN con límites explícitos. Sin interfaz de normalización aún ni carga runtime del núcleo.
- 66/66 suites, 194 JS+2 inline válidos, 148 referencias locales; 31 motores/PNG protegidos intactos. Pruebas de núcleo: 960 contrastes de descomposición binaria y 430 contraejemplos verificados. Marca: seis combinaciones responsive/temas sin overflow, reduced motion nativo y foco de teclado. Evidencias fuera de Git en `/tmp/academy-expert-release/`.
- Consultar [checkpoint](docs/EXPERT_RELEASE_CHECKPOINT.md) y [alcance formal/límites](docs/NORMALIZATION_FORMAL_CORE.md). Próximo paso dependiente: recibir el texto aprobado A–I y los nueve casos, incorporarlo como fuente de alcance y continuar sin aprobaciones por bloque. No presentar este fundamento como release completo ni publicado. Aplicación local abierta en catálogo; versión pública Master intacta.


## Master Release — cierre publicado vigente (11-12-2026)

**PUBLICADO CON CONDICIONES DOCUMENTADAS.** [PR#14](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/14) MERGED por squash `652b36f178e24680c6b57ee4120d2f60847f9203`.52 archivos integrados. Rama feature conservada; main actualizado localmente por fast-forward limpio. GitHub Pages built/success del squash; validación real en la web pública, no inferida solo del workflow.

- 65/65 suites postmerge y CI.192 JS+2 inline,148referencias locales, secretos/marcadores/diff check correctos.31motores S9/PNG protegidos sin cambios de hash.
- 22 capítulos,62 variantes nuevas,69 rutas nuevas,19 Presentation. Web pública:69 rutas,7 lifecycle/Presentation nuevos,12S9, lógica A/B, seisJOIN y28 challenges; 0errores de aplicación registrados.150 archivos runtime HTTP200 idénticos por SHA-256 al squash.
- MR-V01 resuelto con interiores semánticos derivados de snapshots; sin motores ni rutas nuevos. Geometría histórica8.118 preservada; repetición local8.093 con parámetros por defecto/error0. Capturas públicas y pruebas finales se registran en la auditoría; medios fuera de Git.
- Retención en4recorridos calientes:35.259nodos/66 SVG/listeners observados estables, fuentes detenidas. No se reprodujo fuga de DOM/listeners; no es perfil exhaustivo. Mantener pausas ocasionales, Chrome memoria alta, mediciones locales, sin móvil físico/WCAG exhaustiva/offline frío garantizado.
- Cierre documental en rama/PR independiente `feature/master-release-publication-record`, sin cambios runtime. Siguiente actividad: disfrutar/revisar la academia publicada; no iniciar módulos nuevos. Las restricciones de no merge de checkpoints inferiores fueron sustituidas por la autorización de publicación posterior.


## Revisión final/publicación Master — continuación vigente

La solicitud del11-12-2026 autoriza corregir inconsistencias importantes, integrar PR#14 por squash y verificar Pages, sin aprobación intermedia. MR-V01 corrige interiores gráficos y límites de clave conservando motores/rutas.65/65 suites;52archivos en alcance. Revalidación local:65/65,7+12lifecycle,7Presentation,28challenges,42viewport-temas,reduced nativo y0errores de aplicación. Retención estable en4recorridos;cadencia no garantizada. Merge/despliegue se registran en MASTER_RELEASE_PUBLICATION_AUDIT.md. No iniciar módulos nuevos. Esta sección y el cierre publicado posterior sustituyen las restricciones históricas de no merge de los checkpoints inferiores.


## Master Release A–H — cierre integral vigente (11-12-2026)

**Estado: implementado, READY WITH CONDITIONS para revisión en PR.** Rama `feature/academy-master-release`, base/main `b4c0ce811c32673e84ad4137411a2aef303e6c34`. Las secciones de sprints y checkpoints inferiores son registros históricos; no sustituyen este cierre.

- A–G entregados en siete commits recuperables; H consolida integración, correcciones de QA y documentación.22 capítulos,62 variantes nuevas/69 rutas nuevas,19 fuentes Presentation y21 contextos. Se preservan15 capítulos, seisJOIN, motores/PNG S9. Sin dependencias/backend/SQL/LLM reales.
- 64/64 suites locales; 191 JS+2 inline sintácticamente correctos.153 timelines/4.019 movimientos/4.851 segmentos en Node.8.118 posiciones Master nativas/error0; 1.046regresión S9+20 Presentation/error0; histórico1.434preservado por separado.
- QA real:42 viewport-temas a375/768/1440,192 muestras seguidas,28 challenges,57 navegaciones rápidas, Back/Forward, Pause/Resume/pasos/reset/velocidad/selección,19 Presentation, Inspector y seisJOIN. Reduced motion nativo y teclado/foco modal. PX/Tuning se detienen al ocultar pestaña y no reanudan.
- Auditoría:148 referencias locales válidas; 31 archivos protegidos S9/PNG intactos; 12gráficos10.726.392 bytes, no nuevos binarios. Sin secretos detectados, medios QA en Git, marcadores de merge ni llamadas runtime externas. Fetch confirmó origin/main esperado.
- Condiciones:cadencia ocasional,1longtask53 ms en Tuning/2s, Chrome indicó hasta1,1 GB tras QA completo. Mediciones locales, no móvil físico/WCAG exhaustiva/offline frío/perfil prolongado. Modelos acotados, no implementación física Oracle ni intérprete SQL general.
- Evidencia externa:`/tmp/academy-master-release/`. App local:`http://127.0.0.1:8765/#dashboard`; progreso original restaurado, pausada1×, tema claro/zoom previo80%, sin DevTools/helpers después de la revisión.
- Consultar [modelos](docs/MASTER_RELEASE_MODELS.md),[validación](docs/MASTER_RELEASE_VALIDATION.md),[auditoría](docs/MASTER_RELEASE_PUBLICATION_AUDIT.md),[registro](docs/MASTER_RELEASE_PROGRESS.md),[inventario](docs/MASTER_RELEASE_INVENTORY.md). [PR #14](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/14) abierto, rama publicada y CI del cierre funcional b6729bb: 4/4 SUCCESS con 64/64 suites. Commit documental posterior registra esta evidencia; consultar checks del último head. No hacer merge sin aprobación final; la versión pública sigue siendo S9.


## Sprint 8.7 — Database Performance Integration & Final QA

- **Fecha:** 2026-11-20
- **Rama:** `feature/database-performance-foundation`.
- **Estado:** cerrado e integrado en `main` mediante el PR #10 (**MERGED**) y el squash commit `9926ba4`. La regresión posterior confirmó 36/36 suites Node correctas.
- **Alcance:** integra capítulo 15, catálogo, rutas, progreso y Presentation Mode sobre los laboratorios existentes. No crea motores, tipos de eventos, dependencias, backend, LLM, ejecución SQL ni conexiones Oracle.

> **Nota de cierre:** las secciones 8.1–8.6 que siguen registran los estados de cada incremento antes de la integración final. Su estado histórico no sustituye el cierre consolidado de Sprint 8 en `main`.

### Trabajo realizado

- `content/runbook-chapters.js` declara el capítulo 15 `database-performance` con sus cinco rutas y actividades; `content/module-catalog.js` incorpora su tarjeta y `index.html` incorpora el contenedor semántico sin alterar capítulos 01–14.
- `assets/portal.js` centraliza la resolución de rutas, mueve una sola vez los previews nativos al capítulo, conserva sus IDs, espera la carga secuencial/idempotente y emite `academy:performance-ready`. La ruta de Diagnostics abre el puente hacia AI SQL Intelligence sin duplicar parser, analyzer ni timeline.
- Buffer Cache añade Results desde datos existentes. Buffer Cache, PGA/TEMP, Optimizer y What-If registran adaptadores completos de Presentation Mode y actividades de progreso; Diagnostics reutiliza el adaptador de Intelligence. El cambio de tema conserva el índice y reduced motion impide Play, manteniendo avance manual.
- Se corrigieron etiquetas heredadas de los previews en sus plantillas de origen: PGA/TEMP, Optimizer y What-If se presentan como laboratorios 2, 3 y 5 del capítulo 15. No se modificaron sus motores ni escenarios.
- `tests/database-performance-integration.test.js` cubre de forma estática los contratos de capítulo, rutas, señal de disponibilidad, progreso, Results, APIs de adaptadores y ausencia de nuevos tipos de eventos.

### Validación local

- Seguimiento posterior a la auditoría: `assets/portal.js` mide la barra sticky mediante `ResizeObserver`, sincroniza `--portal-sticky-offset` y corrige solo solapamientos tras el layout; `assets/portal.css` consume ese token con `scroll-margin-top`. CDP comprobó hashes directos con carga diferida, Back/Forward, encabezados visibles y ausencia de overflow a 375/768/1440 px en claro/oscuro. Reduced motion mantiene avance manual con Play deshabilitado. Evidencia temporal: `/private/tmp/oracle-sprint8-close-buffer-375-light.png`, `/private/tmp/oracle-sprint8-close-workarea-768-dark.png`, `/private/tmp/oracle-sprint8-close-optimizer-1440-light.png`, `/private/tmp/oracle-sprint8-close-whatif-1440-dark.png` y `/private/tmp/oracle-sprint8-close-buffer-375-reduced.png`.
- Preparación de cierre: 36/36 suites Node, sintaxis, recursos locales, secretos y `git diff --check` siguen correctos; la regresión de rutas 01–15 pasó a 375 px. CDP confirmó Tab/Shift+Tab y foco visible, Espacio en los cinco laboratorios, Presentation Mode mediante Espacio/flechas/Escape y reduced motion. El entorno no activa Enter ni flechas de `<select>` nativo mediante inyección CDP, por lo que ambas comprobaciones físicas de escritorio siguen pendientes y no se atribuyen a un defecto de la aplicación.
- 36/36 suites Node correctas, incluido contrato de eventos, RunBook, Presentation Mode y regresiones previas; `node --check` para módulos, `git diff --check` y sintaxis completados sin error.
- Chrome/CDP local con caché deshabilitada confirmó capítulo 15 único y cinco roots sin duplicación; rutas directas restauran foco en Buffer, Workarea, Optimizer, Diagnostics y What-If. Las cuatro interacciones y la selección de operador diagnóstico completaron las cinco actividades sin borrar el progreso anterior. Back/Forward conservó el capítulo 15 activo y restauró el foco; Espacio sobre el control Buffer Next avanzó el índice de 0 a 1 con foco visible.
- Presentation Mode registró y abrió Buffer Cache, PGA/TEMP, Optimizer, What-If e Intelligence; Play/Pause de Buffer usó su mismo estado y Escape cerró/restauró foco. Una carga nueva con reduced motion dejó Play de Presentation deshabilitado. 375/768/1440 px no mostraron overflow del documento ni errores de consola; el cambio de tema conservó el índice. Tras la carga, una interacción What-If sigue funcionando offline; el arranque frío offline no es una capacidad PWA verificada.
- Evidencia temporal no versionada: `/private/tmp/oracle-sprint87-chapter15-1440-dark-final.png`, `/private/tmp/oracle-sprint87-buffer-cache-io-375-light-final.png`, `/private/tmp/oracle-sprint87-optimizer-cardinality-768-dark-final.png`, `/private/tmp/oracle-sprint87-performance-what-if-1440-light-final.png` y `/private/tmp/oracle-sprint87-buffer-presentation-1440-final.png`.

### Límites y siguiente actividad

- CDP en macOS no modifica la opción de un `<select>` nativo con flechas y su inyección de Enter no activa el botón nativo aunque Espacio sí lo hace; las comprobaciones físicas de esas teclas siguen pendientes de un navegador de escritorio disponible. No se declara conformidad WCAG completa. El binario `--headless --screenshot` mantiene el defecto de PNG negro; las capturas válidas usan CDP `fromSurface: true`.
- Las rutas de la aplicación y recursos se validaron con un servidor estático local. No hubo solicitudes de runtime de la aplicación fuera de `127.0.0.1`; extensiones propias de Chrome no se consideran recursos de la aplicación. Sprint 8 queda cerrado; las nuevas actividades requieren una autorización de alcance independiente.

## Sprint 8.6 — Performance What-If

- **Fecha:** 2026-11-20
- **Rama:** `feature/database-performance-foundation`.
- **Estado:** implementado y validado localmente; sin commit, push, Pull Request ni merge.
- **Alcance:** preview técnico A/B fuera del RunBook. No añade capítulo 15, rutas, progreso ni registro nuevo en Presentation Mode; esas integraciones siguen reservadas para 8.7.

### Trabajo realizado

- `content/performance-scenarios.js` incorpora `whatIfModel` inmutable por escenario, con parámetros permitidos, valores iniciales, restricciones, identidad de población/resultado y reglas de comparabilidad. Retail separa selectividad/índice, Finanzas cache/workarea y Data Warehouse detecta volumen/población distinta.
- `simulation/performance-what-if-engine.js` expone `normalizeVariant`, `createTrack`, `createComparison` y `stateAt`. Compone mediante las APIs públicas de Optimizer, Buffer Cache y Workarea; cada track conserva timeline, snapshots, procedencia de métricas e identidad lógica. No agrega eventos ni campos al contrato base.
- `renderer/performance-what-if-renderer.js`, `ui/performance-what-if-lab.js`, `assets/performance-what-if-lab.css` y `assets/illustrations/performance-what-if-tech.svg` ofrecen tracks A/B, modo sincronizado/independiente, controles, cuatro vistas, Event Inspector, SQL relacionado, Tutor local, dos overlays Animated Data Flow y leyendas de limitación.
- `assets/portal.js` carga el preview local después de Buffer Cache, Workarea y Optimizer. `renderer/animated-data-flow-renderer.js` añade solo anchors/aliases para el nuevo `kind`; no altera rutas anteriores.
- Se corrigieron dos defectos confirmados durante CDP: el contenedor de tracks tenía overflow móvil por `min-width` heredado y `stateAt` no aceptaba las claves `A/B` de UI. La selección de eventos por teclado ahora restaura el foco después del re-render.

### Validación

- `tests/performance-what-if-engine.test.js` y `tests/performance-what-if-renderer.test.js` cubren determinismo, inmutabilidad, contrato de evento, independencia A/B, Reset, métricas con procedencia, NULL/duplicados declarados, cero, comparabilidad y entradas no permitidas. La regresión final pasó 35/35 suites Node; sintaxis JavaScript, recursos de raíz, `git diff --check`, marcadores de merge, firmas de secretos y llamadas externas en rutas 8.6 también pasaron.
- Chrome CDP confirmó dos tracks visibles, sincronización con ambos eventos activos resaltados, independencia, selección reversible, foco en el evento re-renderizado, SQL relacionado, Tutor, temas, 375/768/1440 sin overflow propio y `prefers-reduced-motion` con Play deshabilitado y Next manual disponible.
- Evidencia temporal no versionada: `/private/tmp/oracle-sprint86-whatif-1440.png`, `/private/tmp/oracle-sprint86-whatif-1440-dark-or-light.png`, `/private/tmp/oracle-sprint86-whatif-768.png` y `/private/tmp/oracle-sprint86-whatif-375.png`.

### Límites y siguiente actividad

- El orden del track es un recorrido de explicación entre modelos independientes, no una ejecución física/temporal de Oracle. No hay costes, tiempos, I/O real, CBO, Oracle Database, backend, LLM, servicios externos ni credenciales. Cardinalidad igual no implica equivalencia lógica.
- No iniciar Sprint 8.7 sin autorización explícita. Mantener intactos los cambios locales 8.1–8.6 y repetir la regresión completa si se alteran los contratos, cargadores, tokens o navegación.

## Sprint 8.5 — Execution Plan Diagnostics

- **Fecha:** 2026-11-20
- **Rama:** `feature/database-performance-foundation`.
- **Estado:** implementado y validado localmente; sin commit, push, Pull Request ni merge.
- **Alcance:** preview técnico local dentro de AI SQL Intelligence. No añade capítulo 15, rutas, progreso, navegación RunBook ni Presentation Mode nuevo; esos cambios siguen reservados para 8.7.

### Trabajo realizado

- Se creó `simulation/plan-diagnostics-timeline.js` con `createTimeline(plan, analysis)` y `stateAt(timeline, index)`. Usa `OraclePerformanceEventAdapter` para emitir pares inmutables `PLAN_OPERATOR_START`/`PLAN_OPERATOR_END` por cada operador ya parseado, con `operatorId`, explicación y `decisionBasis`.
- El timeline retiene el plan y analyzer originales; `stateAt` devuelve el nodo importado, evidencia disponible, cálculo de cardinalidad ya derivado y hallazgos relacionados. Las estadísticas originales no se copian como métricas ilustrativas ni se completan si faltan.
- Se estableció `MAX_PLAYBACK_NODES = 160`: un plan grande conserva todos sus nodos importados para tabla/árbol, pero limita de forma explícita la reproducción y muestra una advertencia honesta.
- Retail se corrigió a fixture `DISPLAY` estimado sin A-Rows/Starts. Finanzas sigue siendo `DISPLAY_CURSOR` con Starts > 1; Data Warehouse conserva Buffers, memoria y `TempSpc` solo en los operadores cuyo texto los contiene.
- `ui/sql-intelligence-lab.js` usa un único índice diagnóstico para tabla, árbol, SVG, Event Inspector, Results, overlay Animated Data Flow y el registro existente de Presentation Mode. Añade controles Play/Pause/Previous/Next/Reset/velocidad, sin crear una segunda reproducción ni una nueva función de Presentation.
- `renderer/sql-intelligence-renderer.js` presenta Results como evidencia importada, cálculo derivado, interpretación educativa, hallazgos y límites. `assets/portal.js` carga la fundación de rendimiento una vez antes de Intelligence para garantizar que el adaptador está disponible.

### Validación

- 33 suites Node correctas después de añadir `tests/plan-diagnostics-timeline.test.js`; sintaxis JavaScript y `git diff --check` correctos.
- El motor prueba determinismo, inmutabilidad, pasos secuenciales, eventos reversibles, DISPLAY sin observación, DISPLAY_CURSOR, Starts > 1 y = 0, E-Rows cero, valores abreviados, NULL/ausencia de métricas, operador desconocido, raíces múltiples, fila completa de plan incompleto, contenido hostil y reproducción limitada sin pérdida de nodos.
- Chrome CDP validó Retail como `DISPLAY` (4 operadores, 8 eventos, sin A-Rows), Finanzas como `DISPLAY_CURSOR` con cálculo `A-Rows/Starts`, Data Warehouse con `TempSpc` explícito al seleccionar SORT, y un plan de 163 nodos que conserva 163 filas mientras limita el recorrido. HTML/script importado no creó nodos ejecutables ni modificó `window`.
- Enter selecciona una fila del plan y sincroniza Inspector/Results/timeline; Play/Pause/Reset y 4× recorren el mismo índice. No hubo errores de consola. Las capturas `fromSurface: true` confirmaron 1440 claro/oscuro y 375/768 oscuro sin overflow; reduced motion deshabilita Play y conserva Next manual.
- Evidencia temporal no versionada: `/private/tmp/oracle-sprint85-retail-1440-light.png`, `/private/tmp/oracle-sprint85-warehouse-plan-1440-dark.png`, `/private/tmp/oracle-sprint85-warehouse-768-dark.png` y `/private/tmp/oracle-sprint85-warehouse-375-dark.png`.

### Límites y siguiente actividad

- El recorrido es una lectura diagnóstica del texto importado, no una traza temporal/física ni un diagnóstico Oracle. DISPLAY no implica estadísticas observadas; DISPLAY_CURSOR depende de sus opciones y columnas presentes. SORT/HASH no infieren TEMP y A-Time/Cost no se convierten en duración.
- No hay Oracle Database, ejecución SQL, backend, LLM, servicios externos, credenciales ni dependencia nueva. Los hallazgos, Tutor y What If son reglas locales y no recomendaciones del CBO.
- Esta condición fue superada con autorización al iniciar Sprint 8.6. Mantener los cambios locales 8.1–8.6 intactos y repetir la regresión completa si se altera el contrato de eventos, el parser o los cargadores.

## Sprint 8.4 — Optimizer & Cardinality

- **Fecha:** 2026-11-20
- **Rama:** `feature/database-performance-foundation`.
- **Estado:** implementado y validado localmente; sin commit, push, Pull Request ni merge.
- **Alcance:** preview técnico local de cardinalidad, selectividad, estadísticas declaradas, índices, distribución y alternativas educativas de acceso/JOIN. No añade capítulo 15, navegación RunBook oficial, rutas directas, progreso ni Presentation Mode; esas integraciones siguen reservadas para 8.7.

### Trabajo realizado

- `content/performance-scenarios.js` declara `optimizerModel` inmutable para Retail, Finanzas y Data Warehouse. Cada perfil define filas base, selectividad, estado de estadísticas, índice, distribución, resultado lógico, tratamiento de NULL y observación declarada opcional; los SQL, filas y bloques de origen no cambian.
- `simulation/optimizer-cardinality-engine.js` normaliza parámetros, usa `ceil(filas base × selectividad declarada)`, conserva cero, expone el redondeo y crea un timeline inmutable `CARDINALITY_ESTIMATE` → `ACCESS_PATH_SELECTED` → `TABLE_ACCESS` → `EMIT_ROW`. El estado separa estimación, observación declarada y ausencia de observación.
- Las reglas son visibles mediante `decisionBasis`: índice educativo con estadísticas no ausentes, índice disponible y selectividad `≤ 0.1`; Sort Merge educativo con estadísticas disponibles, distribución uniforme y selectividad `≥ 0.5`; Hash Join educativo en los demás casos con filas estimadas. Son hipótesis del laboratorio, no costes ni decisiones del CBO.
- `renderer/optimizer-cardinality-renderer.js`, `ui/optimizer-cardinality-lab.js`, `assets/optimizer-cardinality-lab.css` y `assets/illustrations/optimizer-cardinality-tech.svg` ofrecen Developer, Execution Plan educativo, Internals, Results, Event Inspector, SQL relacionado, tutor local, What If y Animated Data Flow sincronizados con el mismo timeline. `assets/portal.js` los carga secuencialmente después de Buffer Cache y PGA/TEMP.
- Se corrigió un defecto visual confirmado: `--oci-accent-strong` no tenía un valor de alto contraste para tema oscuro. El token central ahora usa `#f4b8ad` en oscuro, lo que corrige también los consumidores existentes sin cambiar sus motores.
- Se reconciliaron referencias desactualizadas: `origin/main` ya contiene Sprint 7 mediante `ec05173`; no queda un PR #9 pendiente en el contexto de Sprint 8.

### Validación

- 32 suites Node correctas: incluye las nuevas `tests/optimizer-cardinality-engine.test.js` y `tests/optimizer-cardinality-renderer.test.js`, además de regresión completa de HASH JOIN, Comparison, Intelligence, AI Internals, Architecture, Presentation, Buffer Cache y PGA/TEMP.
- Sintaxis correcta en los nuevos archivos y puntos de integración; `git diff --check` sin salida. Las suites cubren determinismo, inmutabilidad, redondeo, selectividad 0/1, cardinalidad cero, estadísticas disponibles/desactualizadas/ausentes, índice, distribución sesgada/uniforme, NULL, duplicados, observación ausente/declarada y compatibilidad de eventos/Animated Data Flow.
- Chrome CDP local validó selección por teclado de fila, bloque, operador, componente SVG y evento del timeline; el Inspector mantiene un único evento activo, resalta el elemento seleccionado y abre SQL relacionado con `aria-expanded`. El tutor responde con reglas locales. Play/Pause/Previous/Next/Reset y 1×/2×/4× usan el mismo timeline; el cambio de tema conserva el paso activo y no reinicia los seis eventos de Data Warehouse.
- `Page.captureScreenshot({ fromSurface: true, captureBeyondViewport: true })` produjo evidencia válida en 1440 px claro/oscuro y 375/768 px oscuro. No se detectó overflow horizontal; la grilla pasa a una columna en tablet/móvil y los controles permanecen visibles. Evidencia temporal no versionada: `/private/tmp/oracle-sprint84-optimizer-clip-1440-light.png`, `/private/tmp/oracle-sprint84-optimizer-contrast-1440-dark.png`, `/private/tmp/oracle-sprint84-optimizer-contrast-768-dark.png` y `/private/tmp/oracle-sprint84-optimizer-contrast-375-dark.png`.
- Una instancia independiente con `--force-prefers-reduced-motion=reduce` confirmó `matchMedia` activo, Play deshabilitado, navegación Next manual disponible y animación continua eliminada. Chrome no reportó errores de consola durante las interacciones verificadas.

### Límites y siguiente actividad

- El laboratorio no ejecuta SQL, no consulta Oracle, no incorpora backend, LLM, credenciales ni dependencias externas. No diagnostica planes, estadísticas, índices, costes, TEMP o rendimiento reales. La observación declarada es una fila lógica de escenario y no A-Rows.
- No se inicia Sprint 8.5 sin autorización explícita. Antes de ese incremento, mantener todos los cambios locales 8.1–8.4 y repetir la regresión completa si se modifica el contrato de eventos o los tokens centrales.

## Sprint 8.3 — PGA, Work Areas & TEMP

- **Fecha:** 2026-11-19
- **Rama:** `feature/database-performance-foundation`.
- **Estado:** implementado y validado localmente; sin commit, push, Pull Request ni merge.
- **Alcance:** preview técnico local de PGA, Work Areas & TEMP. No añade capítulo 15, navegación RunBook oficial, rutas directas, progreso ni Presentation Mode; esas integraciones siguen reservadas para 8.7.

### Trabajo realizado

- `content/performance-scenarios.js` declara un `workareaModel` inmutable por escenario: Retail inicia Optimal, Finanzas One-Pass y Data Warehouse Multi-Pass con parámetros visibles de operación, filas, unidades de fila, presupuesto y distribución.
- `simulation/workarea-temp-engine.js` normaliza HASH JOIN/SORT y aplica una fórmula local reproducible: `ceil(filas × unidades de fila × factor de operación × factor de distribución)`. La clasificación es Optimal hasta el presupuesto, One-Pass hasta el doble y Multi-Pass a partir de ahí, con cuatro pasadas temporales educativas como máximo.
- El timeline emite `WORKAREA_ALLOCATE`, `WORKAREA_PROCESS`, pares ordenados de `TEMP_WRITE`/`TEMP_READ` cuando corresponden y `WORKAREA_COMPLETE`. `workareaState` e `illustrativeMetrics` son snapshots congelados y el adaptador valida presupuesto, trabajo, pasadas y clasificación.
- `renderer/workarea-temp-renderer.js`, `ui/workarea-temp-lab.js`, `assets/workarea-temp-lab.css` y `assets/illustrations/workarea-temp-tech.svg` implementan las cuatro zonas SQL Operation, PGA / Work Area, TEMP y Results. Reutilizan el único timeline, Event Inspector, SQL relacionado, tutor local, What If y Animated Data Flow con el `kind` `workarea-temp`.
- `assets/portal.js` carga el preview y sus recursos de forma local y secuencial después de Buffer Cache. `tests/workarea-temp-engine.test.js` y `tests/workarea-temp-renderer.test.js` cubren el motor, renderer e integración estática; las suites de contrato y flujo animado cubren las extensiones compartidas.
- Se corrigió un defecto confirmado: al cambiar de escenario, los `<select>` conservaban sus primeras opciones en vez del perfil `workareaModel`. `applyScenarioDefaults()` ahora sincroniza los parámetros de escenario antes de crear el timeline y una prueba estática protege esa inicialización.

### Decisiones y límites

- Optimal, One-Pass y Multi-Pass son etiquetas de una regla educativa visible; no son políticas ni diagnósticos de Oracle. PGA/Work Area no se representa como Buffer Cache y TEMP no se infiere desde HASH JOIN ni SORT.
- Un cache hit no participa en este motor. `TEMP_WRITE` y `TEMP_READ` describen fases lógicas del modelo; no muestran bytes, segmentos, I/O, latencia, concurrencia, particiones ni administración automática/manual de workareas.
- `SPILL_TEMP` sigue intacto en `OracleHashJoinEngine`. El nuevo motor no lo emite: usa los dos eventos explícitos de lectura/escritura para no cambiar el significado del timeline histórico.
- No hay Oracle Database, SQL ejecutable, backend, LLM, credenciales, dependencias nuevas ni URLs externas de runtime. Los datos SQL, filas y bloques siguen siendo sintéticos e inmutables.

### Validación

- 30 suites Node correctas después de añadir las dos suites de Sprint 8.3; se cubren determinismo, inmutabilidad, límites, HASH JOIN/SORT, filas cero, pares TEMP balanceados, resultados, contrato y Animated Data Flow.
- Chrome CDP confirmó One-Pass (Finanzas) y Multi-Pass (Data Warehouse) con el mismo timeline para Previous/Next/Play/Pause/Reset y velocidad 4×. Una doble activación de Play no crea timers duplicados; Pause mantiene el paso y el cambio de tema conserva el estado.
- Teclado real mediante CDP: Enter/Espacio activan Previous/Next/Reset/Play/Pause y el timeline. Enter selecciona fila, bloque, operador y nodo PGA / Work Area; el inspector conserva el paso activo y actualiza sus datos. SQL relacionado se abre con `aria-expanded="true"`; el tutor responde con reglas locales del evento.
- Capturas `Page.captureScreenshot({ fromSurface: true })` válidas a 375 px Claro, 768 px Oscuro y 1440 px Claro/Oscuro; no hay overflow horizontal. Se verificaron controles, clasificación, SQL, Event Inspector y las cuatro zonas. Evidencia temporal no versionada: `/private/tmp/oracle-sprint83-workarea-verified-optimal-375-light-header-safe.png`, `/private/tmp/oracle-sprint83-workarea-verified-one-pass-768-dark.png`, `/private/tmp/oracle-sprint83-workarea-verified-one-pass-1440-light.png` y `/private/tmp/oracle-sprint83-workarea-verified-multi-pass-1440-dark.png`.
- Una instancia nueva de Chrome con `--force-prefers-reduced-motion=reduce` confirmó `matchMedia` activo, Play deshabilitado con explicación, `animation: none`, `transition: 0s` y Next manual disponible.
- `Google Chrome --headless --screenshot` sigue generando PNG negro por `CVDisplayLinkCreateWithCGDisplay` en este entorno macOS. No se modificó la aplicación por este defecto del capturador; CDP `fromSurface: true` es la evidencia visual válida.

### Siguiente actividad

Sprint 8.3 queda listo para aprobación definitiva como preview técnico. No iniciar Sprint 8.4 sin autorización explícita. Antes del gate 8.7, volver a validar la navegación RunBook, progreso y Presentation Mode al integrar el capítulo 15.

## Sprint 8.2 — Buffer Cache & I/O

- **Fecha:** 2026-11-19
- **Rama:** `feature/database-performance-foundation`.
- **Estado:** implementado y validado localmente; sin commit, push, Pull Request ni merge.
- **Alcance:** preview técnico local de Buffer Cache & I/O. No añade capítulo 15, navegación RunBook oficial, rutas directas, progreso ni Presentation Mode; esas integraciones siguen en 8.7.

### Trabajo realizado

- `simulation/buffer-cache-engine.js` crea eventos inmutables y reproducibles `READ_BLOCK`, `CACHE_HIT`/`CACHE_MISS` y `TABLE_ACCESS`. Usa una capacidad normalizada, estado frío/caliente y patrones declarados, secuenciales o reutilizados sobre los tres escenarios comunes.
- `simulation/performance-event-adapter.js` admite el snapshot opcional e inmutable `cacheState`; `renderer/animated-data-flow-renderer.js` incorpora anchors y aliases de `buffer-cache` sin modificar otros timelines.
- `renderer/buffer-cache-renderer.js`, `ui/buffer-cache-lab.js` y `assets/buffer-cache-lab.css` entregan Developer, Flujo conceptual e Internals sincronizados con un único índice, selección de eventos/filas/bloques/operadores/componentes, Event Inspector, SQL relacionado, tutor local y What If.
- `assets/portal.js` carga de forma secuencial y local el preview; `index.html` solo incorpora su contenedor. `assets/illustrations/buffer-cache-tech.svg` complementa el laboratorio y está registrado como SVG nativo en `docs/VISUAL_ASSETS.md`; los diagramas técnicos interactivos continúan siendo SVG funcional.
- Se añadieron `tests/buffer-cache-engine.test.js` y `tests/buffer-cache-renderer.test.js`; las pruebas de contrato y Animated Data Flow cubren las extensiones compatibles.

### Decisiones y límites

- FIFO es una regla explícita del modelo educativo, no una implementación ni una afirmación sobre la política de Buffer Cache de Oracle.
- Una solicitud lógica, un hit/miss conceptual, la entrega de filas y una lectura física conceptual se muestran separados. Todas las métricas son ilustrativas y no son AWR, ASH, telemetría, latencia, estadística de instancia ni I/O real.
- No hay Oracle Database, SQL ejecutable, backend, LLM, credenciales, URL de runtime externa ni dependencia nueva. Los escenarios y resultados base permanecen inmutables.
- El laboratorio reutiliza un único timeline e inspector. No se registra aún en Presentation Mode para no exponer controles incompletos.

### Validación

- 28 suites Node correctas, incluidas las nuevas de Buffer Cache, contrato y flujo animado; regresiones de JOINs, HASH JOIN, Comparison, SQL Intelligence, AI Internals, Architecture y Presentation también superadas.
- Sintaxis Node de los módulos añadidos, `test -s index.html`, detección de marcadores de merge y `git diff --check`: correctos.
- Chrome CDP con `Page.captureScreenshot({ fromSurface: true })` entregó evidencia visual válida en claro a 1440 px, oscuro a 1440 px, y oscuro a 768/375 px, sin overflow de página o del laboratorio. Se revisaron controles, SQL, tarjetas Developer/Plan/Internals, ilustración, SVG técnico, timeline e inspector; no se observan superposiciones ni texto cortado en esas capturas.
- Los estados visuales verifican `CACHE_MISS`, `CACHE_HIT` y reemplazo FIFO con capacidad uno. El hit conserva una lectura física conceptual de `1` tras dos solicitudes; el segundo miss sustituye el bloque residente y eleva solamente el contador conceptual declarado. Las leyendas visibles mantienen la separación entre solicitud lógica, I/O conceptual y métrica ilustrativa.
- Play, Pause, Previous, Next y Reset operan sobre el único timeline. A 750 ms, 1× conserva el paso inicial, 2× avanza un paso y 4× avanza dos; Pause conserva el índice. Enter y Espacio activan botones nativos, Tab/Shift+Tab avanzan/restauran foco visible, Enter selecciona un evento del timeline y Espacio selecciona un componente SVG. El selector de velocidad es un `<select>` nativo; Chrome headless no aplicó `ArrowDown` en la inyección CDP de macOS, por lo que esa única interacción de plataforma permanece como comprobación manual recomendada.
- Un proceso Chrome nuevo con `--force-prefers-reduced-motion=reduce` confirmó que Play se deshabilita con explicación, Next continúa disponible y la ruta animada usa `animation: none`.
- `Google Chrome --headless --screenshot`, incluso con SwiftShader, produce PNG negro por `CVDisplayLinkCreateWithCGDisplay` en este entorno macOS. No se modificó la aplicación para compensar un defecto del capturador. CDP `fromSurface: true` es la alternativa fiable utilizada; la variante `fromSurface: false` permanece negra.
- Evidencia temporal no versionada: `/private/tmp/oracle-sprint82-buffer-desktop-light.png`, `/private/tmp/oracle-sprint82-buffer-cache-miss-dark.png`, `/private/tmp/oracle-sprint82-buffer-cache-hit-dark.png`, `/private/tmp/oracle-sprint82-buffer-fifo-replacement-dark.png`, `/private/tmp/oracle-sprint82-buffer-mobile-dark.png` y `/private/tmp/oracle-sprint82-buffer-tablet-dark.png`.

### Siguiente actividad

Sprint 8.2 queda listo para aprobación definitiva como preview técnico. No iniciar Sprint 8.3 sin autorización explícita. Antes del gate 8.7, realizar una comprobación manual del selector nativo con flechas en un navegador de escritorio y volver a validar navegación RunBook, progreso y Presentation Mode cuando exista el capítulo 15.

## Sprint 8.1 — Foundation & Event Model

- **Fecha:** 2026-11-19
- **Rama:** `feature/database-performance-foundation`, creada desde la rama de planificación basada en `origin/main` (`ec05173`).
- **Estado:** implementado y validado localmente; sin commit, push, Pull Request ni merge.
- **Alcance:** modelo de escenarios y adaptador de contrato únicamente. No se carga código Sprint 8 en `index.html` ni se alteran RunBook, capítulos 01–14, CSS, UI o simuladores existentes.

### Trabajo realizado

- `content/performance-scenarios.js` declara escenarios inmutables de Retail, Finanzas y Data Warehouse con SQL de referencia, bloques/filas sintéticos, NULL visible, patrones de acceso, estadísticas/memoria educativas, supuestos y límites.
- `simulation/performance-event-adapter.js` conserva los ocho campos base, reconoce los eventos existentes y candidatos, valida extensiones opcionales, congela eventos/timelines y permite advertencias explícitas de tipos desconocidos durante una migración.
- `tests/performance-event-contract.test.js` cubre esquema, IDs, inmutabilidad, NULL, retrocompatibilidad con `READ_BLOCK`, explicación estructurada, determinismo, secuencia de pasos y entradas inválidas.
- La documentación de planificación, contrato, escenarios, criterios y roadmap refleja el estado real de 8.1.

### Decisiones y límites

- El adaptador no genera eventos y no modifica `OracleHashJoinEngine`, `OracleJoinComparisonEngine`, `OraclePlanParser`, `OraclePlanAnalyzer`, Event Inspector, Animated Data Flow ni Presentation Mode.
- Los eventos candidatos de workarea, TEMP, cardinalidad y plan se validan como nombres compatibles, pero todavía no describen una ejecución funcional ni aparecen en la interfaz.
- Todas las métricas del catálogo son parámetros o unidades educativas. No hay conexión Oracle, SQL ejecutable, plan importado nuevo, LLM, backend, cronómetro de rendimiento ni credencial.
- La fundación no se incorpora al loader para evitar exponer un laboratorio incompleto; la carga diferida y el capítulo 15 pertenecen a 8.7.

### Validación

- Sintaxis Node de los tres archivos nuevos: correcta.
- `tests/performance-event-contract.test.js`: correcta.
- Regresión completa: 26 suites Node correctas, incluidas HASH JOIN, Comparison, parser/analyzer, AI Internals, Architecture, Presentation, RunBook y temas.
- `test -s index.html`, detección de marcadores de merge y `git diff --check`: correctos.

### Siguiente actividad

Solicitar aprobación para **Sprint 8.2 — Buffer Cache & I/O**. Antes de comenzar, confirmar las reglas educativas de capacidad/reemplazo conceptual y el diseño de la vista sin representar un algoritmo de Buffer Cache real.

## Sprint 8 — Architecture & Implementation Planning

- **Fecha:** 2026-11-19
- **Rama:** `docs/sprint8-architecture-plan`, creada desde `origin/main` en `ec05173`.
- **Estado:** planificación documental completada; Sprint 8 no está implementado, no hay commit, push, Pull Request ni merge.
- **Base verificada:** `origin/main` incluye la integración de Sprint 7 mediante el merge de PR #9.

### Trabajo realizado

- Se verificaron los contratos reales de `OracleHashJoinEngine`, `OracleJoinComparisonEngine`, `OraclePlanParser`, `OraclePlanAnalyzer`, `OracleSqlWhatIfEngine`, `OracleAnimatedDataFlow`, `OraclePresentationMode`, el RunBook y sus cargadores locales.
- Se creó `docs/SPRINT8_ARCHITECTURE_PLAN.md` con inventario reutilizable, cinco capas, diseño de los cinco laboratorios, estrategia visual, propuesta de capítulo 15, siete incrementos, riesgos y límites de veracidad educativa.
- Se creó `docs/SPRINT8_EVENT_CONTRACT.md` con el contrato implementado, reglas de retrocompatibilidad, taxonomía existente, eventos candidatos, determinismo y tratamiento de métricas.
- Se creó `docs/SPRINT8_SCENARIOS.md` con tres casos sintéticos de Retail, Finanzas y Data Warehouse para cada laboratorio, SQL de referencia y límites.
- Se creó `docs/SPRINT8_ACCEPTANCE_CRITERIA.md` con gates por incremento, casos negativos, regresión, accesibilidad, responsive, seguridad y definición de terminado.
- Se actualizó `ROADMAP.md` exclusivamente para registrar Sprint 8 como planificado.

### Decisiones y límites

- No se modificaron simuladores, renderers, UI, navegación, `index.html`, motores, estilos, recursos, dependencias ni `main`.
- Los ocho campos base del contrato de eventos permanecen obligatorios; `WORKAREA_ALLOCATE`, `WORKAREA_GROW`, `SORT_RUN`, `TEMP_WRITE`, `TEMP_READ`, `CARDINALITY_ESTIMATE`, `ACCESS_PATH_SELECTED`, `PLAN_OPERATOR_START` y `PLAN_OPERATOR_END` son candidatos, no implementaciones ni decisiones finales.
- La futura integración reutilizará el único Event Inspector, el parser de `DBMS_XPLAN`, los tracks de Comparison y `OraclePresentationMode`; no se crearán controladores ni comparadores paralelos.
- Todo valor de rendimiento sintético será ilustrativo. Los valores importados de `DBMS_XPLAN` conservarán su alcance y ausencia; no se inventarán estadísticas de ejecución ni se presentará Cost como tiempo.
- La propuesta de capítulo 15 y sus rutas está documentada, pero la navegación real de capítulos 01–14 permanece intacta.

### Validación de esta sesión

- `git status` inicial limpio y `git fetch origin --prune` ejecutado antes de crear la rama de planificación.
- Se inspeccionaron exports y contratos reales de los módulos existentes antes de proponer nombres, campos o reutilización.
- No se ejecutaron suites Node nuevas: esta rama contiene solo documentación y no implementa código de Sprint 8. Las 25 suites de Sprint 7 permanecen como regresión obligatoria planificada para 8.7.

### Siguiente actividad

Solicitar aprobación explícita para iniciar **Sprint 8.1 — Foundation & Event Model**. Antes de implementar, revisar y aprobar los eventos candidatos, el schema declarativo de escenarios, los IDs/rutas definitivos del capítulo 15 y la matriz de pruebas. Mantener la rama de planificación sin commit, push, Pull Request ni merge hasta nueva autorización.

## Sprint 7 — Interactive Learning & Presentation Experience

- **Fecha:** 2026-11-18
- **Rama:** `feature/interactive-learning-presentation`, creada desde `origin/main` con PR #8 integrado.
- **Estado histórico reconciliado:** implementado y validado; commit `79e40c2` fue integrado en `origin/main` mediante PR #9 (merge `ec05173`).
- **Alcance:** Presentation Mode para cinco laboratorios y capítulo 14 Architecture Challenges.

### Trabajo realizado

- `ui/presentation-mode.js` y `renderer/presentation-renderer.js` crean una capa ampliada que reutiliza el timeline, acciones, Event Inspector y selección de HASH JOIN, Comparison, AI SQL Intelligence, AI Internals y Architecture Explorer.
- `content/architecture-challenges.js` declara Retail, Finanzas y Operaciones; `simulation/architecture-challenge-evaluator.js` evalúa criterios con ponderación 25/20/20/25/10.
- `ui/architecture-challenges.js` reutiliza el grafo y canvas SVG del Explorer, permite construir, cargar referencias, evaluar, seleccionar hallazgos y reiniciar sin mutar datos originales.
- `assets/presentation-mode.css` mantiene Redwood, responsive, foco y reduced motion. El progreso de desafíos usa una clave local separada y no borra progreso previo.

### Decisiones y límites

- No existe un segundo motor ni una segunda línea de tiempo; Presentation Mode delega en los controles de cada laboratorio.
- AI SQL Intelligence usa `planTimeline` para que Play/Pause/Previous/Next/Reset recorran los operadores importados; no inventa estadísticas ni relaciones físicas.
- Las puntuaciones son educativas y deterministas. No son certificación Oracle, validación de seguridad, medición de OCI ni predicción de producción.
- No hay backend, Oracle Database real, ejecución SQL, LLM, agente autónomo, credenciales ni servicios externos.

### Validación final de esta sesión

- JavaScript syntax, `index.html` y `git diff --check`: superados.
- 25 suites Node: superadas, incluidas Presentation Mode, Architecture Challenges, navegación y regresiones históricas.
- Evaluador: las tres arquitecturas de referencia alcanzan `100/100`; una variante vacía queda incompleta y una herramienta Agentic no denegada produce hallazgo de severidad `error`.
- Corrección de auditoría: la evaluación separa criterios funcionales, de flujo y de seguridad; retirar `AUTHORIZED_CONTEXT` conserva el flujo funcional y solo reduce seguridad, sin doble penalización.
- Chrome local: cinco botones de Presentation Mode, entrada/salida, paso siguiente, Escape, foco, capítulo 14, carga de referencia y evaluación `100/100` verificados sin errores de consola.
- Responsive: 375, 768 y 1440 px sin overflow tras corregir el ancho del dashboard guide en `assets/tech-illustrations.css` y versionar la carga local en `assets/portal.js`.
- Reduced motion: `prefers-reduced-motion` detectado y Play deshabilitado; los estados siguen siendo navegables por pasos.
- Seguridad: escaneo de firmas de secretos, URLs externas de runtime y temporales limpio.
- Defecto corregido en esta auditoría: la regresión financiera modelaba la eliminación del enlace completo en lugar de retirar únicamente la evidencia de autorización; la prueba ahora conserva el enlace y cambia su tipo de contexto.
- Chrome Headless/CDP `157.0.8103.79`: los cinco Presentation Labs abren, avanzan y cierran con Escape real sin errores de consola; Finanzas pasa de `100/100` a `88/100` al retirar `auth` e `iam`, mostrando el hallazgo de filtrado por permisos.
- Defectos visuales corregidos: sincronización de `data-theme` en `html` y `body`, cache-bust de `portal.js`, y reanclaje diferido de `#architecture-challenges` después de la carga diferida para respetar la barra sticky.
- Capturas verificadas: `/tmp/oracle-sprint7-presentation-1440-final.png`, `/tmp/oracle-sprint7-challenges-1440-dark-final.png`, `/tmp/oracle-sprint7-challenges-result-final.png`, `/tmp/oracle-sprint7-challenges-1440-light-final.png`, `/tmp/oracle-sprint7-challenges-375-dark-final.png` y `/tmp/oracle-sprint7-challenges-768-dark-final.png`.

### Siguiente actividad

La implementación está publicada para revisión en PR #9. No realizar merge automáticamente. `axe` no está disponible en el entorno; la revisión de accesibilidad fue manual y mediante pruebas locales de teclado, foco, Escape, reduced motion y responsive.

## Estado actual

- **Fecha:** 2026-11-18
- **Rama:** `feature/animated-3d-data-flow`.
- **Sprint:** Cierre y publicación de Animated 3D Data Flow.
- **Estado de entrega:** auditoría visual y funcional aprobada; commit y Pull Request preparados en esta sesión. No se hará merge.

## Sprint 6 — Handoff de implementación

| Área | Resultado |
| --- | --- |
| Explorer | Capítulo 13, tarjeta de catálogo y rutas `#architecture-explorer`, `#architecture-retail`, `#architecture-finance` y `#architecture-operations`. Los capítulos 01–12 y sus rutas no se renumeraron. |
| Referencias | Tres modelos declarativos: Retail/recomendaciones, Finanzas/RAG y Operaciones/agente con acción denegada. Cada uno incluye objetivo, caso de uso, preguntas, conexiones y laboratorio relacionado. |
| Modelo | Catálogo separado de componentes y capacidades; motores puros de grafo, flujo, seguridad, What If y guía de despliegue. `AI Vector Search` se declara como capacidad de base de datos, no como servicio desplegable independiente. |
| UI | Canvas SVG oscuro y accesible, selección de nodos y conexiones con teclado, Component Inspector, Builder local, Data Flow Explorer, Security Inspector, AI What If, guía y perspectivas Developer/DBA sincronizadas. |
| Navegación | Se corrigió una condición de carrera: la carga tardía de AI Internals ya no puede reemplazar el capítulo 13 activo en rutas del Explorer. |
| Fuentes | `docs/OCI_ARCHITECTURE_EXPLORER.md` enlaza documentación oficial de Select AI, AI Profiles, Generative AI Agents/Tools y seguridad de red OCI. |
| Archivos | Se añadieron capas `content/oci-architecture-*`, `simulation/architecture-*`, `renderer/architecture-*`, `ui/architecture-explorer.js`, CSS, cinco pruebas de motor y documentación; se actualizaron RunBook, catálogo, portal, contexto, roadmap y arquitectura. |

## Auditoría funcional Sprint 6

- Correcto: Builder añade un componente, cambia el modelo y el canvas; las posiciones se actualizan mediante controles de teclado.
- Correcto: Builder crea y elimina conexiones; eliminar un nodo elimina sus conexiones; las relaciones incompatibles o los endpoints inexistentes son rechazados por el contrato.
- Correcto: Reset restaura nodos, conexiones y eventos del escenario activo; `oracleReferenceArchitectures` permanece sin mutaciones.
- Correcto: Data Flow utiliza la arquitectura actual, filtra conexiones inválidas, muestra advertencias cuando no hay flujo válido, resalta nodos/conexiones y mantiene el inspector en el evento seleccionado.
- Correcto: Play/Pause/Previous/Next/Reset y el timeline se ejercitaron desde Chrome; las suites verifican determinismo y bloqueo educativo de acciones `DENIED`.
- Correcto: Security Inspector cubre baseline representado, autorización ausente, restauración, RAG sin `AUTHORIZED_CONTEXT` y herramienta Agentic denegada. Ningún mensaje de ausencia de hallazgos afirma seguridad completa.
- Correcto: What If conserva hechos del baseline, hipótesis y métrica de complejidad ilustrativa; repite resultados con los mismos parámetros y no muta datos originales.
- Correcto: Deployment Guide se recalcula tras añadir/eliminar componentes, deduplica requisitos y clasifica capacidades no desplegables.
- Correcto: Chrome confirma capítulo 13 activo único, catálogo, rutas, historial Back/Forward, progreso local, foco de conexiones, 375/768/1440 y reduced motion.

## Pruebas Sprint 6

- Correcto: sintaxis Node de todos los scripts nuevos e integración de `assets/portal.js`.
- Correcto: 20 suites Node pasan, incluidas las seis nuevas de grafo, flujo, renderer, seguridad, What If y guía; las suites históricas de JOINs, planes y AI Labs siguen pasando.
- Correcto: `git diff --check` no detecta errores de espacios.
- Correcto: escaneo de firmas de secretos no encontró claves privadas, tokens GitHub, claves AWS, claves Google ni secretos con formato conocido en el runtime añadido.
- Correcto: los archivos runtime nuevos no contienen URLs HTTP(S); Chrome headless también confirmó que todos los recursos cargados permanecen en el mismo origen local.
- Correcto: Chrome headless validó ruta directa, capítulo activo 13, selección de componente, selección de conexión con `Enter`, Event Inspector del flujo, cambio a Finanzas, hash interno, What If, progreso local y ausencia de ancho extra en escritorio.
- Correcto: emulación CDP confirmó `375 px` y `768 px` con `documentElement.scrollWidth` igual al viewport, Builder visible y scroll horizontal limitado al canvas; movimiento reducido desactiva Play. La carga final a 768 px confirmó las perspectivas Developer/DBA.
- Evidencia local no versionada: `/private/tmp/oracle-sprint6-desktop.png`, `/private/tmp/oracle-sprint6-mobile.png`, `/private/tmp/oracle-sprint6-explorer-desktop.png` y `/private/tmp/oracle-sprint6-explorer-mobile.png`.

## Limitaciones Sprint 6

- El Explorer no crea ni valida recursos OCI, VCN, IAM, políticas, endpoints, Vault, cuotas, costos, observabilidad, residencia de datos o configuraciones reales.
- No existe Oracle AI Database, SQL, embeddings, LLM, agente, MCP, herramienta ni llamada OCI real en el navegador.
- Security Inspector y What If aplican reglas y consideraciones locales; una salida sin hallazgos no es una certificación de seguridad ni una recomendación de despliegue.
- Las rutas y conexiones son explicaciones educativas. No son tráfico, telemetría, SQL Monitor, Audit, Logging ni métricas observadas.

## Publicación Sprint 6

- **Rama:** `feature/oracle-ai-architecture-explorer`, sincronizada con `origin`.
- **Commit de implementación:** `e1e950b` — `feat: add Oracle AI Database Architecture Explorer`.
- **Pull Request:** https://github.com/Ptorresr/oracle-sql-engine-academy/pull/6
- **Checks:** los dos checks de GitHub finalizaron correctamente.
- **Conflictos:** no reportados; el PR permanece abierto para revisión y sin merge.
- **Main:** la rama local `main` no fue modificada por este trabajo.

## Trabajo realizado

| Área | Resultado |
| --- | --- |
| Diagnóstico | Se revisaron `README.md`, documentación de arquitectura/backlog/brief, Skill local, contrato del módulo e `index.html`. |
| Estado existente | La demo estática contiene JOIN Lab, simulador de JOINs, tres casos de uso, SVGs, explicación conceptual del motor y laboratorios AI locales. |
| Foundation | Se completaron `AGENTS.md`, `PROJECT_CONTEXT.md`, `ROADMAP.md` y este documento. |
| Skills | La Skill `oracle-sql-academy-builder` conserva `SKILL.md`, contrato y manifiesto `agents/openai.yaml`; se expone mediante el enlace relativo `.agents/skills/oracle-sql-academy-builder`. |
| Anatomy | Se revisaron licencia MIT, compatibilidad, requisitos y workflow upstream; no se instaló ni ejecutó código externo. Ver `docs/ANATOMY_EVALUATION.md`. |
| Sprint 1 portal | Se añadió un catálogo declarativo, dashboard de progreso local, breadcrumbs, índice RunBook, navegación anterior/siguiente y workspace con pestañas Developer, Execution Plan e Internals. |
| Cierre Sprint 1 | Se corrigió el desbordamiento horizontal confirmado a 375 px en los casos de uso, permitiendo que los elementos internos de la cuadrícula se contraigan sin alterar las simulaciones. |
| Sprint 2 engine | Se añadieron escenarios declarativos, motor determinista, renderer SVG/UI sincronizada y pruebas del visualizador HASH JOIN sin sustituir los laboratorios existentes. |
| Auditoría Sprint 2 | Se incorporó Event Inspector: selección de eventos, filas, bloques, operadores y componentes; SQL relacionado con límites explícitos, resaltado sincronizado y prueba de regresión en navegador. |
| Sprint 3 comparison | Se añadieron tres motores deterministas equivalentes, comparación sincronizada/independiente, inspector y What If? local, sin modificar el laboratorio HASH JOIN original. |
| Sprint 4 intelligence | Se añadieron tres ejemplos de planes ilustrativos, importación local de texto `DBMS_XPLAN`, parser puro, visualizador tabular/jerárquico/SVG, inspector de operadores, cardinalidad prudente, hallazgos basados en evidencia, SQL Analyzer, What If? y tutor por reglas. |
| Auditoría Sprint 4 | Se corrigió la tabla del visualizador para mostrar todas las columnas presentes, incluido `A-Time`; se amplió la cobertura de parser para predicados `filter`, Notes, marcadores `*`, métricas abreviadas, workarea, entrada incompleta y estadísticas ausentes. |
| Sprint 4.1 RunBook | Se centralizó la definición de 11 capítulos, se integró Intelligence como capítulo 09, se sincronizaron hash/breadcrumbs/estado activo/historial y se añadieron actividades educativas persistentes sin sobrescribir progreso previo. |
| Sprint 5 AI Internals | Se agregaron cinco simulaciones locales: Vector Search, Hybrid Search, Select AI, RAG y Agentic Workflows. Comparten eventos deterministas con ubicación declarada, SVG de flujo, Event Inspector, perspectivas, tutor de reglas, What If y progreso local. |
| Auditoría Sprint 5 | Chrome headless validó los cinco laboratorios, rutas directas e historial, Play/Pause/Step/Reset, Event Inspector, teclado, reduced motion, 375 px, 768 px, 1440 px, ausencia de errores de consola y recursos de la aplicación fuera de la red. |
| Fix acceso Sprint 5 | Tras el merge se comprobó que Pages estaba desplegado, pero el lab solo estaba anidado en el capítulo 10. La rama `fix/ai-internals-runbook-access` agrega capítulo 12, tarjeta de catálogo y sincronización de rutas sin modificar motores. |

## Decisiones vigentes

1. Mantener la demo `index.html` como baseline y evitar una reescritura masiva durante los primeros sprints.
2. La evolución modular separará contenido, modelo de simulación, renderer y UI de manera incremental.
3. Todas las simulaciones son deterministas y sus métricas inventadas llevan etiqueta `ilustrativas`.
4. La IA inicial es local y basada en reglas/datasets; no se presenta como inferencia de LLM ni usa secretos.
5. Anatomy se usará primero como referencia visual; una instalación requiere versión fijada y revisión adicional de scripts.
6. Markdown dentro del repositorio es la fuente de verdad y permanece indexable por el vault de Obsidian sin duplicación.

## Archivos modificados o añadidos

- `AGENTS.md`
- `PROJECT_CONTEXT.md`
- `ROADMAP.md`
- `SESSION_HANDOFF.md`
- `docs/ANATOMY_EVALUATION.md`
- `.agents/skills/oracle-sql-academy-builder` (enlace simbólico relativo)
- `assets/portal.css`
- `assets/portal.js`
- `content/module-catalog.js`
- `index.html`
- `docs/ARCHITECTURE.md`
- `content/hash-join-scenarios.js`
- `simulation/hash-join-engine.js`
- `renderer/hash-join-renderer.js`
- `ui/hash-join-visualizer.js`
- `assets/hash-join-visualizer.css`
- `tests/hash-join-engine.test.js`
- `tests/hash-join-renderer.test.js`
- `content/execution-comparison-scenarios.js`
- `simulation/join-comparison-engine.js`
- `renderer/join-comparison-renderer.js`
- `ui/join-comparison-lab.js`
- `assets/join-comparison.css`
- `tests/join-comparison-engine.test.js`
- `tests/join-comparison-renderer.test.js`
- `assets/sql-intelligence.css`
- `content/oracle-plan-operator-catalog.js`
- `content/sql-intelligence-examples.js`
- `simulation/oracle-plan-parser.js`
- `simulation/oracle-plan-analyzer.js`
- `simulation/oracle-sql-analyzer.js`
- `simulation/sql-what-if-engine.js`
- `renderer/execution-plan-renderer.js`
- `renderer/sql-intelligence-renderer.js`
- `ui/sql-intelligence-bootstrap.js`
- `ui/sql-intelligence-lab.js`
- `tests/oracle-plan-parser.test.js`
- `tests/oracle-plan-analyzer.test.js`
- `tests/sql-intelligence-renderer.test.js`
- `content/runbook-chapters.js`
- `tests/runbook-chapters.test.js`
- `content/ai-vector-scenarios.js`
- `content/hybrid-search-scenarios.js`
- `content/select-ai-scenarios.js`
- `content/rag-scenarios.js`
- `content/agentic-scenarios.js`
- `simulation/vector-distance-engine.js`
- `simulation/vector-search-engine.js`
- `simulation/hybrid-search-engine.js`
- `simulation/select-ai-flow-engine.js`
- `simulation/rag-pipeline-engine.js`
- `simulation/agentic-workflow-engine.js`
- `renderer/ai-data-flow-renderer.js`
- `renderer/vector-search-renderer.js`
- `renderer/hybrid-search-renderer.js`
- `renderer/rag-renderer.js`
- `renderer/agentic-renderer.js`
- `ui/oracle-ai-internals-lab.js`
- `assets/oracle-ai-internals.css`
- `assets/favicon.svg`
- `sql/oracle-ai-internals-examples.sql`
- `docs/ORACLE_AI_INTERNALS_LAB.md`
- `tests/vector-distance-engine.test.js`
- `tests/vector-search-engine.test.js`
- `tests/hybrid-search-engine.test.js`
- `tests/select-ai-flow-engine.test.js`
- `tests/rag-pipeline-engine.test.js`
- `tests/agentic-workflow-engine.test.js`

## Pruebas

- Correcto: `test -s index.html`.
- Correcto: detección de marcadores de merge en `index.html`.
- Correcto: el enlace de Skill resuelve a `SKILL.md`.
- Correcto: `git diff --check` no detectó errores en archivos versionados.
- Correcto: los documentos nuevos pasan `git diff --no-index --check` sin espacios finales.
- Correcto: sintaxis de `assets/portal.js` y `content/module-catalog.js` validada con Node.
- Correcto: 16 enlaces internos del portal resuelven a un ID presente.
- Correcto: 16 controles existentes del módulo JOIN permanecen presentes; jerarquía de página, tabs, responsive y movimiento reducido superan 8 comprobaciones estáticas.
- Correcto: prueba funcional local de Chrome a 375 px y 768 px; el contenido principal no presenta scroll horizontal y el índice lateral conserva desplazamiento horizontal intencional.
- Correcto: navegación con teclado en las pestañas del workspace; `ArrowRight` activa Execution Plan y muestra su panel asociado.
- Correcto: simulador JOIN, timeline de Internals, AI Tutor, SQL Analyzer, Execution Plan Explainer, AI What If?, Select AI y RAG local actualizan su salida esperada.
- Correcto: con `prefers-reduced-motion: reduce`, el scroll suave pasa a `auto` y se desactivan los autoplay de JOINs e Internals.
- Correcto: las pruebas locales usaron Chrome headless y un servidor efímero; no se añadieron dependencias de producción.
- Correcto: `tests/hash-join-engine.test.js` valida determinismo, contrato de evento, resultados, `NULL`, duplicados, estado reconstruido y `SPILL_TEMP` didáctico.
- Correcto: Chrome headless valida las tres vistas, selección de escenarios, Play/Pause/Next/Previous/Reset, tutor local, selección de componentes, foco y diseño a 375 px y 768 px.
- Correcto: el control Play nuevo y los autoplay existentes se desactivan con `prefers-reduced-motion: reduce`.
- Correcto: comprobación final de sintaxis Node, `git diff --check`, marcadores de merge y referencias locales de HTML; no hay URLs, credenciales ni secretos en el runtime añadido.
- Evidencia visual local: captura del laboratorio HASH JOIN revisada con Chrome headless; no se versionó ningún artefacto de prueba.
- Correcto: auditoría de navegador selecciona eventos, filas, bloques, operadores y nodos Internals; valida el inspector, SQL relacionado, tutor local, navegación por teclado, 375 px, 768 px y las experiencias JOIN/AI existentes.
- Correcto: `tests/hash-join-renderer.test.js` verifica los contratos de selección del renderer para filas, bloques, operadores y componentes SVG.
- Correcto: cierre aprobado revisó cambios exclusivos de Sprint 2, secretos, artefactos temporales, dependencias y recursos locales antes de publicar la rama.
- Correcto: `tests/join-comparison-engine.test.js` valida determinismo, `NULL`, duplicados, eventos tipados y resultados lógicos equivalentes para los tres métodos y escenarios.
- Correcto: Chrome headless valida comparación HASH/NESTED/MERGE, modo sincronizado e independiente, controles, inspector, What If?, foco, 375 px, 768 px y regresiones de JOINs, HASH JOIN y AI Labs.
- Correcto: con `prefers-reduced-motion: reduce`, el Play del laboratorio comparativo y los autoplay existentes quedan desactivados.
- Correcto: cierre aprobado volvió a validar alcance exclusivo de Sprint 3, equivalencia HASH/NESTED/MERGE, simulaciones originales, responsive, movimiento reducido, secretos, dependencias y recursos locales.
- Correcto: preparación del PR corrigió el enlace RunBook activo para exponer `aria-current="location"`; navegación por teclado y las pestañas del workspace pasan nuevamente en navegador.
- No se ejecutaron scripts de Anatomy ni se hicieron llamadas a una base de datos Oracle.
- Correcto: parser unitario cubre planes DISPLAY/DISPLAY_CURSOR con columnas variables, predicados, notas, jerarquía, operaciones desconocidas, valores ausentes, entrada malformada, límite de tamaño y texto con intento de inyección HTML.
- Correcto: análisis unitario cubre normalización de A-Rows/Starts, división entre cero, hallazgos prudentes, SQL con JOIN/funciones y determinismo/aislamiento de What If.
- Correcto: todos los tests existentes y nuevos de Node pasan; `node --check`, `test -s index.html`, búsqueda de marcadores de merge y `git diff --check` pasan.
- Correcto: Chrome headless verificó recursos locales, importación de Retail, selección y contracción de árbol, inspector, SQL relacionado, SQL Analyzer, What If, tutor, navegación por teclado, 375 px, 768 px, `prefers-reduced-motion` y ausencia de errores de consola.
- Correcto: auditoría final de navegador importó un plan con `A-Time` y HTML hostil; confirmó columna y valor originales, ausencia de nodos HTML ejecutables, texto escapado, enlaces RunBook, catálogo, Event Inspector, SQL relacionado, insights, What If, tutor y regresiones de JOIN/HASH/Comparison/AI Labs.
- Correcto: la preferencia `prefers-reduced-motion` se aplicó antes de la carga y desactivó los autoplay existentes; todas las solicitudes de recursos permanecieron en el mismo origen local de GitHub Pages.
- Correcto: Chrome headless abrió `#intelligence`, confirmó capítulos 01–11, un único `aria-current`, transición 08 → 09 → 10, Back/Forward, foco de teclado, 375 px, 768 px y ausencia de errores de consola.
- Correcto: el progreso local deja Intelligence incompleto al importar un plan y lo completa solo tras seleccionar un operador; la estructura `visited`, `activities` y `completed` persiste en la clave existente de `localStorage`.
- Evidencia visual local: `/private/tmp/oracle-sprint4-intelligence.png` muestra el catálogo con la tarjeta AI SQL Intelligence; el artefacto no se versionó.
- Correcto: las seis suites de Sprint 5 validan métricas vectoriales, dimensiones incompatibles, vector cero, Top-K, exact/approximate conceptual, recall, recuperación textual/vectorial, fusión, Select AI predefinido, chunking/overlap, permisos RAG y rechazo agéntico.
- Correcto: la suite completa de 14 pruebas Node pasa junto con sintaxis de scripts nuevos, `git diff --check`, entrada HTML y detección de marcadores de merge.
- Correcto: al no estar disponible el servicio de navegador de Codex, se utilizó la instalación local existente de Chrome en modo headless, sin instalar dependencias. Se validaron los cinco tabs, eventos, inspector, Top-K/approximate, fusión, SQL predefinido, permisos RAG, rechazo Agentic, Back, teclado, reduced motion y regresiones visibles.
- Correcto: los viewports de 375 px, 768 px y 1440 px no presentan overflow de documento; Chrome no reportó excepciones ni solicitudes externas de la aplicación. Capturas locales revisadas: `/private/tmp/oracle-sprint5-desktop.png` y `/private/tmp/oracle-sprint5-mobile.png`.
- Corregido: las rutas directas de los cinco laboratorios activan exclusivamente el capítulo 12 tras finalizar el ciclo de renderizado del RunBook; `#ai` conserva el capítulo 10 y sus enlaces previos.
- Correcto: la corrección de acceso valida `#ai-internals`, catálogo, Back, las cinco rutas de laboratorio, un único `aria-current`, teclado, progreso, 375 px, 768 px, 1440 px, movimiento reducido y regresiones sin errores de consola ni solicitudes externas.
- Corregido: se eliminó el overflow de escritorio del SVG nuevo mediante un override responsive local; se añadió favicon local para evitar la solicitud 404 observada durante la auditoría inicial.
- Corregido: se integraron ilustraciones 3D tecnológicas en `assets/illustrations/` para Comparison Lab, HASH JOIN, AI SQL Intelligence, Oracle AI Database Internals y Architecture Explorer. Los SVG interactivos permanecen debajo de las imágenes cuando son necesarios para selección, eventos e inspector.
- Corregido: `assets/tech-illustrations.css` centraliza tokens azul/cian, foco visible, ajuste responsive y `prefers-reduced-motion`; se carga localmente desde `assets/portal.js`.
- Correcto: Chrome local headless cargó las cinco ilustraciones y recursos asociados con respuestas HTTP 200 en las rutas `#comparison`, `#hashjoin`, `#intelligence`, `#ai-internals` y `#architecture-explorer`; se revisaron capturas a 375 px y 768 px.
- Correcto: las 20 suites Node, la sintaxis JavaScript y `git diff --check` pasan después de la corrección visual. El servicio de navegador integrado de Codex continúa indisponible, por lo que la evidencia usa la instalación local existente de Chrome sin instalar dependencias.
- Cambio visual aprobado localmente: se sustituyeron las ilustraciones cálidas por cinco escenas 3D tecnológicas en `assets/illustrations/*-tech.png`, con azul eléctrico, cian, profundidad isométrica y flujos específicos para cada laboratorio. Los archivos se redimensionaron a 1280×720 y los recursos anteriores quedaron retirados por estar sin uso.
- Cambio visual aprobado localmente: `assets/tech-illustrations.css` reemplaza los overrides cálidos por tokens azul/cian y mantiene los SVG interactivos, foco visible, responsive y `prefers-reduced-motion`. La generación no añade texto incrustado, logos, dependencias ni solicitudes externas.
- Documentación de licencias: las imágenes son recursos originales generados para este proyecto; no se reutilizan assets ni código de Anatomy, OCI PoC RunBook o OCI Pipeline Dashboard. No se ejecutaron scripts de terceros.
- Rediseño OCI RunBook: se inspeccionó el `workbook.css` público de la referencia y se documentaron sus tokens reales en `docs/OCI_RUNBOOK_DESIGN_SYSTEM.md`; la academia ahora carga `assets/oci-runbook-design-system.css` y ofrece tema claro/oscuro persistente sin alterar los motores.
- Corregido en la auditoría visual: las tarjetas y paneles cargados por AI SQL Intelligence, AI Internals y Architecture Explorer usan ahora superficies y texto de los tokens OCI también en modo claro; se eliminó el contraste heredado azul/oscuro.
- Corregido en la auditoría de navegación: la inicialización tardía de los laboratorios AI ya no reemplaza el capítulo activo cuando la ruta es `#dashboard`, `#comparison` u otro capítulo no AI; `#intelligence`, `#ai`, `#ai-internals` y `#architecture-explorer` conservan su capítulo correcto.
- Correcto: Chrome local validó las rutas de los 13 capítulos con exactamente un `aria-current`, sin errores DOM y sin solicitudes fuera del origen local. También verificó el cambio de tema sin recarga, persistencia explícita, fallback claro/oscuro de `prefers-color-scheme` y `prefers-reduced-motion`.
- Evidencia visual OCI RunBook: `/tmp/oracle-oci-audit-light/dashboard-panel.png`, `/tmp/oracle-oci-audit-light/comparison-panel.png`, `/tmp/oracle-oci-audit-light/intelligence-panel.png`, `/tmp/oracle-oci-audit-light/ai-internals-panel.png`, `/tmp/oracle-oci-audit-light/architecture-explorer-panel.png` y equivalentes bajo `/tmp/oracle-oci-audit-dark/`; capturas responsive en `home-375x1000.png`, `home-768x1000.png` y `home-1440x1100.png` para ambos temas.
- Correcto: tras estos ajustes pasan nuevamente las 21 suites Node, la sintaxis JavaScript, `test -s index.html`, `git diff --check` y la comprobación de contraste de los tokens principales. No se modificaron motores de simulación ni se añadieron dependencias.
- Limitación de auditoría: el servicio de navegador integrado de Codex no estuvo disponible; la evidencia se obtuvo con Chrome local headless existente. No se instaló un escáner automatizado como axe; el contraste se calculó para los tokens y se revisó visualmente foco, navegación, formularios, código y SVG.
- Visual Design System 2.0: el selector `Claro | Oscuro | Sistema` persiste en `theme.v2`, migra `theme.v1` sin borrarlo, sigue cambios de `prefers-color-scheme` y no recarga ni reinicia el progreso. Chrome confirmó los tres estados y la conservación de una simulación/progreso local.
- Corregido en responsive: a 375 px el mapa de aprendizaje se apiló y el grid RunBook usa `minmax(0, 1fr)`; el panel dejó de recortar texto y los controles siguen visibles. Captura final: `/tmp/oracle-oci-theme-v2/mobile-fixed-final.png`.
- Correcto: la prueba de contrato `tests/theme-selection.test.js` y las 21 suites Node pasan junto con sintaxis, HTML y `git diff --check`. Capturas 2.0: `/tmp/oracle-oci-theme-v2/light-375.png`, `light-768.png`, `light-1440.png`, `dark-375.png`, `dark-768.png` y `dark-1440.png`.
- Estado Git del rediseño: se creó `feature/oci-runbook-visual-system` preservando los cambios locales; `main` local está 19 commits detrás de `origin/main` y no se actualizó para respetar la restricción de no modificar `main`.

## Visual Design System 2.1 — Animated Data Flow

- **Rama:** `feature/animated-3d-data-flow`, creada desde `origin/main` después de integrar Visual Design System 2.0.
- **Arquitectura:** `renderer/animated-data-flow-renderer.js` recibe eventos existentes, resuelve mapas de anclaje por laboratorio y monta SVG relativo sobre las cinco ilustraciones PNG; `assets/animated-data-flow.css` concentra rutas, partículas, marcadores, botones y reduced motion.
- **Integraciones:** HASH JOIN, Comparison Lab, AI SQL Intelligence, Oracle AI Database Internals y Architecture Explorer conservan sus motores, timelines, controles e inspectors; el overlay usa un único índice activo por vista.
- **SQL Intelligence:** el plan importado genera eventos únicamente desde operadores reconocidos por el parser; sin plan se muestra una secuencia contextual explícitamente ilustrativa, sin estadísticas inventadas.
- **Accesibilidad:** cada ilustración conserva alt/caption, el SVG expone nombre y descripción, los componentes tienen botones de teclado, el estado se anuncia en `aria-live` y reduced motion elimina partículas/pulsos sin ocultar el estado.
- **Pruebas:** `tests/animated-data-flow.test.js`, sintaxis de módulos integrados y `git diff --check` pasan. Chrome local montó overlays en las cinco rutas y produjo capturas 375/768/1440 en ambos temas; capturas enfocadas en `/tmp/animated-3d-audit/`.
- **Limitaciones:** las rutas son conceptuales, los anclajes no describen coordenadas físicas de Oracle, no se usa Three.js/WebGL, no existe autoplay y no se ejecuta Oracle Database, LLM ni tráfico externo. El servicio de navegador integrado no se utilizó; la evidencia usa Chrome local.

## Auditoría funcional final — Animated 3D Data Flow

- **Reproducción:** Chrome confirmó estado inicial sin autoplay, Next/Previous/Reset, Play/Pause, 1×/2×/4×, marcador `data-animated-flow-step` y estabilidad del índice después de Pause en HASH JOIN, Comparison, AI Internals y Architecture Explorer.
- **Sincronización:** el paso seleccionado actualiza la ruta, partícula, marcador, explicación textual y Event Inspector. Los botones de componentes usan el mismo callback del timeline y exponen `aria-pressed`/estado activo.
- **Defecto corregido:** Architecture Explorer heredaba una altura fija distinta del stage 16:9; el overlay podía separarse de la imagen con `object-fit: cover`. `assets/animated-data-flow.css` ahora iguala stage, imagen y SVG a `clamp(170px, 25vw, 300px)`.
- **Alineación medida:** Chrome obtuvo `0 px` de diferencia entre imagen, stage y SVG en HASH JOIN, Comparison, Intelligence, AI Internals y Architecture Explorer a 375/768/1440 px; Architecture Explorer fue repetido después de la corrección.
- **Reduced motion:** `prefers-reduced-motion` desactiva Play, dash y `animateMotion`, pero permite Next/Previous/Reset y mantiene la explicación estática. AI Play ahora expone `aria-pressed="false|true"` durante el ciclo.
- **Evidencia:** `/tmp/animated-3d-geometry-fixed.json`, `/tmp/animated-3d-audit/fixed-light-architecture-375.png`, `/tmp/animated-3d-audit/fixed-dark-architecture-1440.png` y las capturas enfocadas anteriores.
- **Resultado:** auditoría funcional superada después de una corrección visual confirmada; no se modificaron motores de simulación ni se crearon timelines adicionales.

## Siguiente actividad

1. Revisar el Pull Request de Animated 3D Data Flow; no hacer merge automáticamente.
2. Mantener `main` local sin modificar.
3. No iniciar nuevas funcionalidades hasta cerrar el Pull Request.

## Limitaciones pendientes

- Los AI Labs continúan siendo reglas, plantillas, cálculos o corpus locales; no son inferencias de un modelo, Vector Search real, Select AI ni RAG sobre Oracle Database.
- Las métricas, planes y recorridos del motor son educativos; no sustituyen `DBMS_XPLAN.DISPLAY_CURSOR`, SQL Monitor, AWR ni una ejecución observada.
- El motor reutilizable y HASH JOIN ya se entregan en Sprint 2; los demás operadores permanecen pendientes para los sprints posteriores.
- El HASH JOIN está limitado a INNER JOIN por igualdad, datasets sintéticos y una selección determinista de Build/Probe; no modela paralelismo, particionado real, adaptive plans, estadísticas ni gestión real de memoria.
- La comparación cubre INNER JOIN por igualdad; no pretende reproducir orden físico, adaptive joins, paralelismo, costos ni la selección real del optimizador.
- AI SQL Intelligence Lab no ejecuta SQL, no se conecta a Oracle, no reproduce el optimizador, no calcula costos ni predice planes reales. Los ejemplos son planes sintéticos explícitamente ilustrativos.
- El parser requiere tablas con `Id` y `Operation`; no interpreta formatos gráficos, secciones propietarias no tabulares ni asociaciones ambiguas. No reemplaza `DBMS_XPLAN`, SQL Monitor, AWR o investigación de producción.
- Sprint 5 no implementa HNSW/IVF, `DBMS_VECTOR`, `DBMS_HYBRID_VECTOR`, `DBMS_CLOUD_AI`, `DBMS_CLOUD_AI_AGENT`, modelos, perfiles, credenciales, ACLs ni conexiones reales. Sus recorridos son educativos y no mediciones ni planes de Oracle.
- Las capturas y pruebas Chrome usan un servidor efímero y perfiles temporales no versionados. La academia continúa sin backend, credenciales, LLM, Oracle Database ni instrumentación de producción.

## Integración Obsidian

- Se creó el enlace simbólico `/Users/pedrotor/Documents/VAULT/01-Projects/Oracle SQL & AI Database Engine Academy` hacia este repositorio. Obsidian puede indexar el Markdown sin duplicar ni mover el proyecto.

## Siguiente actividad

1. Revisar el Pull Request del rediseño visual; no hacer merge automáticamente.
2. Mantener `main` local sin actualizar; su atraso frente a `origin/main` está documentado.
3. No iniciar Sprint 7 hasta cerrar formalmente el Pull Request.

## Sprint 9.1 — Path-Based Animated Data Flow

- **Fecha:** 2026-12-09.
- **Rama:** `feature/visual-data-flow`, creada desde `origin/main`; no se hizo commit, push, PR ni merge.
- **Alcance:** prototipo funcional limitado a Buffer Cache Miss. Los demás laboratorios y sus motores educativos permanecen intactos.
- **Causa corregida:** el renderer previo dibujaba partículas sobre anclajes conceptuales separados de la ilustración. La ilustración de Buffer Cache es SVG, no raster; se retiraron sus tubos duplicados y ahora un único `d` SVG compartido dibuja las capas del tubo y conduce el objeto.
- **Ruta semántica:** `datafile-to-buffer-cache` declara origen `datafiles`, destino `buffer-cache`, dirección, evento compatible `CACHE_MISS`, y objeto `data-block`. La identidad del bloque viene de `blockIds` del evento existente; no se añadieron eventos.
- **Timeline:** el controlador usa el timeline del laboratorio. Durante el recorrido conserva el estado anterior y el Event Inspector identifica `CACHE_MISS`; al completar, aplica el estado de destino. Play, Pause/Resume, Previous, Next, Reset, selección directa, velocidad y cambio de escenario mantienen el mismo estado lógico.
- **Archivos modificados:** `renderer/animated-data-flow-renderer.js`, `renderer/buffer-cache-renderer.js`, `ui/buffer-cache-lab.js`, `assets/animated-data-flow.css`, `assets/buffer-cache-lab.css`, `assets/illustrations/buffer-cache-tech.svg`, `tests/animated-data-flow.test.js`.
- **Pruebas:** pasan las 36 suites Node, `node --check` en los módulos modificados, `test -s index.html`, detección de marcadores de merge y `git diff --check`.
- **Validación visual:** Chrome mostró el recorrido en 0 %, 25 %, 50 %, 75 % y 100 %. El centro del objeto coincidió con el punto de `getPointAtLength()` de la ruta en `(378,410)`, `(414,399.5)`, `(431,370)`, `(460,387.5)` y `(484,410)`; las capas del tubo comparten la misma geometría. Se revisaron ambos temas a 375, 768 y 1440 px; el viewport 768 no presentó overflow horizontal. Las capturas se generaron durante la sesión del navegador y no se guardaron como assets versionados.
- **Controles observados:** Pause mantuvo el progreso en 50 % y el evento visible; Next avanzó a `TABLE_ACCESS`; Previous reconstruyó `CACHE_MISS` completo; Reset restauró `READ_BLOCK`; la selección directa posicionó el evento seleccionado; cambio de escenario reinició al primer evento y cambio de velocidad conservó el estado lógico. También se revisaron foco visible y el estado final del laboratorio en modo oscuro.
- **Riesgos y mitigación:** cambios futuros al viewBox, componentes o puertos del SVG requieren ajustar/verificar la trayectoria compartida; medir el punto real del path en cada posición reduce desalineaciones. El prototipo solo define esta conexión de Cache Miss; cualquier expansión a otros laboratorios queda pendiente de aprobación y revisión de sus contratos.
- **Siguiente actividad:** revisión del prototipo de Buffer Cache y sus capturas antes de ampliar el patrón a otros laboratorios.

## Sprint 9.1 — Rediseño SVG interactivo de Buffer Cache

- **Fecha:** 2026-12-09. **Rama:** `feature/visual-data-flow`. Sin commit, push, PR ni merge.
- **Implementación:** la arquitectura principal ahora se dibuja completamente en SVG, sin imagen de fondo. `renderer/buffer-cache-scene.js` aporta símbolos reutilizables de Datafile metálico, Buffer Cache, Data Block, Pipeline Junction, Memory Slot, Processing Operator y Results Container, además de gradientes, máscara de suelo, sombras, reflejos y constructor de Data Pipeline. Los IDs de símbolos y paint servers pertenecen a cada instancia.
- **Movimiento:** `renderer/animated-data-flow-renderer.js` comparte el mismo `d` entre todas las capas del tubo y `getTotalLength()`/`getPointAtLength()`. Cada miss resuelve la celda de destino desde `event.cacheState.residentBlockIds`; el bloque conserva su ID y gira según la tangente. El avance ilumina el interior del tubo con el mismo progreso de requestAnimationFrame. No hay animaciones CSS independientes en esta escena.
- **Sincronización:** se conserva el único timeline del motor. El estado de memoria se confirma a la llegada; el inspector identifica el evento durante la transferencia. Los residentes usan los snapshots originales; Cache Hit resalta la celda residente y no activa un transporte desde Datafile. La explicación de reemplazo FIFO identifica el bloque que deja la caché, cuando aplica.
- **Interfaz:** arquitectura de ancho completo con controles sobre la escena, bloque activo, fase educativa, estados verde/amarillo/rojo, Execution Timeline e inspector. Parámetros/SQL y vistas Developer/Execution Plan/Results quedan en secciones desplegables. El selector de escenario se abre sin cambiar el hash del laboratorio.
- **Responsive y accesibilidad:** Chrome verificó 375, 768 y 1440 px sin overflow horizontal del documento. En móvil la escena conserva detalle mediante desplazamiento horizontal, foco de teclado y seguimiento del objeto con su mismo progreso. Se revisaron ambos temas; la arquitectura conserva su superficie tecnológica oscura. Reduced motion confirmó `playDisabled: true`, cero animaciones activas y Next operativo. La preferencia emulada quedó restaurada.
- **Geometría comprobada en Chrome:** 0 % `(240,340)`; 25 % `(378.895,257.418)`; 50 % `(500,323.082)`; 75 % `(650.877,387.911)`; 100 % `(780,260)` para la primera celda. Todas las capas compartieron el `d` y la transformación del bloque coincidió con el punto/tangente del SVG.
- **Controles comprobados:** Pause mantuvo exactamente progreso `0.20096047619048651` y la misma transformación después de 400 ms; Resume avanzó a `0.34360333333333815`. Velocidad preservó el progreso; Next produjo `TABLE_ACCESS`, Previous `CACHE_MISS` y Reset `READ_BLOCK`. Selección directa de Cache Hit conserva evento e inspector sin simular I/O de almacenamiento.
- **Grabación real:** Chrome `getDisplayMedia` + `MediaRecorder` capturó únicamente una pestaña local. Se recortó la preparación y convirtió a H.264 MP4, 1440×720, 30 fps, 36,8 segundos: `/tmp/oracle-sprint9-1/buffer-cache-live-final.mp4`. Fuente original: `~/Downloads/buffer-cache-sprint9-1.webm`. El video muestra tres recorridos completos, llegada a memoria, bloques residentes y reutilización por Cache Hit; no es una infografía ni una reconstrucción de frames generados. No se añadieron librerías ni código de captura al runtime de la aplicación.
- **Pruebas finales:** pasan las 36 suites, sintaxis de los cinco módulos JS afectados, entrada HTML, detección de marcadores de merge y `git diff --check`. Se añadieron aserciones de destino por celda, escape de identificadores y aislamiento de IDs SVG a las suites existentes.
- **Alcance y límites:** motores educativos y otros laboratorios intactos; sin dependencias externas. No hubo una imagen adjunta accesible en la solicitud de rediseño; la escena sigue las especificaciones gráficas escritas. La calidad comparativa contra esa imagen queda pendiente de disponer de ella.
- **Siguiente actividad:** revisión personal en `http://127.0.0.1:8765/#buffer-cache-io` y del MP4; mantener el alcance en Buffer Cache hasta recibir nueva instrucción.

## Sprint 9.1 — Acabado tecnológico premium, segunda revisión gráfica

- **Fecha:** 2026-12-09. **Rama:** `feature/visual-data-flow`. No se hizo commit, push, PR ni merge.
- **Alcance de esta revisión:** capa gráfica de Buffer Cache. No se editaron el motor, el contrato de eventos, el timeline ni el controlador de reproducción en esta iteración.
- **Datafile:** se creó `assets/illustrations/buffer-datafile-premium-v2.png`, original generado con la herramienta integrada `image_gen`, con alpha conservado, metal cepillado, discos internos, ventilación, reflejos azules/cian y socket integrado. El SVG añade los estados de lectura y mantiene el bloque real del evento. Procedencia, uso y prompt completo: `assets/illustrations/buffer-datafile-premium-v2.md`. El recurso se sirve localmente y no contiene bloques decorativos.
- **Conductos:** las paredes exteriores, borde interior, núcleo transparente, reflejo frontal, iluminación progresiva y halo del bloque usan el `d` de la ruta existente. Máscaras separan vidrio y lumen; un filtro especular define el material. Los acoplamientos metálicos se colocan con `routePoint()` sobre el mismo path. Toda iluminación de transferencia depende del progreso existente; no se añadieron animaciones independientes.
- **Bloques:** cubos con tres caras, detalle de circuito y aristas luminosas. Amarillo en origen/tránsito; verde al quedar residentes. Se usaron símbolos con pinturas explícitas para evitar un defecto de herencia de variables CSS en `<use>`, detectado y corregido en Chrome. El ID y la transformación del bloque siguen siendo los del evento y la tangente del path.
- **Memoria:** carcasa metálica con perspectiva, disipación lateral, PCB interno y cubierta de vidrio. Celdas libres oscuras, celdas ocupadas con iluminación verde, recepción visible, identidad residente y estado de reemplazo FIFO. El reemplazo se deriva de los snapshots anterior y actual: marca el bloque que sale y explica que su copia permanece en Datafile; no crea eventos.
- **SQL Engine / Results:** ambos forman parte del mismo entorno. Las conexiones discontinuas se identifican como relaciones lógicas; no transportan cubos físicos. Results permanece visible y muestra filas únicamente cuando las declara `TABLE_ACCESS`.
- **Escenario:** azul profundo, suelo de cuadrícula en perspectiva, reflejos moderados, sombras de contacto y luz localizada. Se conserva la arquitectura de ancho completo y la navegación manual.
- **Prueba real en Chrome:** la pausa mantuvo exactamente `0.283142857142853` y `translate(397.1810607910156 238.9943084716797) rotate(-22.989082641249677)` durante dos segundos. Resume continuó el recorrido; llegó a `translate(780 260) rotate(0)` en `CACHE_MISS`, con Event Inspector `2/12 · CACHE_MISS`. Reset restauró `READ_BLOCK`; la reproducción completa terminó en `TABLE_ACCESS` con tres bloques residentes.
- **Geometría:** Chrome confirmó centro/tangente y geometría idéntica de todas las capas del conducto en 0, 25, 50, 75 y 100 %. Los centros de origen y primera celda permanecen `(240,340)` y `(780,260)`.
- **FIFO:** con capacidad educativa 1, el segundo miss mostró una celda en reemplazo y el texto `FIFO · sale ORDERS-B01. Su copia permanece en Datafile.` La capacidad se restauró a 3.
- **Accesibilidad / responsive:** 375 y 768 px tuvieron `scrollWidth` igual al ancho del viewport; móvil siguió el cubo mediante desplazamiento del diagrama. Reduced motion confirmó Play deshabilitado, cero animaciones y Next operativo. Se restauró la emulación, se cerraron DevTools y se dejó Chrome en escritorio oscuro, estado inicial y velocidad 1×.
- **Evidencia real:** `/tmp/oracle-buffer-cache-premium/buffer-cache-premium.mp4`, H.264, 1600×800, 30 fps, 45,77 s. Captura de la pestaña local mediante `getDisplayMedia`/`MediaRecorder`; incluye salida, Pause, Resume, recepción, Next, Reset y una ejecución completa. Fuente: `~/Downloads/buffer-cache-premium-v3.webm`. Capturas extraídas del video real: `01-salida.png`, `02-pause.png`, `03-recepcion.png`, `04-reset.png`, `05-residentes.png`, en el mismo directorio de evidencia. El código de grabación se ejecutó solo como comprobación en DevTools; no se añadió al runtime de la academia.
- **Comprobaciones finales:** pasan las 36 suites existentes, sintaxis de ambos renderers, entrada HTML, búsqueda de marcadores de merge y `git diff --check`. No se añadieron dependencias.
- **Siguiente actividad:** revisión visual personal en `http://127.0.0.1:8765/#buffer-cache-io` y del MP4. Mantener el alcance en Buffer Cache.

## Sprint 9.1 — Ajuste de diámetro del tubo

- **Solicitud:** adelgazar el conducto para que corresponda al tamaño de la celda receptora.
- **Cambio gráfico:** diámetro exterior de 66 a 40 unidades SVG (−39 %), canal interior de 46 a 32; máscaras, reflejos, iluminación y sombras ajustados conjuntamente. Acoplamientos de 76 a 46 de alto y cubos de 44 a 33 para conservar holgura y proporción en origen, tránsito y residencia.
- **Archivos:** `renderer/buffer-cache-scene.js` y `assets/buffer-cache-lab.css`. La trayectoria central, motor, timeline, identidad y reproducción no cambian.
- **Validación:** Chrome mostró el bloque al 50 % dentro del tubo y confirmó `outer: 40px`, `channel: 32px`, `cube: 33`. Se dejó la aplicación abierta con Reset aplicado. Pasan las 36 suites, sintaxis, HTML, búsqueda de marcadores de merge y `git diff --check`.
- **Evidencia:** la revisión visual se realizó en la aplicación; el MP4 anterior corresponde al grosor previo y no se regeneró para este ajuste puntual.
- **Git:** permanece en `feature/visual-data-flow`; sin commit, push, PR ni merge.
- **Siguiente actividad:** revisión personal del diámetro ajustado.

## Sprint 9.1 — Identidad por color y apariencia de discos girando

- **Solicitud:** asignar un color diferente a cada cubo y dar apariencia de giro a los discos.
- **Colores:** paleta determinista por ID, construida desde el catálogo completo de bloques. Se conserva la misma pintura en origen, tránsito, llegada y residencia. En Retail, ORDERS-B01 es amarillo, ITEMS-B01 verde y PRODUCTS-B01 coral. Los estados operativos continúan en los indicadores y las celdas; la leyenda aclara `Color del cubo = identidad`.
- **Giro:** reflejos, arcos y detalles radiales SVG sobre los cuatro platos visibles del recurso local, con proyección elíptica y recorte al interior del Datafile. La rotación se calcula desde los CACHE_MISS completados y el progreso normalizado del CACHE_MISS actual. Usa el requestAnimationFrame existente; no hay reloj, timer ni timeline adicional en producción. Cache Hit no hace avanzar los discos. El giro se identifica como ilustrativo y no como RPM observadas.
- **Verificación real:** Chrome registró giro `282.6771428571436` y progreso `0.26173809523809594` tanto al pausar como 500 ms después. Resume avanzó el giro a `449.74285714285713`, conservando el color `hsl(50 90% 66%)`. Con reduced motion: ángulo `0`, cuatro rotores `rotate(0)` y Play deshabilitado. Se restauró la preferencia emulada.
- **Pruebas:** pasan las 36 suites. Se ampliaron las aserciones de la suite existente para comprobar colores únicos en los once bloques, estabilidad ante reordenación y entre estados, giro asociado a lectura, continuidad al llegar, Cache Hit estático y movimiento reducido. Pasan sintaxis, HTML, marcadores de merge y `git diff --check`.
- **Archivos de esta iteración:** `renderer/buffer-cache-scene.js`, `renderer/animated-data-flow-renderer.js`, `assets/buffer-cache-lab.css`, `tests/animated-data-flow.test.js` y este handoff. Motor, contrato de eventos y controlador de reproducción intactos.
- **Estado visual:** Chrome permanece abierto mostrando los tres bloques residentes de colores distintos. Play desde el último evento reinicia la reproducción para observar el giro. No se regeneró el MP4 anterior para estos ajustes; corresponde a una versión visual previa.
- **Git:** `feature/visual-data-flow`, sin commit, push, PR ni merge.
- **Siguiente actividad:** revisión personal de los colores y del giro mediante Play/Pause.

## Sprint 9.1 — Contraste de la etiqueta Buffer Cache

- Se cambió `SGA / BUFFER CACHE` a amarillo claro (`#ffe29a`), con peso 800 y placa azul oscura (`#061426`) para separarlo de los reflejos metálicos de la carcasa.
- Cambio limitado a `renderer/buffer-cache-scene.js`; sin cambios de simulación ni reproducción.
- Chrome confirmó la legibilidad en la aplicación actualizada. Pasan las suites `animated-data-flow` y `buffer-cache-renderer`, sintaxis, HTML, marcadores de merge y `git diff --check`.
- Rama `feature/visual-data-flow`, sin commit, push, PR ni merge. Siguiente actividad: revisión visual personal de la etiqueta.


## Sprint 9.1 — Diseño aprobado, biblioteca y cierre local

- **Fecha:** 2026-12-10. El usuario aprobó visualmente el diseño premium y lo estableció como estándar obligatorio para las siguientes visualizaciones. Rama `feature/visual-data-flow`, HEAD `92572b6`; cambios sin commit. No se ejecutó commit, push, PR ni merge.
- **Preservación:** Datafile premium, PNG y alpha, materiales, tubos delgados, cubos con identidad/color, discos, nombre de memoria, puertos y composición aprobada conservados. La extracción de primitivas produce SVG idéntico en 864 escenas antes/después y conserva el hash del PNG. No cambió el motor, contrato, timeline ni reproducción en esta consolidación.
- **Biblioteca:** `OraclePremiumGraphics` expuesta en `renderer/buffer-cache-scene.js`, sin archivo/cargador adicional. Reutiliza definiciones, símbolos, bloque, paleta, tubo y acoplamientos; extrae fondo, fila, iluminación e indicador activo. `OracleBufferCacheScene` mantiene compatibilidad. Se documentan los límites actuales de coordenadas/máscaras para evitar prometer un layout universal.
- **Contrato:** `docs/PREMIUM_VISUAL_CONTRACT.md`; se enlazó desde AGENTS, ROADMAP y VISUAL_ASSETS. Documenta proporciones, materiales premium, semántica, identidad, ruta única, recepción, controles, accesibilidad, image_gen local cuando haga falta y aceptación visual. No se regeneraron activos ya aprobados.
- **Pruebas:** pasan 36/36 suites, sintaxis de cinco módulos, HTML, merge markers y diff check. Chrome verificó cinco posiciones con error geométrico cero, llegada a las cuatro celdas, estado previo hasta recepción, Cache Hit sin I/O, Pause exacto durante 500 ms, Resume, Previous/Next/Reset, selección y resultados idénticos tras Play completo a 1× y 4×.
- **Responsive/accesibilidad:** 375/768/1440 px en ambos temas sin overflow de documento; seguimiento móvil, foco visible y Next por Tab/Enter. Reduced motion: Play deshabilitado, cuatro rotores a cero, cero animaciones y navegación manual. Preferencia restaurada; tema oscuro, velocidad 1× y Reset al concluir.
- **Regresiones:** Next/Reset e inspector de Hash, Comparison, Workarea/TEMP, Optimizer y What-If operativos en Chrome; suites cubren el resto. `simulation/` y `content/` sin cambios respecto a HEAD. 90 recursos locales cargados con HTTP 200.
- **Seguridad:** escaneo heurístico de texto publicable sin hallazgos de secretos; reglas, alcance y limitaciones en informe/JSON. No se inspeccionaron historial, ignorados ni binarios como texto.
- **Evidencia actual:** `/tmp/academy-sprint9-1-validation/path-000.png`, `path-025.png`, `path-050.png`, `path-075.png`, `path-100.png` son capturas reales Chrome; `browser-validation.json` contiene 14 comprobaciones funcionales aprobadas, seis combinaciones responsive/tema, cuatro destinos y reduced motion. El MP4 anterior sigue correspondiendo a la revisión previa, no al cierre actual.
- **Entrega:** `docs/SPRINT_9_1_VALIDATION.md` incluye inventario completo, pruebas, Git y riesgos; `docs/validation/sprint-9.1-results.json` conserva resultados y hashes. La evidencia gráfica temporal no se añadió al runtime.
- **Sprint 9.2:** solo propuesta en `docs/SPRINT_9_2_JOIN_PROPOSAL.md`, prioridad Nested Loops → Hash Join → Sort Merge Join, reutilización y rutas ligadas a eventos existentes. Ninguna migración implementada.
- **Riesgos:** futuras variaciones de layout requieren revisar máscaras/puertos y la misma geometría visible; preservar pinturas explícitas de símbolos, paleta y snapshots. Capturas en /tmp son temporales. Compatibilidad GitHub Pages conservada, sin despliegue nuevo.
- **Siguiente actividad:** revisar la propuesta de Sprint 9.2 y autorizar su implementación separadamente; mantener todas las acciones Git pendientes de autorización.


## Sprint 9.2.1 — Premium Nested Loops Join

- **Fecha:** 2026-12-10. Sprint 9.1 aprobado definitivamente; usuario autorizó implementar solo Nested Loops y detenerse para revisión visual. Rama `feature/visual-data-flow`, HEAD `92572b6`. Sin commit, push, PR ni merge; cambios previos conservados.
- **Laboratorio funcional:** URL `http://127.0.0.1:8765/#nested-loops-join`, integrado bajo Comparar operadores con enlace propio. Outer/Inner Table usan un chasis premium original generado con image_gen y alpha local; filas, claves, estados, conductos, comparador y Results son SVG interactivo. El controlador permite Play, Pause/Resume, Previous/Next/Reset, velocidad, escenarios y selección directa.
- **Arquitectura:** un timeline del algoritmo `nested` de OracleJoinComparisonEngine sincroniza Developer, SQL, plan conceptual, Internals, Results e inspector. Reutiliza OraclePremiumGraphics y createMotionController aprobado, sin nuevo motor ni eventos. INDEX_LOOKUP solo transporta sus IDs declarados, presenta coincidencias y no inventa candidatos fallidos; Warehouse se rotula búsqueda conceptual en tabla sin índice supuesto.
- **Movimiento:** cuatro rutas semánticas comparten d para todas las capas del vidrio y getPointAtLength. Filas tridimensionales con identidad y pares de procedencia; fuente/candidato/igualdad y ausencia se explican con etiquetas además de colores. EMIT_ROW confirma salida al llegar al destino y conserva un intervalo de recepción dentro del mismo evento. Cada resultado llega a su propia posición del contenedor.
- **Biblioteca:** extensión opcional de pipeline con key/bounds y de reflections con prefijo de ruta. Los valores por defecto producen SVG idéntico en las 864 escenas de Buffer Cache. PNG, CSS, motor, controller y renderer de vistas de Buffer Cache permanecen intactos. Código/motores/estilos anteriores de Hash/Comparison/Sort Merge sin cambios.
- **Pruebas:** pasan 37 suites (36 existentes + 1 específica). Chrome: 20 comprobaciones funcionales pasan, 20 posiciones geométricas con error cero, 11 destinos de resultados en tres escenarios, identidad/NULL/duplicados, Pause 500 ms, Resume, selección, controles, velocidad y resultados finales idénticos a 1×/4×. Responsive 375/768/1440 en ambos temas sin overflow; seguimiento móvil horizontal/vertical; reduced motion sin animaciones y Next manual. Space activa Next, foco visible, cero IDs duplicados; 100 recursos locales HTTP 200.
- **Evidencia:** doce capturas reales en `/tmp/academy-sprint9-2-1/`: cinco porcentajes Outer, inner-transit, keys-match, result-transit, result-received, no-match-and-results, warehouse-without-index y event-inspector-and-results. Informes browser-validation.json y node-suites.json en el mismo directorio. Documentación/procedencia y hashes en `docs/SPRINT_9_2_1_VALIDATION.md` y `docs/validation/sprint-9.2.1-results.json`.
- **MP4 pendiente:** revisión automática rechazó el clic Allow para getDisplayMedia de la propia pestaña localhost en dos intentos, incluso tras verificar la instrucción del adjunto. Consideró que el adjunto no bastaba como autorización confiable para conceder captura. Se canceló el diálogo; no se grabó ni se buscó otra vía para eludirlo. Falta confirmación directa del usuario para el permiso temporal de esta pestaña y el MP4 local.
- **Riesgos/límites:** no es traza física ni acceso Oracle; el motor agrega búsquedas y métricas ilustrativas. Pruebas en Chrome local, sin despliegue nuevo en Pages. Evidencia gráfica temporal, código/activos locales. No se inició Hash premium ni Sort Merge premium.
- **Siguiente actividad:** conceder captura tras confirmación directa, grabar la ejecución completa real, convertir a MP4 y entregar revisión visual con Reset a 1×. Mantener todas las acciones Git pendientes de autorización.


## Sprint 9.2.1 — Grabación explícitamente autorizada y completada

- El usuario autorizó directamente la captura temporal únicamente de la pestaña Nested Loops localhost, ejecución completa 1×, salida MP4 local en /tmp, sin otras pestañas/ventanas/escritorio, audio, micrófono/cámara ni transmisión externa. Prohibió modificar código y realizar commit/push/PR/merge.
- Captura real mediante getDisplayMedia de la propia pestaña y MediaRecorder; video único con displaySurface=browser y audioTracks=0. La pista quedó ended y el recorder inactive al finalizar. Ninguna captura de escritorio u otras aplicaciones.
- MP4: `/tmp/academy-sprint9-2-1/nested-loops-premium-1x.mp4`, H.264, 2696×1350, 30 fps, 48,03 s, 6.644.555 bytes. Conversión local con ffmpeg existente; sin dependencias nuevas. Se verificó decodificación completa sin errores y ausencia de audio.
- La grabación muestra selección externa, filas dentro de curvas, claves, coincidencias, ausencia para c3, pares c1:p101/c1:p102/c2:p103 en Results, nueva iteración, Pause/Resume y Reset. Pause/held conservaron progreso 0.4679705882353215 durante 2499 ms. Todos los puntos registrados mantuvieron velocidad 1×.
- Evidencia local: source WebM, capture-metadata.json, video-verification.json y frames extraídos del video en `/tmp/academy-sprint9-2-1/`. No se creó una animación sintética como sustituto.
- Se actualizaron únicamente documentación/metadata de validación y este handoff; todos los hashes de código/activos coinciden con la versión previamente validada. Sin modificaciones de código ni commit, push, PR o merge.
- Siguiente actividad: revisión visual del usuario. Dejar la aplicación recargada en #nested-loops-join, Reset y 1×, lista para Play; Hash y Sort Merge siguen fuera de alcance.


## Sprint 9.3 — Premium Transparent Pipeline

- **Fecha:** 2026-12-10. **Rama:** `feature/visual-data-flow`. Sin commit, push, PR ni merge; no se modificó el historial Git.
- **Alcance:** componente SVG reutilizable dentro de `OraclePremiumGraphics`; integración inicial únicamente en Buffer Cache & I/O y Premium Nested Loops. Se conservaron motores, contratos de eventos, timeline, identidad/procedencia de paquetes y controles de reproducción.
- **Geometría/material:** una trayectoria SVG de centro compartida por sombra, estructura, borde metálico, cristal, canal, luz interior, reflejos, progreso y halo. Configuración de diámetro, material, color semántico, intensidad, dirección, acoplamientos y bifurcaciones. Puertos y anillos siguen tangentes muestreadas de la misma ruta.
- **Estados:** IDLE, REQUEST, ACTIVE, TRANSFERRING y ARRIVED se derivan de evento/progreso actual. El halo local acompaña al paquete y el puerto receptor pulsa al llegar. Sin animaciones decorativas independientes; Pause congela paquete e iluminación junto con el controlador existente. Reverse usa `getTotalLength()` y `getPointAtLength()` sobre la misma geometría.
- **Archivos relacionados:** `renderer/buffer-cache-scene.js`, `renderer/animated-data-flow-renderer.js`, `renderer/nested-loops-renderer.js`, `assets/animated-data-flow.css`, `assets/buffer-cache-lab.css`, `assets/nested-loops-lab.css`, `tests/animated-data-flow.test.js`, `tests/nested-loops.test.js`.
- **Evidencia visual real en la sesión:** comparativa previa/posterior en Buffer Cache y Nested Loops; Buffer Cache idle, transferencia activa (14%), paquete en curva y detenido por Pause (26%), llegada (100%) y puerto receptor iluminado; Nested Loops detenido durante el transporte por la curva (~20.43%). Pause mantuvo progreso y geometría estables. La vista final quedó abierta en Buffer Cache, Reset, lista para Play.
- **Responsive:** viewport 390×844; `documentWidth=375` y `documentClientWidth=375`, sin overflow horizontal de página. La escena Nested Loops de 326 px conserva desplazamiento horizontal interno (`scrollWidth=1000`) en móvil.
- **Reduced motion:** la preferencia del sistema estaba apagada y el navegador disponible no permitió emularla en vivo. Se comprobó que el pipeline no tiene animaciones independientes; se mantienen controlador manual, regla CSS existente y prueba de giro estático con reduced motion. La emulación en navegador queda como limitación de esta sesión.
- **Validación final:** `node --test tests/*.test.js` — 37 pasaron, 0 fallaron. `index.html` no vacío; `git diff --check` limpio; sin marcadores de merge; rama confirmada.
- **Siguiente actividad:** revisión visual del usuario en la vista local que quedó abierta. No iniciar cambios a Hash Join, Sort Merge Join ni otros laboratorios hasta recibir nueva instrucción.

## Sprint 9.3 — Contraste y colores del flujo

- **Solicitud:** mejorar especialmente los colores del flujo, conservando el diseño premium. Cambios limitados a presentación en la biblioteca compartida de Buffer Cache y Nested Loops.
- **Paleta:** vidrio azul/cian, tránsito ámbar `#ffc857`, recepción y coincidencia verde esmeralda `#3ee6a0`, disponibilidad cian `#67e8f9` y ausencia coral `#ff7a90`. La luz de progreso, halo y puertos adopta el estado actual; la superficie del tubo conserva su material azul. Halo más localizado para separar paquete y conducto. Los paquetes de Nested Loops tienen caras ámbar o verdes con profundidad y resplandor del mismo estado; Buffer Cache conserva sus colores por identidad de bloque.
- **Archivos:** `renderer/buffer-cache-scene.js`, `renderer/animated-data-flow-renderer.js`, `renderer/nested-loops-renderer.js`, `assets/animated-data-flow.css`, `assets/nested-loops-lab.css` y este handoff. Comparación SHA-256 de los 53 archivos de `simulation/`, `content/` y `ui/`: sin cambios durante esta iteración. No se modificaron rutas, eventos, timeline, resultados ni reproducción.
- **Validación:** 37/37 pruebas existentes pasan; sintaxis de los tres renderers, HTML no vacío, marcadores de merge y `git diff --check` correctos. Chrome verificó 15 posiciones de Nested Loops y cinco de Buffer Cache con error geométrico cero. Gradientes de tránsito calculados como `rgb(255, 200, 87)` y de recepción como `rgb(62, 230, 160)`; LED y anillo receptor también verdes.
- **Controles/accesibilidad:** Pause conservó progreso y SVG exactos durante 500 ms; Resume avanzó; Previous/Next/Reset correctos. Next se activó mediante clic y Space con foco visible. A 375 px ambos laboratorios tienen documento de 375 px; Nested Loops mantiene su panorama interno. Reduced motion emulado en Chrome: Play deshabilitado en ambos, cero animaciones en la escena y Next manual operativo. Se restauraron las preferencias emuladas y el tamaño de escritorio.
- **Estado final:** aplicación abierta en `http://127.0.0.1:8765/#nested-loops-join`, tema oscuro, Reset y 1×, lista para Play. También revisadas visualmente la transferencia ámbar y recepción verde en ambos diagramas. No se generó otra grabación; el MP4 anterior corresponde a la paleta anterior. Respaldos temporales de los cinco archivos antes de esta edición en `/tmp/academy-flow-colors/`.
- **Git:** rama `feature/visual-data-flow`; sin commit, push, PR ni merge. Sin nuevas dependencias ni recursos externos. Siguiente actividad: revisión personal de la nueva paleta del flujo.

## Sprint 9.2.2 — Premium Hash Join implementado para revisión visual

- **Autorización/alcance:** solicitud directa del usuario para implementar Premium Hash Join, conservar la última paleta de Nested Loops y detenerse para revisión visual. Rama `feature/visual-data-flow`, HEAD `92572b6`. Sin commit, push, PR, merge ni despliegue; Sort Merge permanece intacto.
- **Laboratorio:** `http://127.0.0.1:8765/#hash-join-premium`, enlace propio dentro de HASH JOIN Engine. Dos tablas premium, Hash Engine, memoria con buckets individuales, filas residentes, compuerta para NULL/clave ausente, comparación por referencia lógica y Results. Se reutilizan OraclePremiumGraphics y el PNG image_gen local aprobado; no se regeneraron activos ni se añadieron dependencias.
- **Modelo:** un timeline de OracleHashJoinEngine alimenta escena, Developer, plan conceptual, Internals, resultados e inspector. Los buckets son exactamente las claves no nulas de su Map. HASH_PROBE solo transporta la fila Probe y muestra las coincidencias `matches`; Build permanece residente. HASH_BUILD y EMIT_ROW confirman estado al llegar. SPILL_TEMP solo muestra la marca declarada, sin inventar escrituras, expulsiones, relecturas ni otras transferencias. No hay función hash, colisiones ni métricas de comparación inventadas.
- **Gráficos:** tubos cian/azules con geometría única; datos ámbar en tránsito, esmeralda en recepción/coincidencia, coral para ausencia y gris en reposo. IDs persistentes, orientación tangencial, acoplamientos y luz ligados al progreso. La unión de entrada/Hash Engine mantiene el mismo punto; la llegada Build coincide con la tarjeta residente. La unidad de comparación permanece inactiva durante Build.
- **Validación:** 38 pruebas pasan (37 anteriores + nueva suite específica con tres escenarios, duplicados 2×2, NULL y clave inexistente; 101 progresos por evento). Chrome verificó 175 posiciones con error geométrico cero, resultados Retail/Finanzas/Warehouse de 3/3/5 pares y 3/3/4 residentes. Pause conservó progreso/SVG 500 ms; Resume, Previous/Next/Reset y selección directa funcionaron. Cambio de velocidad en marcha conservó progreso inmediato y luego avanzó; ejecuciones completas 1×/4× produjeron los tres pares Retail.
- **Responsive/accesibilidad:** 375/768/1440 en claro/oscuro sin overflow de documento. Panorama interno móvil con seguimiento. Reduced motion emulado: Play deshabilitado, cero animaciones, Next manual operativo. Clic + Space sobre Next avanzó dos eventos con foco visible. Preferencias restauradas. El SVG premium no duplica IDs; se registraron tres IDs preexistentes fuera de alcance en Architecture Explorer, sin modificar ese módulo.
- **Preservación/seguridad:** hashes de código y activos anteriores intactos salvo `assets/portal.js`, que integra ruta/carga/navegación. Motores, escenarios y Buffer Cache/Nested Loops/Hash clásico/Comparison/Sort Merge conservan sus bytes. 97 recursos locales HTTP 200. Sintaxis, HTML, merge markers, `git diff --check` y escaneo heurístico de secretos sin hallazgos en runtime nuevo/modificado.
- **Evidencia real:** `/tmp/academy-sprint9-2-2/`, 30 PNG (25 posiciones 0/25/50/75/100 de cinco recorridos de prueba más ausencia, inspector, TEMP, Warehouse y Reset), JSON de navegador/metadata y resultados Node. MP4 final `hash-join-premium-1x.mp4`: H.264, 2696×1350, 30 fps, 48,93 s, 3.838.841 bytes, SHA-256 `53729d66268efc012f51c3334734f8299a6de6767a6ea12565169dbcc28dd7ec`. Decodificación completa correcta, sin audio. Pause grabado conservó progreso `0.3559069767441881` durante 1801 ms. Solo se capturó la propia pestaña local; recorder inactive, pista ended, video separado y acceso liberado. Conversión local con ffmpeg existente. Sin transmisión externa ni código de captura en el runtime.
- **Archivos/entrega:** nuevos renderer, UI, CSS y prueba de Hash premium; integración en portal; informe `docs/SPRINT_9_2_2_VALIDATION.md`, JSON `docs/validation/sprint-9.2.2-results.json`, ROADMAP, PROJECT_CONTEXT, inventario de activos y este handoff. La evidencia temporal conserva el tar final y el WebM original. La escena está optimizada para los tres datasets actuales; nuevas cardinalidades de buckets requieren revisar layout.
- **Estado final:** Chrome recargado en Premium Hash Join, tema oscuro, Retail, Reset y 1×, Play enfocado, DevTools cerradas. Encuadre de revisión al 80 % del navegador para ver toda la arquitectura. Se eliminaron los helpers de captura al recargar; sin captura activa. Siguiente actividad: revisión visual personal del usuario. No continuar con Sort Merge ni acciones Git sin autorización.

## Continuación autónoma Sprint 9 — 2026-12-10

El usuario autorizó todos los incrementos pendientes en el texto adjunto `f246b63f-7a1a-416d-8ea6-3d3ecb926e80`, secuencialmente y sin aprobaciones por laboratorio. Preservar el trabajo anterior en `feature/visual-data-flow`; sin commit/push/PR/merge. Base anterior copiada en `/tmp/academy-sprint9-complete/baseline/`.

Avance: Sort Merge y JOIN Comparison implementados y comprobados en navegador; se corrigió la carga repetida de scripts que reiniciaba prefijos SVG entre instancias. Comparación revalidada con IDs locales, 65 posiciones y nueve comparaciones de resultados. Workarea/TEMP migrado al reloj rAF compartido y a rutas SVG de ida/retorno idénticas; 80 posiciones exactas, Pause/Resume/Reset/velocidad, 375/768/1440 ambos temas y reduced motion comprobados. 42 suites en ese checkpoint. Optimizer implementado en progreso de validación (43 suites). Ver `docs/SPRINT9_EXECUTION_STATUS.md` y `docs/SPRINT9_INDEX_ACCESS_COVERAGE.md`.

Quedan Diagnostics, Performance What-If, inspector común, Presentation/catálogo/integración global, pruebas integrales, evidencias y documentación final. No confundir este checkpoint con finalización del Sprint. Los modelos educativos no se modificaron. Evidencias fuera del repositorio.

### Checkpoint integración Sprint 9 (continúa activo)

Ya implementados/validados incrementalmente: Sort Merge, JOIN Comparison, Workarea/TEMP, Optimizer, Diagnostics, What-If A/B e inspector común. 9.4 tiene las brechas del motor documentadas, sin inventar B-Tree/ROWID/Unique/Range. Las 48 pruebas actuales pasan (`/tmp/academy-sprint9-complete/global-node.txt`).

Integración adicional validada: cinco flujos AI (50 posiciones exactas), Architecture Explorer (relaciones sin paquetes inventados), HASH JOIN original (175 posiciones exactas). Cada uno pasó controles, 375/768/1440 ambos temas y reduced motion. Se corrigieron overflow de hallazgos diagnósticos y la grilla de Architecture; los SVG de Architecture/Challenges ahora usan prefijos aislados.

En curso: vistas narrativas originales de JOIN y Motor Interno convertidas a snapshots premium sin convertirlas en eventos nuevos; catálogo premium con 15 enlaces; Presentation Mode ya soporta escenas reales y el reloj original, falta prueba integral. No entregar todavía. Quedan QA de estas vistas y del catálogo/Presentation, regresión conjunta de los 15 capítulos, evidencias adicionales/video si es posible, rendimiento/recursos/secretos/diff y documentación final.

Copia de evidencia verificada: `/tmp/academy-sprint9-complete/{sort,comparison,workarea,optimizer,diagnostics,whatif,ai,architecture,legacyHash}/`. Los JSON de navegador registran posiciones, resultados, controles y anchos. Último Hash original: 175 posiciones, todos los controles true, reduced true/disabled/index1/0 animations. El helper de navegador espera estabilización tras el barrido de cientos de SVG antes de medir Resume; Node prueba el reloj con scheduler determinista.


## Cierre técnico de Sprint 9 — 2026-12-10

Este cierre reemplaza los checkpoints «en curso» anteriores. Autorización global del usuario cumplida para las migraciones compatibles; sin commit/push/PR/merge, rama `feature/visual-data-flow`, HEAD `92572b6`. Se preservó el trabajo previo. **No iniciar publicación ni acciones Git.**

- Implementados Sort Merge, JOIN Comparison, PGA/Workarea/TEMP, Optimizer, Execution Plan Diagnostics, What-If A/B y Visual Execution Inspector. Integrados los cinco flujos AI, relaciones Architecture, Hash original, snapshots narrativos, catálogo de 15 entradas y 12 fuentes Presentation. Biblioteca aditiva `OraclePremiumGraphics` y escena/rutas comunes; sin motores/datasets existentes modificados ni dependencias nuevas.
- 9.4 conserva una brecha real: no existen modelos B-Tree/Unique/Range/ROWID. Se mejoró la cobertura lógica existente y se documentó en `docs/SPRINT9_INDEX_ACCESS_COVERAGE.md`. No atribuir una traza física a operadores importados o alternativas educativas.
- 48 archivos de prueba Node pasan, 0 fallan. 40 archivos existentes de modelos/contenido mantienen sus hashes; escena Buffer y renderer Nested aprobados preservados. Paridad Hash dedicada de 380 snapshots.
- Geometría nativa SVG, resultados, controles, independencia A/B, selección y replay comprobados. 375/768/1440 en ambos temas; reduced motion con 0 animaciones y pasos manuales. Presentation comparte progreso y pausa exacta; teclado nativo Tab/Shift+Tab/flecha/Escape y foco tras rerender. 30 rutas, Back/Forward, 126 solicitudes de recursos locales verificadas, 0 IDs/ARIA rotos/errores de runtime.
- Corregidos carga repetida de scripts/prefijos SVG, overflow móvil de Diagnostics/Architecture, etiquetas de paquetes largos, colores de permisos denegados y orden de capas de bloques recibidos. El último ajuste coloca la copia residente sobre el cristal/acoplamiento, conservando ID/puerto/color y trayectoria. Se revalidaron Workarea, What-If, 12 escenas Presentation y navegación después del ajuste.
- Evidencia real en `/tmp/academy-sprint9-complete/`: 32 PNG iniciales más captura real `final-evidence/workarea-received-final.png`; 13 MP4 de pestaña real a 1×, 468,76 s totales, todas las secuencias completas con Pause/Resume, sin audio. WebM/TAR/metadata/SHA y decodificación correcta. La captura inicial acabó y liberó todas las pistas; no se transmitió.
- **Pendiente audiovisual específico:** los MP4 TEMP/What-If preceden al último ajuste de orden de capas. La revisión automática rechazó iniciar otra captura porque interpretó que la autorización explícita solo cubría Nested Loops. Se solicitó autorización específica mediante pregunta asíncrona. No eludir el bloqueo ni presentar esos dos MP4 como prueba del orden de capas final. Si el usuario autoriza, cargar helpers manuales `tests/browser-premium-capture.js` + `tests/browser-premium-evidence.js`, iniciar captura solo de la propia pestaña, ejecutar `OraclePremiumEvidence.reception()` y guardar/consolidar las dos tomas nuevas; verificar liberación y volver al catálogo Reset/1×. Las tomas iniciales siguen siendo evidencia real válida del movimiento y resultados.
- Informe/inventario/limitaciones: `docs/SPRINT9_FINAL_VALIDATION.md`; resultados condensados `docs/validation/sprint9-final-results.json`. ROADMAP, contexto, arquitectura, contrato premium y activos actualizados. Escaneo heurístico sin candidatos, sintaxis correcta, HTML no vacío, sin merge markers, diff limpio.
- Estado de entrega verificado: Chrome en `http://127.0.0.1:8765/#premium-tour`, tema oscuro, sin captura activa, fuentes reiniciadas a 1× y servidor local activo (sesión 2990). El siguiente paso es revisión visual integral del usuario; aprobación/publicación no se infiere de las pruebas técnicas. No se probó Oracle ni despliegue Pages/Safari/Firefox.


## Transformación visual transversal — 2026-12-10

Solicitud vigente: el usuario pidió implementar autónomamente coherencia premium en los 15 capítulos, además de las seis tarjetas JOIN. Esta continuación preserva el árbol anterior en `feature/visual-data-flow`, HEAD `92572b6`; sin commit, push, PR, merge o publicación.

- Implementados 13 SVG conceptuales (anatomía, seis JOINs, tres casos, tres métodos DBA), grafo premium compartido Architecture/Challenges y tratamiento de tarjetas de apoyo/catalogo/evaluación/AI/Performance. En el arranque final hay 132 superficies tratadas. Venn solo secundario; puntos 2D vectoriales conservan coordenadas/ranking y se distinguen de datos transportados.
- Mini demostraciones JOIN manuales leen `dataset(type)` original: 3/4/4/5/12/3 resultados y 0/1/1/2/0/1 filas con NULL. Cuatro snapshots narrativos, selección de cada resultado y procedencia, Reset y enlace al simulador. Sin motor/timeline/eventos nuevos. CROSS no compara claves; SELF identifica EMPLEADOS e/j también en encabezados del simulador.
- Grafo: conserva nodos/aristas/IDs, controles y evaluador. 20 relaciones nativas por rutas ortogonales que evitan cuerpos; posiciones manuales y nudge real de 12 unidades funcionan. Solapamientos sin ruta mantienen selección textual. Foco y panorama conservados tras rerender; Enter/Tab/Space nativos comprobados.
- Biblioteca aditiva: `premium-concept-graphics`, `premium-architecture-graphics`; UI `premium-concept-guide`, `premium-visual-unification`, `premium-visual-focus`; CSS `premium-visual-unification.css`. Portal v15. No se regeneraron activos ni se añadieron dependencias. Se excluyen las raíces aprobadas de Buffer/Nested/Hash; sus archivos y motores permanecen preservados.
- 50 suites Node pasan (48 previas + dos nuevas). Chrome: 15 capítulos, 30 rutas, cero IDs duplicados/ARIA rotos/errores, 1440/768/375 ambos temas sin overflow. Reduced motion con cero animaciones y demos manuales. Buffer/Nested/Hash: cinco posiciones exactas por escena, Pause/Resume/velocidad/Next/Reset correctos. Verificación en frío confirma endpoints de rutas conceptuales definidos y las 132 superficies.
- Evidencia: `/tmp/academy-visual-consistency/`: 15 capturas antes, 26 capturas finales después, versiones intermedias en `iterations/`, galería local `comparison.html`, JSON de navegador, hashes y logs Node. Capturas reales mediante Chrome DevTools, sin recrearlas. No se inició captura de video ni se solicitó otro permiso; la toma MP4 pendiente del turno anterior es histórica y no forma parte de esta solicitud.
- Informe e inventario: `docs/SPRINT9_VISUAL_UNIFICATION.md` y `docs/validation/sprint9-visual-unification-results.json`. Contrato premium, arquitectura, contexto, roadmap, activos y estado Sprint 9 actualizados. La brecha B-Tree/ROWID/Unique/Range permanece; tampoco se inventaron módulos de CTEs/subconsultas/ventanas ausentes del contenido actual.
- Entrega: aplicación en `http://127.0.0.1:8765/#como` para revisar la guía, con catálogo `#premium-tour` accesible; tema oscuro, movimiento normal y laboratorios Reset/1×. Helpers de QA retirados mediante recarga, servidor 2990 activo. La revisión visual definitiva y las acciones Git siguen reservadas al usuario.

## Auditoría final de publicación de Sprint 9 — 2026-12-10

**Resultado vigente: NOT READY.** El usuario solicitó auditoría integral y detenerse al entregar; no implementar funcionalidades ni realizar acciones Git. Esta sección reemplaza recomendaciones previas de publicación. Rama `feature/visual-data-flow`, HEAD y referencia local `origin/main` `92572b6`; no se hizo fetch, commit, push, PR, merge o publicación.

- Se reejecutaron 50 archivos de prueba: 50 pasan, 0 fallan; Node v25.6.0, 2029,25 ms. Sintaxis de 156 JS y dos inline correcta. No se cambió producción ni tests: 189 archivos preservan hashes respecto al inicio de la auditoría.
- Chrome real: 12 controladores y cinco variantes AI; 1414 comprobaciones geométricas ampliadas más 20 en Presentation, error cero; identidad disponible, Event Inspector sincronizado tras microtask, Pause/Resume/Previous/Next/Reset/velocidad/selección directa correctos. Nueve combinaciones JOIN equivalentes y What-If A/B independiente, Optimal/One-Pass/Multi-Pass. 30 rutas, 15 capítulos, seis JOINs, 12 fuentes Presentation, teclado nativo, 375/768/1440 ambos temas y reduced motion manual correctos; cero errores/IDs/ARIA rotos.
- **S9-A01, alta:** Buffer Cache sigue `playing:true` al pasar de `#buffer-cache-io` a `#como`; progreso 0,149929 → 0,259333 durante 450 ms fuera de su ruta. Falta cancelación por navegación/visibilidad en `ui/buffer-cache-lab.js`.
- **S9-A02, alta:** Architecture Explorer sigue `playing:true` al ir a Challenges; progreso 0,079250 → 0,270667. En `ui/architecture-explorer.js:183`, el prefijo `#architecture-` incluye erróneamente Challenges. Se pausaron manualmente ambos tras comprobarlos. No se corrigieron por tratarse de auditoría.
- **S9-A03, media:** seis paneles internos Developer/Execution Plan/Internals de Comparison siguen planos marrones (`rgb(36,31,29)`), aunque su carcasa y escena son premium. **S9-A04, media:** CI solo comprueba HTML/marcadores, no las 50 pruebas; falta regresión de cancelación. S9-A05 corrige solo resúmenes documentales 48/50; S9-A06 registra pausas puntuales medidas.
- Rendimiento medido local con DevTools, sin throttling: FCP 412 ms, DOMContentLoaded 421 ms, loadEventEnd 1681,3 ms; no equivale a readiness total ni Pages. Nueve muestras de 4/5 s: p95 rAF 11–21 ms escritorio y 11–20,7 ms a ancho 375. Comparison registró 3 long tasks/200 ms y máximo intervalo 101,1 ms. No se midieron CPU/GPU, móvil físico, FPS presentados ni fugas prolongadas.
- Inventario de entrada: 229 archivos regulares, 70 nuevos/32 modificados respecto a origin/main local. 12 gráficos/10,23 MiB, dos PNG nuevos/4,21 MiB. Sin gráficos idénticos, secretos candidatos, dependencias runtime externas, marcadores o errores de diff. Ningún MP4/WebM/MOV ni captura QA dentro del repositorio. Activos antiguos con referencias de fallback conservados.
- Documentación vigente alineada con NOT READY y 50 pruebas. Futuros **no implementados**: B-Tree/ROWID físicos, Index Unique Scan, Index Range Scan, subconsultas, CTEs y funciones de ventana como módulos dedicados.
- Entregables: `docs/SPRINT9_PUBLICATION_AUDIT.md`, `docs/validation/sprint9-publication-audit-results.json` y CSV de inventario. Evidencia cruda en `/tmp/academy-sprint9-final-audit/`; comparativas anteriores en `/tmp/academy-visual-consistency/`. No se grabó video; los MP4 históricos TEMP/What-If no prueban el último ajuste de recepción.
- Aplicación dejada abierta en `http://127.0.0.1:8765/#premium-tour`, oscuro, movimiento normal, 12 fuentes Reset/1×, sin helpers QA ni DevTools/emulación. Almacenamiento previo restaurado y servidor 2990 conservado. No iniciar nueva tarea ni corregir los hallazgos sin una solicitud posterior. Siguiente trabajo recomendado: corregir S9-A01/A02 y su cobertura, resolver/aceptar S9-A03, cerrar S9-A04 y revalidar antes de publicación.

## Preparación de publicación — detenida antes del commit

El usuario autorizó explícitamente `git fetch origin`, un commit con mensaje `feat: introduce premium visual execution and data flow experience`, push sin force de `feature/visual-data-flow` y PR hacia main con título `feat: Premium Visual Execution & Data Flow — Sprint 9`. **Condición expresa: si hay un hallazgo bloqueante, detenerse antes del commit.** No autorizó merge ni Sprint 10.

- `git fetch origin` ejecutado correctamente. Rama `feature/visual-data-flow`; HEAD y `origin/main` actualizado siguen en `92572b64cdd5f906ae63764edcbdcfdf7122f935`, divergencia 0/0. Sin entradas de conflicto ni marcadores; `git diff --check` correcto.
- Revisado `docs/SPRINT9_PUBLICATION_AUDIT.md`: continúa **NOT READY**. S9-A01 y S9-A02 siguen abiertos. Los hashes de `ui/buffer-cache-lab.js` y `ui/architecture-explorer.js` coinciden con la versión donde se reprodujeron los fallos; falta cancelación de Buffer al salir y Explorer sigue permitiendo `#architecture-challenges` por prefijo. No se corrigió ni se revalidó como resuelto ninguno de los dos.
- Reejecución completa: 50 archivos de prueba, 50 pasan, 0 fallan/omitidos, 17085,25 ms. Sintaxis de 156 JS y dos inline correcta. El pase no cubre los bloqueos de navegación ya documentados.
- Inventario: 232 archivos regulares, ninguno fuera del inventario de Sprint 9 y sus tres informes de auditoría. Los 189 archivos de producción/pruebas siguen idénticos a la auditoría; incluye los recursos relativos y estructura estática ya validados para Pages, sin un despliegue nuevo. La adición de AGENTS sobre el contrato premium corresponde a Sprint 9 y se conserva.
- 12 gráficos, 10 726 392 bytes (10,23 MiB); sin capturas QA fuera de assets, MP4/WebM/MOV o archivos de captura empaquetados dentro del árbol. Escaneo de 224 textos sin candidatos de secretos ni merge markers. No se añadieron dependencias ni archivos temporales al repositorio.
- Resultado: **STOPPED BEFORE COMMIT** según la condición del usuario. Sin staging, commit, push, PR o merge; árbol con los cambios de Sprint 9 pendientes. La autorización de publicación no equivale a aceptar o cerrar S9-A01/A02. No crear un PR presentando la versión como lista mientras sigan abiertos.
- Evidencia de este preflight fuera del repositorio: `/tmp/academy-sprint9-publication-preflight/checks.json` y `/tmp/academy-sprint9-publication-preflight-node.txt`. Solo se actualiza este handoff; informe de auditoría y código permanecen sin cambios. Siguiente paso: resolver y revalidar los bloqueos antes de retomar la publicación autorizada. No ejecutar merge ni iniciar Sprint 10.

## Corrección autorizada de S9-A01/S9-A02 — 2026-12-11

**Estado vigente: READY WITH CONDITIONS. A01 y A02 cerrados y revalidados.** El usuario autorizó corregir directamente y validar integralmente, pero prohibió commit/push/PR/merge; la publicación autorizada antes no se retoma. Rama `feature/visual-data-flow`, HEAD `92572b6`, main intacto. No iniciar Sprint 10.

- Añadido `ui/playback-lifecycle.js`: propiedad por hash exacto/fuente modal, 14 entradas (12 fuentes + dos narrativas), pausa por navegación, historial, catálogo, visibilidad/pagehide/reduced motion y Presentation. No tiene clock/timeline/resultados. Play explícito embebido activa la ruta; APIs inactivas se bloquean. Las rutas vía pushState/replaceState emiten `academy:route-change`.
- Buffer cancela sus timeouts y RAF sin perder la posición; generaciones invalidan callbacks cancelados incluso después de Resume. Scheduler RAF existente comprueba además actividad antes de dibujar. Los pares A/B conservan ambos tracks y generación al completar; no hay otro controlador de animación.
- Explorer ya no considera Challenges por prefijo ni restablece Retail al volver a su ruta genérica. El grafo/escenario Finanzas, índice y progreso sobreviven a Challenges y Back/Forward. Se invalidan ajustes tardíos de scroll/foco del portal. El decorador visual evita asignaciones redundantes a capítulos inactivos: mismo aspecto, sin mutaciones por otro laboratorio.
- 50 suites existentes + tres nuevas = **53/53**, sin fallos/omitidas; ejecución final 3448,93 ms. Suites reales Buffer/Architecture con modelos y scheduler controlado; contrato común para 12 fuentes, visibilidad, reduced motion, callbacks tardíos, registros repetidos y A/B. Harness sin dependencias. Sintaxis: 162 JS y dos inline correctos.
- Chrome: 12 contextos con pausa exacta, cero mutaciones en DOM inactivo, resultados estables, Play inactivo bloqueado, Back/Forward, retorno sin autoplay, Resume y Reset. 12 fuentes Presentation, 36 cambios rápidos, tracks sync/independientes, 1200 registros sin acumular listeners. Ocultación real mediante pestaña vacía propia en Buffer/Explorer: pausa estable al volver; pestaña de prueba cerrada.
- 30 rutas, 15 capítulos, seis JOINs, escenario Challenge 100/100, ambos temas a 375/768/1440, reduced motion con posición exacta en 12 fuentes y cero animaciones. 1414 posiciones geométricas con error cero más 20 en Presentation; sin errores runtime/IDs/ARIA rotos. Teclado nativo Enter/Tab/Shift+Tab/flechas/Escape y foco comprobados.
- **Preservación:** 41 archivos de simulation/content y 64 gráficos/estilos con hashes idénticos al inicio. OraclePremiumGraphics, PNG, renderers de escenas y geometría intactos. En `animated-data-flow-renderer.js` cambia solo el scheduler; prefijo de dibujo idéntico al working-tree aprobado (no comparar con HEAD, que aún no incluye los gráficos locales de Sprint 9).
- Rendimiento repetido local con DevTools, sin throttling: nueve muestras de 4/5 s; FCP 320 ms y loadEventEnd 1616,1 ms, sin equivalencia con readiness/Pages. Comparison: mediana/p95 rAF 19/21 ms, dos long tasks/144 ms; Buffer escritorio tuvo un intervalo rAF 260,1 ms sin longtask asociada. No es A/B controlado ni FPS presentados; no se midieron CPU/GPU, móvil físico o fugas prolongadas. Registrar sin prometer fluidez perfecta.
- **Pendientes conservados:** S9-A03 (seis paneles secundarios planos, armonizar o aceptar explícitamente); S9-A04 parcial (regresiones añadidas, workflow CI aún solo HTML/marcadores). No se cambiaron esas áreas por la restricción de preservar el diseño y resolver A01/A02. La publicación queda condicionada a ambos; no READY sin matices.
- Actualizados auditoría y resultados estructurados, inventario, roadmap/contexto/arquitectura/contrato/handoff y notas de validación. Evidencia en `/tmp/academy-sprint9-lifecycle/`; JSON crudo, ready, tests, static y preservación. Auditoría anterior respaldada allí antes de reescribirla; las mediciones antiguas no se presentan como prueba actual. Sin video nuevo; imágenes/MP4 QA siguen fuera del repositorio.
- Futuros no implementados: B-Tree/ROWID, Index Unique/Range Scan, subconsultas, CTEs y ventanas dedicados. Accesibilidad formal, arranque frío offline, otros navegadores/dispositivos y despliegue publicados no certificados; no se añade backend, service worker o dependencia.
- Aplicación abierta en `http://127.0.0.1:8765/#premium-tour`, 12 fuentes y dos narrativas pausadas, Reset/1×, propietario nulo, sin helpers QA tras recarga. Tema previo del usuario restaurado (claro); DevTools/emulación cerrados y servidor 2990 activo. Detenerse en la auditoría actualizada. No ejecutar acciones Git.


## 2026-12-11 — Cierre definitivo Sprint 9 y publicación autorizada

**Estado vigente: READY para publicar rama/PR.** Esta solicitud sustituye la prohibición de commit/push/PR del checkpoint anterior. Se autoriza el commit exacto `feat: introduce premium visual execution and data flow experience`, push normal y PR hacia main desde `feature/visual-data-flow`. No merge, main directo ni Sprint 10. Este handoff se escribe antes del commit; hash/URL/checks remotos se registran en el PR y entrega para no generar autorreferencias en el commit.

- Seis paneles secundarios Comparison: Developer A/B e Internals A/B corrigen inconsistencia visual/incumplimiento premium. Execution Plan A/B corrige además el defecto funcional del resaltado por texto: ahora usa tipos de evento nativos. TABLE ACCESS de Merge muestra sus eventos de acceso ya existentes. Ámbar con bordes/texto, contraste en claro, etiquetas accesibles y paso actual. Futuro opcional: plegado/densidad de paneles.
- Optimización acotada: conservar panorama/stack y SVG del track sin cambio, invalidar por timeline/índice; no reconstruir tablas por fases gráficas, no escribir controles/textos iguales; Inspector conserva fase y selector de track. Sin cambios de motores, eventos, paths ni PNG aprobados.
- Workflow existente ejecuta Node/sintaxis/todas las suites en push/PR, sin npm ni nuevas acciones. 53 suites previas + una de conservación de escenas = **54/54**. Regresión ampliada para todos los operadores/eventos/escenarios con explicaciones que no incluyen el nombre del operador.
- Chrome: 15 capítulos, 30 rutas, seis JOINs, 12 fuentes Presentation, 36 cambios rápidos, controles, independencia/sincronía A/B, progreso, Back/Forward, Inspector `build:c1`, 375/768/1440 claro/oscuro, reduced motion. 1.414 posiciones nativas +20 Presentation = **1.434**, error de centro cero; 65 posiciones Comparison adicionales tras el último ajuste de operador. Ocultación real Comparison detiene ambos tracks y conserva exactamente el estado al regresar, sin autoplay. A01/A02 y su evidencia previa preservados.
- Medición local 6 s/1440/1×, misma posición inicial Hash/Merge: referencia mediana/p95 19,9/30,3 ms, 11 SVG y 1001 mutaciones; final estabilizado 10/11 ms, 5 SVG y 726 mutaciones. Las muestras intermedias todavía registran tareas largas (hasta 109 ms y rAF 120,2 ms); no se ocultan ni se certifica ausencia de pausas. Sin medición física móvil, CPU/GPU o sesiones largas.
- 41 archivos content/simulation y 45 renderers de escenas/ilustraciones (excluido el renderer secundario Comparison corregido) conservan hashes del inicio de este cierre. Recursos locales aprobados intactos: 10,23 MiB en total, PNG premium 4,21 MiB. QA temporal fuera del repositorio en `/tmp/academy-sprint9-closeout/`; el log conserva una aserción exploratoria adelantada a la microtarea de decoración, repetida correctamente sin errores de aplicación.
- Auditoría y JSON/CSV actualizados. Fetch origin correcto, base `92572b6`, sin divergencia/conflictos. Revisar manifiesto de staging, diff, secretos, sintaxis e inventario antes del commit; verificar árbol limpio, push y checks reales después. La aplicación se deja en Comparison, Reset/1×/pausada, sin helpers QA ni DevTools, con tema previo claro y servidor local activo.
- Pendientes no implementados: B-Tree/ROWID físicos, Index Unique/Range Scan, subconsultas, CTEs y ventanas dedicados. Accesibilidad sin certificación WCAG exhaustiva, atajos heredados en formularios/panorama, arranque frío offline no garantizado. No se validan Safari/Firefox ni móvil físico. Siguiente actividad: revisión del PR y sus checks; no ejecutar merge sin autorización.

Observación final de recursos: Chrome mostró «High memory usage · 828 MB» para la pestaña tras QA. Indicador del navegador sin atribución, GC controlado ni serie temporal; no demuestra fuga. Documentado en auditoría como perfil futuro, sin cambios amplios de carga/caché en este cierre.


## 2026-12-11 — Sprint 9 integrado y publicación pública verificada

**Estado vigente: INTEGRADO Y PUBLICADO.** El usuario autorizó expresamente el squash del PR #12, validación de main/Pages y cierre documental en rama/PR separados. No se inicia Sprint 10.

- Preflight remoto: PR #12 OPEN, base main, origen feature/visual-data-flow, un único commit `5a126ec066c13c5b59a08d52f663dae8a331a41a`, 116 archivos, 4/4 checks SUCCESS y 54/54 CI. READY en la auditoría; sin conflictos, reglas/revisiones obligatorias pendientes ni commits inesperados. Squash permitido, sin bypass administrativo; eliminación automática de rama desactivada y no solicitada.
- Squash autorizado: PR #12 **MERGED** el 11-12-2026, commit funcional **`cdfff0b4e5500a8a4f041ce17d5fe6486c3c1ff3`**, asunto `feat: premium visual execution and data flow experience — Sprint 9 (#12)`. `feature/visual-data-flow` se conserva local/remotamente. No force push ni cambios directos en main.
- `git fetch origin`, main local por fast-forward al squash; árbol idéntico al feature aprobado, 116 archivos integrados, main/origin/main sincronizados y árbol limpio antes del cierre documental.
- Post-merge: `node --test tests/*.test.js` **54/54**, cero fallos/omitidas, 3836,68 ms locales. Sintaxis **164 JS + dos inline**; entrada, referencias locales, secretos heurísticos, marcadores y diff correctos. CI de main verde: https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/48825832072.
- Pages del squash **built** y [workflow SUCCESS](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/48825828521). URL: https://ptorresr.github.io/oracle-sql-engine-academy/. Comprobación HTTPS independiente: **133/133 archivos runtime HTTP 200, byte por byte idénticos a main**. Evidencia API y hashes en `/tmp/academy-sprint9-release/`.
- Chrome público: 15 capítulos/30 rutas, seis JOIN y todos los premium (Buffer, Nested, Hash, Sort, Comparison, PGA/TEMP, Optimizer, Diagnostics, What-If), 12 contextos y fuentes Presentation, selección directa, Pause/Resume/Reset/pasos/velocidad, A/B, navegación y retorno pausado. 1.414 posiciones nativas +20 Presentation = **1.434**, error de centro cero. Visual Inspector selecciona `build:c1`, conserva identidad entre .25/.75 y refleja `5 · HASH_BUILD`.
- Se conserva un fallo exploratorio del helper `single()` por comprobar solo `progress` tras 500 ms. Prueba explícita: pausa exacta en evento 1/p0,9013846; Resume llega a evento 2/p0,7681538. El criterio correcto compara índice y progreso; repetición completa correcta con ese criterio. No hay defecto de Resume ni cambios de aplicación. Sin errores de runtime/console.error o recursos HTTP fallidos detectados en el alcance observado.
- Seis PNG reales fuera del repositorio: portada, Buffer Cache en tránsito (Presentation), Hash Build, Comparison, LEFT JOIN/NULL y Presentation Hash. Galería y datos en `/tmp/academy-sprint9-release/`; los archivos temporales pueden desaparecer al limpiar /tmp. No se concedió permiso persistente de descargas múltiples; la evidencia disponible y los resúmenes observados quedan guardados localmente.
- Cierre documental en `feature/sprint9-release-docs` y PR específico, limitado a ROADMAP.md, PROJECT_CONTEXT.md y SESSION_HANDOFF.md. Registra el squash funcional y validación pública; ningún cambio de código, activos, eventos ni modelos. El informe de publicación previo al commit conserva su corte histórico.
- Entrega: aplicación pública en Buffer Cache, reiniciada/pausada a 1×, fuera de Presentation, sin helpers temporales ni DevTools; restaurar tema y progreso anteriores al finalizar QA. Mantener servidor localhost existente; no capturar otras pestañas ni iniciar Sprint 10.

**Limitaciones preservadas:** pausas ocasionales de cadencia, indicador orientativo de memoria alta de Chrome, mediciones limitadas al entorno evaluado; móvil físico no validado, WCAG exhaustivo pendiente, arranque frío offline no garantizado. Sin atribución de memoria/GC o diagnóstico de fuga. B-Tree/ROWID, Index Unique/Range Scan, subconsultas, CTEs y funciones de ventana dedicados continúan como trabajo futuro no implementado.

Siguiente actividad: uso/revisión de la versión pública. No comenzar Sprint 10 sin una nueva solicitud.


## 2026-12-11 — Master Release autorizado, bloque A

La nueva solicitud sustituye la restricción histórica de no comenzar Sprint 10. Rama `feature/academy-master-release` desde main/origin/main `b4c0ce8`; bloques A–H autorizados, commits funcionales locales y PR consolidado al terminar. Sin merge final. Checkpoint detallado: `docs/MASTER_RELEASE_PROGRESS.md`.

Base aditiva: semántica SQL ternaria, snapshots inmutables, metadatos/rutas y montaje perezoso con los controles y escenas premium existentes. Modelos S9 intactos. Índices: Btree/Unique/Range/Full/FastFull/Skip/ROWID/TableFull/Optimization/Comparison, tres datasets, cobertura y distribución configurables, caché FIFO respaldada por OracleBufferCacheEngine. ROWID y bloques son sintéticos; no simulan almacenamiento privado ni costes Oracle. Se corrigió un fallo de inicialización diferida detectado en Chrome y el orden lógico de resultados de FTS.

Validación ejecutada: 56/56 suites antes de añadir prueba de integración (ésta también pasa individualmente); 785 posiciones SVG en Chrome con error cero, pausa exacta/reanudación, pasos/reset/velocidad. Viewports iframe reales 375/768/1440, ambos temas, sin overflow de página. Una captura real en `/tmp/academy-master-release/index-btree.png`. No son mediciones en móvil físico; contraste/teclado/reduced/lifecycle se validan de nuevo en H. Siguiente: B subconsultas, luego C–H sin aprobaciones individuales.


### Master Release — bloque B integrado

Subconsultas no correlacionadas/correlacionadas/escalares, EXISTS/NOT EXISTS/IN/NOT IN/ANY/ALL. Conjuntos declarado, único, vacío y con NULL; escalar múltiple produce error explícito sin resultado parcial. Correlación rotulada lógica, sin imponer ejecución física por fila. Recepción individual de resultados internos y Developer con ambas entradas completas. Core.read conserva la fila recibida en el operador.

58/58 suites (108 configuraciones específicas). Chrome: 1.355 posiciones, error cero, Pause/Resume y navegación pausada; 375/768/1440, claro/oscuro sin overflow. Captura `/tmp/academy-master-release/subqueries.png`. Continuar bloque C y después D–H. Las validaciones globales de teclado/reduced motion/Presentation siguen pendientes.


### Master Release — bloque C integrado

WITH, CTEs múltiples/dependientes, dos referencias UNION ALL (inlining/materialización conceptual), recursión Oracle con SEARCH/CYCLE y profundidad acotada; pushdown/view merging para proyección simple y unnesting a semijoin, sin prometer decisiones del CBO. 59/59 suites; equivalencia por valores/identidad, duplicados, terminación y ciclos. Chrome: 890 posiciones/178 transferencias/error cero; controles, pausa al navegar, responsive/temas como B. Captura `/tmp/academy-master-release/cte-recursive.png`. Siguiente: D analíticas y marcos, después E–H.


### Master Release — bloque D integrado

Once funciones analíticas con identidad original, particiones, empate/ranking, NTILE con reparto de resto, vecinos, frames ROWS/RANGE numéricos ASC y límites explícitos. SQL filtra salary IS NOT NULL antes de OVER; RANGE compara unidades del salario y peers, ROWS posiciones con desempate staff_id. No se atribuyen frames a ranking/vecinos. 60/60 suites; Chrome 1.210 posiciones/error cero, controles y salida pausada, seis combinaciones viewport/tema sin overflow. Captura `/tmp/academy-master-release/window-frame.png`. Continuar E agregación/TEMP explícito y luego F–H.


### Master Release — bloque E integrado

Hash/Sort Group By, COUNT/SUM/AVG/MIN/MAX, DISTINCT global y HAVING. Memoria en unidades de grupos, FIFO de parciales reales y fase de combinación por clave con TEMP_WRITE/READ e identidades persistentes. No se presenta la fórmula de HASH_JOIN del motor S9 como agregación. Sort finaliza grupos contiguos y excluye explícitamente el coste/memoria del orden previo. Tubo TEMP alineado con datafilePort calibrado y recorrido inverso compartido; rutas genéricas reorganizadas para evitar cruces en la salida del engine.

61/61 suites. Chrome 940 posiciones/error cero, pausa exacta/reanudación/salida pausada, 375/768/1440 claro/oscuro sin overflow. Captura `/tmp/academy-master-release/aggregate-temp.png`. Continuar F Parallel Execution, G Tuning, H integración/global QA. No push hasta auditoría favorable de todos los bloques.


### Master Release — bloque F integrado

QC, productores/consumidores, TQ declaradas, DOP 2/4, distribución HASH/BROADCAST/RANGE. Cada consumidor compara localmente con igualdad SQL ternaria; HASH de distribución no se confunde con algoritmo HASH JOIN. Asignación y hash/rangos locales documentados. BROADCAST crea copias identificadas solo de B; resultados preservan cada par serial, incluidos duplicados. Flujos simultáneos por ronda, enlaces de control QC sin paquetes.

62/62 suites; 24 configuraciones y multiplicidad Warehouse 10 pares. Chrome: 815 posiciones/error cero, captura real de cuatro productores en `/tmp/academy-master-release/parallel-four-producers.png`; Pause/Resume/salida pausada y responsive/temas correctos. Siguiente G Masterclass con parser/analyzer y PairController existentes; luego H integral y PR.


### Master Release — bloque G integrado / checkpoint para H

Once casos Tuning A/B sobre nuevos motores y adaptadores de JOIN/Optimizer/Workarea S9 (eventos originales, sin alteración). OraclePlanParser/Analyzer reutilizados: fixture conceptual sin métricas observadas, texto local con origen no verificado, evidencia/hipótesis/comprobaciones separados. Gate de comparabilidad por población, pregunta e identidades/valores; diferencias solo de contadores compatibles, nunca speedup. Cuatro niveles de challenge y tres dominios por caso. Un PairController existente, un timeline por track; cambiar A conserva timeline/SVG/posición de B. UI retiene escenas genéricas y reconstruye escenas nativas JOIN solo al cambiar evento/modelo.

Chrome detectó y se corrigió un conflicto de selector: el texto del panel data-phase seleccionaba el atributo SVG homónimo y borraba su contenido. Se renombraron únicamente atributos UI a data-track-phase/state; renderers S9 intactos. También se corrigió el adaptador routesFor(timeline,index) de Nested. Los 22 tracks de los once casos recorren sus eventos y posiciones nativas sin error; JSON largo de resultados se mostró truncado en AX, no se inventa un total numérico. H debe conservar resultados en memoria y emitir agregados compactos al repetir la validación global tras sus cambios.

63/63 suites (repetir tras cierre H), responsive 375/768/1440 en claro/oscuro sin overflow. Pause/Resume/Reset, sync/independiente, B inmutable al configurar A, gate NO COMPARABLE, análisis de texto sin HTML inyectado y navegación pausada. Captura `/tmp/academy-master-release/tuning-access.png`. Todos A–G implementados en rama; no push todavía.

**Pendiente H:** actualizar catálogo/portada que conserva textos S9 de brecha de índices; enriquecer resultados legibles/plan conceptual sincronizado si procede; documentación global (PROJECT_CONTEXT/ROADMAP/ARCHITECTURE/PREMIUM_CONTRACT/modelos/auditoría), pruebas de integración/rutas/recursos y CI existente (ya usa tests/*.test.js), QA completo de 22 capítulos/62 variantes + siete rutas principales nuevas, 19 fuentes Presentation al montar todos, lifecycle/BackForward/visibility/rapidnav, Inspector/challenges/teclado/reduced, escritorio/tablet/móvil, medición real de rendimiento, regresión S9 y baseline de 1.434. Escaneo secretos, diff/check/inventario, commits H, fetch/conflictos y auditoría final. Si favorable, push feature/academy-master-release y PR consolidado, CI real. No merge sin autorización final. Dejar localhost catálogo con todos pausados/1×, sin DevTools/QA helpers. Documentar límites reales (sin DB, subset numérico, memoria en grupos, muestras S9, sin físico móvil/WCAG/offline certificado).

### Master Release — H en curso, no publicación todavía

El checkpoint operativo ampliado y los próximos pasos exactos están en `docs/MASTER_RELEASE_PROGRESS.md` (sección final). 64/64 suites; CTE antes/después fortalecidas con evaluadores independientes y fases reales del modelo. 8.118 posiciones Master nativas sin error; 69 rutas Master, 22 capítulos, 19 fuentes Presentation montadas y 21 contextos; integración (146 recursos, IDs/ARIA), lifecycle nuevo7 y S9 12 correctos. Últimos ajustes de escala SVG/encuadre, contraste y defaults Tuning requieren recarga y QA restante; no declarar READY todavía. Documentación global/auditoría/commit H/push/PR/CI siguen pendientes. No merge sin aprobación final.

## Reconciliación Premium Transparent Pipeline con Expert Release — 14-12-2026

- Rama activa `feature/oracle-ai-database-academy`, HEAD `b7ff81e`, árbol limpio al empezar. `main`/`origin/main` en `2b8f0aa` son base ancestral. `feature/visual-data-flow` acaba en `5a126ec`; su integración funcional llegó mediante squash `cdfff0b` en main.
- Las referencias `origin/*` son locales en este corte: `git ls-remote` no pudo resolver `github.com` y la API web tampoco estuvo accesible. No se afirma una nueva verificación remota ni CI de `b7ff81e`.
- Comparación selectiva de ocho archivos gráficos/estilos/pruebas: solo dos cambios de marca en Buffer Cache y Nested Loops. El Pipeline aprobado, sus estados, conectores y muestreo de ruta ya están en Expert. No se hizo merge, cherry-pick ni copia del código anterior.
- Consumidores comprobados: Buffer Cache y Nested Loops directos; Hash premium directo; Sort Merge, Workarea/TEMP y escenas Master/Expert mediante `OraclePremiumExecutionScene`; guías conceptuales y conexiones de arquitectura también reutilizan `OraclePremiumGraphics.pipeline`. Las relaciones de Property Graph usan una variante delgada `expertLogicalConnection` que conserva ruta compartida/estado para expresar dependencia lógica. Los trazos heredados no son transportes premium.
- Chrome local Exadata, observación sin mutación: cinco conductos y cinco rutas SVG, una ruta por conducto, 18 capas derivadas por ruta. Cuatro IDLE; `network--cell` TRANSFERRING con luz 0,74 y halo 0,82. El progreso de la pestaña quedó intacto.
- El control DOM de navegador disponible no expone `sessionStorage`; no se exportó el backup original ni se ejecutó QA que altere el progreso. La consola se cerró y la pestaña local quedó intacta. Usar una vía apta de navegador antes de reanudar ese QA.
- Pruebas locales: 95/95 `node --test tests/*.test.js`, cero fallos/skips; sintaxis de todos los JS versionados correcta, `index.html` no vacío y sin marcadores de merge. CI previa 95/95 verificada en `cd878e1`; no se ejecutó CI remota nueva. Sin cambios de runtime ni tests adicionales, porque el componente ya estaba incorporado.
- Cierre A–I aún pendiente: preservar/exportar el backup de progreso de la sesión Chrome, terminar viewport combinado, teclado, dos tracks Comparison, gráficos y capturas/MP4, restaurar progreso y emitir dictamen. No modificar main ni GitHub Pages; sin PR ni merge en este corte.
