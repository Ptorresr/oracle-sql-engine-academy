# Master Release — validación integral


**Cierre publicado:**PR #14 MERGED, squash `652b36f178e24680c6b57ee4120d2f60847f9203`.65/65 suites locales postmerge y CI de main correctos. Pages del squash y150 runtime HTTP200/SHA idéntico verificados. Chrome público:22 capítulos,69 rutas nuevas,19 Presentation,7+12 lifecycle,28 challenges, seisJOIN/A-B,610 posiciones/error0,42 viewport-temas y reduced motion nativo. Cero errores de aplicación registrados. [Registro público completo](MASTER_RELEASE_PUBLICATION_AUDIT.md#verificación-pública-posterior-al-squash). Las secciones siguientes conservan las mediciones locales de preparación y sus límites.

Fecha: 11-12-2026, America/Mexico_City. Rama `feature/academy-master-release`, base S9 publicada `b4c0ce811c32673e84ad4137411a2aef303e6c34`. Pruebas locales en Chrome de escritorio/macOS y Node; CSS viewport emulado mediante iframes reales del mismo sitio. No son pruebas en dispositivos móviles físicos ni tiempos Oracle. Ver [modelos/límites](MASTER_RELEASE_MODELS.md) y [auditoría](MASTER_RELEASE_PUBLICATION_AUDIT.md).

## Automatización

`node --test tests/*.test.js`: **65/65 archivos de prueba correctos**, cero fallos/cancelaciones/omitidos. Conserva los 54 originales y añade once: semantic-core, index, subquery, CTE, window, aggregate, parallel, tuning, integration, geometry y visual-roles. Node informa 65 tests de archivo; no se afirma que sean solo 64 aserciones internas. CI reutiliza `.github/workflows/static-check.yml`: sintaxis de todos los JS versionados y el wildcard de todas las pruebas. CI del commit funcional b6729bb completó 4/4 checks SUCCESS y 64/64 suites; ejecuciones enlazadas en la auditoría. El cierre documental se verifica de nuevo en el PR.

Los tests cubren determinismo/inmutabilidad, identidad, NULL/vacíos/duplicados, cardinalidad escalar, equivalencias, recursión/ciclo, frames/ties, DISTINCT global con parciales, resultados serial/PX y comparabilidad A/B. Geometría Node: **153 timelines, 4.019 movimientos del modelo, 4.851 segmentos definidos**; igualdad de d/points, rutas/eventos/tipos, geometría congelada/cacheada y muestreo de segmentos evitando rectángulos no terminales. No sustituye la evaluación nativa de curvas.

## Geometría nativa en Chrome

Muestreo mediante getTotalLength/getPointAtLength a 0/25/50/75/100 %, cotejado con la matriz del objeto SVG y la ruta visible. Umbral <0,001; máximo observado **0**.

| Módulo | Variantes/tracks | Posiciones |
| --- | ---: | ---: |
| Índices/acceso | 10 variantes | 785 |
| Subconsultas | 9 | 1.355 |
| CTE/transformaciones | 8 | 1.280 |
| Analíticas/frames | 11 | 1.210 |
| Agregación/TEMP ida y vuelta | 9 | 940 |
| Paralelismo, incluye DOP4 | 4 | 815 |
| Tuning | 22 tracks | 1.733 |
| **Master total** | | **8.118** |

18.954 muestras de curvas comprobaron que no entraban en rectángulos frontales de componentes no terminales. El refuerzo posterior de CTE añadió eventos sobre las mismas rutas. No se declara una prueba de oclusión de todas las siluetas tridimensionales.

Regresión S9 nativa adicional: Nested151, Hash175, Sort135, Workarea30, Optimizer45, Comparison65, What-If395 y Buffer50 = **1.046 posiciones**, máximo0. Presentation S9 añadió20 posiciones, máximo0. El registro histórico S9 de **1.434** se conserva; no se presenta como si esta nueva muestra hubiese repetido idéntico recorrido. El helper genérico no era compatible con setScenario de Buffer y tuvo una primera aserción Resume no concluyente; se repitió usando el control nativo y CACHE_MISS: Pause/Resume correctos y50 posiciones sin error. No se cambió el motor para adaptar una prueba.

## Integración y controles

- 22 capítulos; 44 enlaces de catálogo principal/tour; 69 rutas Master (7 principales +62 variantes) resueltas con ownership correcto. Los primeros15 conservan sus IDs y orden. No son 69 rutas totales de la academia: se añaden a las S9.
- Tras montaje completo, 19 fuentes Presentation/Inspector y 21 contextos de reproducción (incluye dos narrativos heredados). Cero IDs SVG/DOM duplicados ni referencias ARIA ausentes en el recorrido integrado; 146 recursos locales HEAD200, incluyendo helpers manuales de QA.
- Pause exacto, Resume, Previous/Next/Reset, velocidad y selección directa en los siete nuevos y las doce fuentes S9. Velocidad conserva estado lógico. Resultados y recepción se reconstruyen desde snapshots; paquete oculto al100 %, receptor actualizado al llegar.
- Siete pruebas lifecycle Master y doce S9: APIs Play inactivas denegadas, **0 mutaciones DOM fuera de contexto**, navegación sin autoplay, Back/Forward y estado preservado. Cambio de variante restaura escenario/configuración/índice/progreso/velocidad. Navegación rápida:21 cambios Master +36 S9 sin reproductores huérfanos.
- Ocultación real de pestaña mediante una nueva pestaña propia y regreso: PX y Tuning A/B se detuvieron y mantuvieron exactamente el estado capturado al ocultar; no auto-resume. No se inspeccionaron otras pestañas.
- Presentation:7 nuevos +12 S9, SVG funcional, mismo controlador, pausa exacta, Next y cierre al navegar. Apertura no inicia Play.
- Comparison S9: métodos/datasets equivalentes, tracks independientes y sincronizados. Tuning conserva el SVG/timeline de B al editar A, rechaza comparación no equivalente y escapa texto de planes no confiable.
- Seis tarjetas JOIN, tres diagramas de arquitectura y controles legacy correctos; resultados/NULL y evaluador de challenges preservados.28 respuestas de cuatro niveles nuevas comprobadas. Los botones del plan conceptual seleccionan el evento correspondiente.

