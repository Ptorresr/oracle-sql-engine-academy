# Oracle AI Database Academy — checkpoint de implementación

## Checkpoint vigente — alcance recibido (11-12-2026)

La especificación completa está preservada sin cambios en [EXPERT_RELEASE_SCOPE.md](EXPERT_RELEASE_SCOPE.md). Se verificaron los nueve bloques, nueve etapas/formas y nueve casos. El impedimento de información descrito más abajo está resuelto; ese texto queda como registro histórico. Se preservan `b48872b` y `5cb8d05`. Implementación actual: bloque A, Normalization Visual Studio, con ampliación formal y casos aprobados. B–I pendientes. No hay push/PR de esta rama todavía. Siguiente paso: clasificador formal, cobertura mínima, síntesis 3NF/BCNF y contratos de datos de los nueve casos.


Fecha: 11-12-2026. Rama: `feature/oracle-ai-database-academy`. Base verificada por fetch: `2b8f0aad2b6ce3c54424d2e9dcbc522a880d99eb`.

## Estado real

Implementación iniciada. La entrega completa A–I permanece pendiente; este checkpoint permite continuar sin alterar la versión publicada ni atribuirle módulos nuevos.

Se buscaron las instrucciones «Complete AI, Data Modeling & Database Expert Release», los bloques A–I y los nueve casos de normalización en la conversación disponible, el repositorio y los adjuntos de texto accesibles. Solo está disponible el alcance del Master Release A–H ya publicado. Se solicitó al usuario el texto faltante, incluidas las formas normales y los nueve casos. Esa información es necesaria para preservar el alcance exacto autorizado. No se han sustituido por casos o bloques inventados.

## Cambios independientes completados

1. Identidad visible: Oracle AI Database Academy; lema From Data Modeling to Intelligent Applications. Encabezado, título de página, pie, Presentation y leyendas premium actualizados. Repositorio, URL, rutas y claves de almacenamiento existentes conservados.
2. [Núcleo formal relacional](NORMALIZATION_FORMAL_CORE.md): cierres, claves candidatas, implicación, preservación, chase de reconstrucción sin pérdida, verificación de muestras y natural JOIN acotado. Modelo puro, inmutable y determinista, sin dependencias.
3. Suite específica con contrastes formales y contraejemplos. La infraestructura CI existente descubre automáticamente `tests/*.test.js`.

## Validación de este checkpoint

- 66/66 archivos de prueba correctos: las 65 suites existentes y la nueva suite relacional. Log: `/tmp/academy-expert-release/foundation-node-tests.txt`.
- 194 archivos JavaScript y dos scripts inline sintácticamente correctos; 148 referencias locales sin recursos ausentes. Se conservan los hashes de los 31 motores/PNG protegidos del baseline S9.
- Escaneo estático sin indicadores de secretos conocidos, marcadores de merge, medios QA en el repositorio ni nuevas llamadas runtime externas. El escaneo por patrones no constituye certificación exhaustiva de ausencia de secretos.
- Chrome local: seis combinaciones 375/768/1440 × claro/oscuro, marca dentro del viewport y sin overflow del documento. Movimiento reducido nativo, foco de teclado visible, progreso previo restaurado. Captura real inspeccionada: `/tmp/academy-expert-release/identity-local-desktop.png`.
- No hay nuevos gráficos binarios, dependencias, backend, conexión Oracle ni inferencia AI. Los 12 recursos gráficos existentes suman 10.726.392 bytes y conservan sus archivos.
- No se repitió la auditoría de rendimiento de toda la aplicación; solo cambian textos de la interfaz. El núcleo relacional permanece fuera del runtime hasta integrar el laboratorio aprobado. Se preservan las limitaciones históricas de cadencia, memoria, mediciones locales, móvil físico, WCAG exhaustiva y arranque frío offline.

## Continuidad

Al recibir el texto A–I, registrarlo como fuente de alcance y continuar la implementación autorizada, con especial atención a Normalization Visual Studio. No generar otro plan maestro ni pedir aprobaciones por bloque. Validar integralmente y abrir un PR consolidado al completar la entrega. No hacer merge sin autorización final. Todavía no hay push ni PR de Expert Release.
