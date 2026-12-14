# Expert Release — validación

Corte de preparación: 14-12-2026. Rama `feature/oracle-ai-database-academy`, base `2b8f0aad2b6ce3c54424d2e9dcbc522a880d99eb`. Este registro distingue verificaciones terminadas de evidencia pendiente. No declara publicación en Pages.

## Automatización Node y estática

95/95 archivos `tests/*.test.js` correctos, sin skips ni fallos. Incluyen las 65 suites de Master y treinta nuevas: formalización/normalización/modelado, vectores, recuperación/contexto, ML, graph, spatial, duality, hash/retención, agente/MCP, ocho áreas Database Expert, renderers e integración/catálogo. Contrastes independientes verifican resultados, aislamiento de training, reconstrucción, pruning, refresco y estados distribuidos soportados.

La infraestructura CI existente ejecuta sintaxis de todos los JS versionados y `node --test tests/*.test.js`, sin instalación de dependencias. CI remota verificada: [run 49320025551](https://github.com/Ptorresr/oracle-sql-engine-academy/actions/runs/49320025551), commit `cd878e1e32ffbe52ebe286629e213bfeb004398e`, ambos jobs SUCCESS. El runner Node 24.22.3 ejecutó 95 archivos: pass 95, fail 0, skipped 0, además de sintaxis JS. El log está fuera del repositorio. Además, el log guardado `ci-push-b7ff81e.log` muestra checkout de `b7ff81e1b1c3e7d41f243b8d7891438fc45e1207`, 95/95 pruebas Node correctas y ejecución de los pasos del job `check` sin error. El estado remoto actual y el identificador de esa ejecución no se pudieron consultar de nuevo por DNS; habrá que verificar el head del commit documental cuando se publique. Un resultado local no se confunde con CI.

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

Pendiente en este corte: pasada final combinada de los 39 capítulos a las tres anchuras/ambos temas, y cierre de evidencia nativa de teclado/capturas. No equivalen a pruebas en dispositivos físicos ni certificación WCAG exhaustiva.

## Rendimiento medido

Chrome 159 local en macOS, viewport 1553 CSS px y devicePixelRatio observado 0,8, DevTools presente, sin throttling declarado. Son muestras breves del controlador a 1× después de una recarga y preparación local. rAF mide cadencia de callbacks; no certifica FPS pintados ni latencia de Oracle.

| Escena | Duración ms | Callbacks rAF | P95 gap ms | Máximo gap ms | Longtasks |
| --- | ---: | ---: | ---: | ---: | ---: |
| data-modeling | 3023.3 | 299 | 11.0 | 20.3 | 0 |
| vector-search-expert | 3017.8 | 295 | 10.9 | 61.1 | 0 |
| exadata-expert | 3023.2 | 297 | 10.9 | 39.9 | 0 |

Comparison de un track activo: 3.017,4 ms, 291 callbacks, P95 11,0 ms, máximo 33,3 ms y cero longtasks. No representa dos tracks simultáneos; esa muestra queda pendiente en este corte. Vista CSS de 375 px en el mismo equipo: 3.010,6 ms, 297 callbacks, P95 11,0 ms, máximo 39,3 ms y cero longtasks, sin overflow. No es un móvil físico.

Cuatro viajes Normalization → Vector → Exadata → catálogo conservaron 25.506 nodos DOM y 66 SVG al terminar cada ronda. Heap JS observado 13.195.001–15.226.752 bytes sin forzar GC. No prueba ausencia de fugas ni mide memoria GPU/proceso completo. Chrome mostró hasta 1,3 GB en su indicador tras QA acumulado; ese indicador no es un benchmark controlado ni se atribuye causalmente a una sola escena.

Se mantienen las pausas de cadencia históricas. En otra muestra B que incluía preparación/navegación se observó una longtask de 415 ms; no se presenta como Play aislado. Las muestras actuales sin longtasks no invalidan esa limitación ni garantizan comportamiento en sesiones largas.

## Recursos y evidencia

228 archivos estáticos (runtime y guía local) respondieron HTTP 200 y coinciden por SHA-256 con la rama: 12.416.348 bytes en el corte previo al cierre documental/caché. Lectura local concurrente en seis workers: 289,38 ms; **no es tiempo de carga fría de navegador o producción**. El manifiesto externo conserva tamaño/hash de cada archivo. Cambios documentales posteriores no se atribuyen a ese hash de corte.

Doce recursos gráficos, 10.726.392 bytes; siete PNG, 10.711.971 bytes. PNG de 1280×720, Datafile 1024×1536 y tabla 1448×1086. Sin hashes gráficos duplicados ni rutas sin referencia. Son los recursos premium aprobados, sin nuevas imágenes o dependencias.

Evidencia externa: `/tmp/academy-expert-release/`. JSON de navegador, logs Node/estáticos, manifiesto HTTP/SHA, capturas por bloque y cinco posiciones de Normalization. Las capturas temporal/snowflake/ML y RAG iniciales son parciales y no se presentan como arquitectura completa. Pendientes: repetición de esas figuras, Exadata/catálogo y MP4 de una pestaña de academia. La pestaña local de Chrome estuvo accesible para inspección de solo lectura el 14-12-2026; el backup de progreso no se pudo exportar desde el control DOM disponible. No se capturó otra actividad.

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

El respaldo manual original está en `sessionStorage['expert-qa-storage-backup']` de la pestaña local `http://127.0.0.1:8765/`. No lo crea el runtime ni `tests/browser-expert-final-qa.js`; este helper excluye expresamente la clave de su JSON de evidencias. El código versionado no define el esquema interno de ese valor. La exportación solicitada conserva **el valor literal de una sola clave**, sin recorrer el almacenamiento; el archivo privado se debe inspeccionar y validar antes de emplearlo para restaurar. Hasta entonces, no se atribuye un formato ni una restauración verificados.

El runtime guarda progreso en `localStorage` con tres claves: `oracle-sql-academy.joins.progress.v1` (`visited`, `completed`, `activities` por capítulo), `oracle-sql-academy.challenges.v1` (`started`, `completed`, `scores`) y `oracle-sql-academy.ai-internals.progress.v1` (`visited`, `completed`). `oracle-sql-academy.theme.v2` y la clave heredada `theme.v1` son preferencias visuales, no progreso. Los helpers históricos de QA respaldan pares clave/valor literales y restauran las claves de la academia; no demuestran por sí solos el esquema del respaldo manual actual.

Master y Expert usan la misma clave `joins.progress.v1`: `assets/portal.js` filtra identificadores contra el RunBook vigente y conserva las actividades de capítulos válidos; `ui/learning-catalog.js` deriva los ocho Learning Paths de esos mismos `visited`/`completed`. Los capítulos Master preservados son compatibles con Expert en ese contrato. La compatibilidad de **este archivo de respaldo concreto** queda pendiente de inspeccionar sus claves y valores.

Secuencia de restauración: verificar origen/pestaña y existencia del respaldo; exportar y validar JSON/estructura, claves, valores literales y una huella del archivo privado; conservar una copia de los valores QA actuales para diagnóstico; terminar únicamente el QA pendiente; restaurar exactamente las claves respaldadas y retirar solo claves de la academia creadas por QA que el respaldo demuestre ausentes; recargar y contrastar `visited`, `completed`, `activities`, challenges y AI Lab con el respaldo. La exploración manual posterior de GoldenGate debe conservarse como `visited` si no figura en el respaldo, sin atribuirle actividades o challenges del QA. No borrar ni sobrescribir el respaldo de `sessionStorage` hasta verificar el resultado. Si el formato exportado difiere de un mapa de pares clave/valor, ajustar el procedimiento a la evidencia antes de escribir en `localStorage`.

## Límites de interpretación

SQL revisado contra referencias aplicables, sin instancia Oracle. No se certifican internals físicos, planes observados, disponibilidad comercial universal, producción AI/MCP o seguridad real. Sin móvil físico, auditoría WCAG exhaustiva o garantía offline fría. Ver EXPERT_RELEASE_MODELS.md. El progreso original del navegador se conserva en un backup hasta cerrar QA y debe restaurarse antes de entregar.