## Visual, responsive y accesibilidad comprobada

42 comprobaciones (7 módulos ×375/768/1440 px ×claro/oscuro): sin overflow del documento; 192 posiciones de seguimiento permanecieron visibles; Reset devuelve el encuadre al origen. El diagrama conserva tamaño natural o vista completa proporcional, sin cambiar timeline ni progreso. Se corrigió letterboxing medido y contraste de tablas/casos nuevos. Los SVG usan recursos premium locales, metal/cristal, objetos identificados y semántica cian/ámbar/esmeralda/coral/metálico. No se sustituyeron por infografías rasterizadas.

Reduced motion se emuló con el ajuste **nativo de DevTools**, no un mock: siete nuevos +doce S9 preservan estado, bloquean Play y permiten pasos/reset; también las seis tarjetas y controles legacy; cero animaciones independientes en ejecución. Se restauró la preferencia normal después.

Teclado nativo: Next con Enter, Tab a Reset y activación, Shift+Tab, apertura de Presentation, ciclo Tab/Shift+Tab, Escape/cierre y retorno al botón de origen con fuente pausada. Los campos locales no ejecutan SQL. Esta muestra no es certificación WCAG exhaustiva ni prueba integral con lector de pantalla.

Capturas reales representativas en `/tmp/academy-master-release/`, fuera de Git: `index-viewport.png`, `subquery-complete.png`, `cte-complete.png`, `window-complete.png`, `aggregate-complete.png`, `parallel-complete.png`, `tuning-viewport.png`, `catalog-final.png` y detalles SQL/plan/Inspector. Se inspeccionaron las exportaciones; algunas tomas de nodo de DevTools recortan la zona superior, se conservan como detalles y se complementan con capturas completas de los siete módulos y el catálogo. No se generó MP4: no había herramienta de grabación autorizada disponible; la solicitud admite capturas y pruebas sin exigir grabación por laboratorio. No se sintetizaron imágenes de QA.

## Rendimiento observado

Muestras finales aisladas de ~2 segundos, Play1×, Chrome/macOS local, DevTools abierto, viewport1553 CSSpx para métricas (las capturas posteriores usan otro encuadre). Sin loops de QA concurrentes. rAF mide cadencia de callbacks, no tiempo de GPU ni ejecución Oracle. Un muestreo breve no acredita estabilidad prolongada.

| Escena | Duración ms | Intervalos rAF | p95 ms | Máximo ms | Intervalos >50 ms | Long tasks |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Btree | 2.055,0 | 195 | 10,9 | 39,1 | 0 | 0 |
| PX | 2.050,8 | 136 | 30,0 | 61,0 | 2 | 0 |
| Tuning | 2.030,6 | 183 | 10,9 | 89,6 | 2 | 1 (53 ms) |
| Comparison S9 | 2.023,9 | 168 | 20,3 | 110,9 | 2 | 0 |

Mutaciones DOM observadas (registros de MutationObserver, no nodos únicos): Btree10.651, PX6.199, Tuning10.294. Heap JS orientativo antes/después, sin forzar GC: Btree16.078.530→16.118.817 bytes; PX17.657.586→17.339.512; Tuning18.402.169→18.739.863; Comparison21.800.862→20.973.634. El contador global de nodos Comparison34.294→34.301 incluye todos los laboratorios montados por QA. No demuestra fuga ni ausencia de fuga.

Chrome mostró «High memory usage» de932/942 MB y1,1 GB después del recorrido artificial intensivo de todos los módulos. Se preserva como limitación; su indicador no equivale al heap JS de Performance.memory. No se afirma mejora de rendimiento respecto a S9 ni se extrapola a móviles. Refactorizar/desmontar escenas globales y perfilar sesiones prolongadas queda como trabajo futuro; no se sacrificó calidad o precisión para reducir contadores.

Resource Timing registró14 cargas gráficas locales con duraciones3,5–1.808 ms en esa sesión, con caché y QA incluidos. No es carga fría controlada, PageSpeed ni garantía de red pública. La carga perezosa, cache de geometría, conservación de escenas y actualización de paneles solo al cambiar estado están implementadas; no se les atribuye un porcentaje de mejora no medido.

## Límites de validación

No se ejecutó SQL en Oracle, no CBO/AWR/SQL Monitor, no benchmark de producción. Sin dispositivos móviles físicos, auditoría WCAG completa, arranque frío offline garantizado, perfil de memoria de larga duración ni una comprobación pública antes de que se integrase el Master; la prueba pública se hizo después. La solicitud posterior autorizó revisión final y merge:Master está publicado y verificado con el alcance de la nota de cierre.


Revisión final: interiores semánticos diferenciados y límites de clave verificados por una suite nueva; 192 JS+2 inline. Las8.118 posiciones originales se preservan como evidencia de aquel corte. La repetición previa al merge sobre configuraciones por defecto midió8.093 posiciones (incluye22tracks Tuning), todas con error0; el total cambia según parámetros y estado de los tracks, no por la geometría. Retención y Resume PX documentados en la auditoría. No hay nuevos binarios, dependencias o motores.
