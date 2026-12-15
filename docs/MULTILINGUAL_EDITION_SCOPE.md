ORACLE AI DATABASE ACADEMY

MULTILINGUAL EDITION — ES / EN / PT-BR

1. Objetivo

Implementar internacionalización completa de Oracle AI Database Academy.

El usuario debe poder cambiar el idioma de toda la aplicación de la misma manera que actualmente cambia entre tema claro y oscuro.

Idiomas obligatorios:

* Español: es.
* Inglés: en.
* Portugués de Brasil: pt-BR.

No limitar la traducción a los menús o al dashboard.

Implementar directamente todo el alcance en un único ciclo de desarrollo, sin solicitar aprobaciones intermedias.

2. Base de desarrollo

Expert Release A–I está publicado.

* Main de referencia: e9cc94be8900b2e96640dbd1a479a0699cbb5523.
* PR #16 y #17 integrados.
* 39 capítulos.
* 14 áreas de conocimiento.
* Ocho Learning Paths.
* 95 suites automatizadas.
* GitHub Pages operativo.

Verificar main actualizado y crear la rama:

feature/multilingual-academy

Preservar completamente las funcionalidades existentes.

Guardar esta especificación en:

docs/MULTILINGUAL_EDITION_SCOPE.md

Registrar los avances en SESSION_HANDOFF.md para garantizar continuidad entre sesiones.

3. Selector de idioma

Agregar un selector premium en la barra superior, junto al selector de tema.

Opciones:

* Español — ES.
* English — EN.
* Português (Brasil) — PT-BR.

Utilizar un icono de idioma o globo y etiquetas textuales accesibles.

Requisitos:

* Cambio inmediato.
* Sin recargar la página.
* Compatible con escritorio, tablet y móvil.
* Navegable mediante teclado.
* Foco visible.
* Compatible con ambos temas.
* Estado seleccionado claramente visible.
* Preferencia persistente.
* Independiente del selector de tema.

Mantener la estética premium existente.

4. Arquitectura de internacionalización

Implementar una arquitectura centralizada de internacionalización, i18n.

Utilizar diccionarios locales organizados por módulos.

Estructura de referencia:

i18n/
    i18n.js
    locales/
        es/
            common.js
            navigation.js
            chapters.js
            normalization.js
            sql.js
            internals.js
            vector-search.js
            generative-ai.js
            machine-learning.js
            database-expert.js
            challenges.js
        en/
            ...
        pt-BR/
            ...

Adaptar esta estructura a la arquitectura existente cuando resulte conveniente.

Requisitos:

* Identificadores de traducción estables.
* Interpolación de parámetros.
* Soporte de plurales.
* Formatos numéricos localizados.
* Formatos de fecha localizados.
* Carga eficiente de diccionarios.
* Idioma de respaldo.
* Detección de traducciones faltantes.
* Actualización del atributo lang del documento.

Utilizar Intl cuando corresponda.

No introducir frameworks innecesarios.

No utilizar APIs de traducción en runtime.

5. Traducción completa de contenidos

Traducir todos los elementos visibles de los 39 capítulos.

Incluir:

* Dashboard.
* Catálogo.
* Navegación.
* Áreas de conocimiento.
* Learning Paths.
* Títulos.
* Subtítulos.
* Definiciones.
* Explicaciones técnicas.
* Ejemplos.
* Casos empresariales.
* Objetivos.
* Prerrequisitos.
* Glosarios.
* Ayudas.
* Tooltips.
* Mensajes de error.
* Advertencias.
* Limitaciones.
* Resultados.
* Challenges.
* Pistas.
* Soluciones.
* Presentation Mode.

Las traducciones deben ser naturales, técnicamente correctas y completas.

No utilizar traducciones automáticas sin revisión del contexto técnico.

6. Normalization Visual Studio

Traducir íntegramente:

* UNF / 0NF.
* 1NF.
* 2NF.
* 3NF.
* BCNF.
* 4NF.
* 5NF.
* 6NF.
* DKNF.

Traducir los nueve casos prácticos:

* Sistema comercial.
* Universidad.
* Recursos humanos.
* Proveedores, productos y proyectos.
* Información temporal.
* Dominios y claves.
* Comercio electrónico.
* Data Warehouse.
* JSON Relational Duality.

Incluir:

* Dependencias funcionales.
* Anomalías.
* Claves candidatas.
* Explicaciones formales.
* Transformaciones.
* Resultados de validación.
* Mensajes de reconstrucción.
* Tuplas espurias.
* Generación educativa de SQL.

Preservar las fórmulas, relaciones y propiedades matemáticas.

7. Laboratorios dinámicos

Traducir todos los laboratorios existentes:

* Buffer Cache.
* Nested Loops.
* Hash Join.
* Sort Merge.
* Comparison.
* PGA/TEMP.
* B-Tree.
* Access Paths.
* Subqueries.
* CTEs.
* Window Functions.
* Aggregation.
* Parallel Execution.
* Optimizer.
* Performance Tuning.
* AI Vector Search.
* HNSW.
* IVF.
* RAG.
* Hybrid Search.
* Select AI.
* Machine Learning.
* Property Graph.
* Spatial.
* JSON Relational Duality.
* Blockchain.
* Immutable Tables.
* Agentic AI.
* MCP.
* Transactions.
* REDO/UNDO.
* Partitioning.
* Materialized Views.
* Data Guard.
* GoldenGate.
* RAC.
* Exadata.

Traducir títulos, controles, descripciones, etiquetas dinámicas, estados, explicaciones y resultados.

Mantener intactos los motores educativos.

8. Internacionalización gráfica

Adaptar OraclePremiumGraphics y los renderizadores para utilizar etiquetas localizadas.

Traducir los textos visibles en:

* SVG.
* Diagramas de arquitectura.
* Tablas.
* Operadores.
* Contenedores.
* Leyendas.
* Tooltips.
* Indicadores de estado.
* Inspector.
* Timeline.
* Presentation Mode.

Conservar la calidad gráfica premium.

Verificar especialmente que los textos más largos en portugués o español no provoquen:

* Superposiciones.
* Recortes.
* Desbordamientos.
* Etiquetas ilegibles.
* Alteraciones de geometría.
* Desalineación de conductos.

No recrear innecesariamente recursos gráficos.

Cuando una imagen contenga texto incrustado, utilizar una capa de etiquetas localizada o una variante equivalente, según corresponda.

9. Terminología técnica

Crear un glosario centralizado ES/EN/PT-BR.

Mantener sin traducción innecesaria:

* SQL.
* Nombres oficiales de productos Oracle.
* Keywords SQL.
* Operadores de Execution Plan.
* Identificadores de eventos.
* Nombres de funciones.
* Nombres de procesos internos.
* Acrónimos técnicos.

Ejemplos:

* Buffer Cache.
* Data Guard.
* GoldenGate.
* Oracle RAC.
* Smart Scan.
* HASH JOIN.
* TABLE ACCESS FULL.
* INDEX RANGE SCAN.
* DBWR.
* LGWR.
* ROWID.
* HNSW.
* IVF.
* RAG.
* MCP.

Las explicaciones asociadas sí deben aparecer en el idioma seleccionado.

10. SQL y ejemplos prácticos

Preservar la sintaxis SQL de Oracle.

Traducir:

* Explicaciones.
* Comentarios educativos.
* Instrucciones.
* Descripciones de resultados.
* Objetivos de ejercicios.

No modificar identificadores SQL de forma que se produzcan inconsistencias entre DDL, INSERT, SELECT y resultados.

Mantener los datasets coherentes entre idiomas.

Verificar manualmente o mediante un mecanismo válido la descarga efectiva de los ejemplos SQL, pendiente de Expert Release.

11. Cambio de idioma durante una simulación

El cambio de idioma no debe:

* Reiniciar el timeline.
* Modificar el índice del evento.
* Alterar resultados.
* Cambiar la identidad de filas o bloques.
* Reiniciar el progreso visual.
* Cambiar velocidad.
* Modificar el escenario seleccionado.
* Crear timers duplicados.
* Reactivar simulaciones pausadas.

Preservar el estado de los controles.

Cuando sea necesario reconstruir una representación visual, mantener su estado lógico y su posición de reproducción.

12. Persistencia

Guardar el idioma mediante una clave específica de preferencias.

Preservar todas las claves existentes de:

* Tema.
* Progreso.
* Capítulos explorados.
* Capítulos completados.
* Challenges.
* Learning Paths.
* Preferencias.

El progreso debe ser independiente del idioma.

No duplicar el progreso por locale.

No eliminar ni migrar destructivamente datos existentes.

Utilizar un contexto de QA aislado.

13. Selección inicial

Orden de prioridad:

1. Idioma seleccionado previamente.
2. Idioma compatible del navegador.
3. Español como fallback.

Mapear variantes regionales de español e inglés a sus idiomas correspondientes.

Utilizar portugués de Brasil para las preferencias de portugués.

Documentar este comportamiento.

14. Accesibilidad

Actualizar correctamente:

* document.documentElement.lang.
* aria-label.
* aria-description cuando corresponda.
* Mensajes accesibles.
* Tooltips.
* Etiquetas de formularios.
* Nombres accesibles de controles.

Validar navegación por teclado y reduced motion.

No declarar certificación WCAG sin realizar la auditoría correspondiente.

15. Validación automatizada

Preservar las 95 suites existentes y agregar pruebas de internacionalización.

Validar:

* Integridad de diccionarios.
* Paridad de claves.
* Parámetros de traducción.
* Plurales.
* Fallback.
* Persistencia.
* Cambio de idioma.
* Conservación del progreso.
* Conservación del timeline.
* Identidad de objetos.
* Ciclo de vida.
* Presentation Mode.
* Inspector.
* Traducción de SVG.
* Ausencia de regresiones.

Crear un reporte automático de traducciones faltantes.

No considerar completa la implementación si existen textos visibles sin traducir, salvo términos técnicos expresamente autorizados.

16. Validación visual

Validar los 39 capítulos en:

* Español.
* Inglés.
* Portugués de Brasil.

Para cada idioma comprobar:

* Tema claro.
* Tema oscuro.
* Escritorio: 1440 px.
* Tablet: 768 px.
* Móvil: 375 px.

Esto representa una matriz base de 702 combinaciones de capítulo, idioma, tema y ancho.

Automatizar las comprobaciones estructurales y realizar revisiones visuales representativas, ampliándolas cuando se detecten defectos.

Verificar legibilidad, geometría, overflow y composición gráfica.

Generar capturas representativas en los tres idiomas.

17. Rendimiento

Evitar duplicar motores educativos o recursos gráficos por idioma.

Compartir:

* Modelos.
* Eventos.
* Datasets.
* Trayectorias.
* Recursos premium.
* Controladores.
* Resultados.

Medir el impacto del sistema i18n sobre carga y reproducción.

No introducir solicitudes externas en runtime.

18. Documentación

Actualizar:

* README.md.
* ROADMAP.md.
* PROJECT_CONTEXT.md.
* SESSION_HANDOFF.md.
* AGENTS.md.
* docs/ARCHITECTURE.md.
* docs/MULTILINGUAL_EDITION_SCOPE.md.

Crear documentación del sistema i18n, glosario técnico y procedimiento para agregar nuevos idiomas.

19. Restricciones

* Sin backend.
* Sin APIs externas de traducción.
* Sin llamadas a LLM en runtime.
* Sin pérdida de progreso.
* Sin cambios en modelos educativos.
* Sin degradación gráfica.
* Sin regresiones de Expert Release.
* Sin modificaciones directas a main.

20. Publicación

Implementar todo el alcance.

Ejecutar las pruebas locales y CI.

Preparar una auditoría de publicación.

Publicar feature/multilingual-academy y abrir un PR consolidado.

No ejecutar merge sin autorización final.

21. Entregable

Presentar una única revisión consolidada con:

* Idiomas implementados.
* Capítulos traducidos.
* Laboratorios traducidos.
* Cobertura de traducciones.
* Textos faltantes.
* Glosario.
* Nuevas pruebas.
* Resultados CI.
* Validación responsive.
* Evidencias de los tres idiomas.
* Rendimiento.
* Confirmación de progreso preservado.
* Limitaciones.
* Commit definitivo.
* URL del PR.

Dejar la aplicación local abierta y permitir cambiar entre Español, English y Português desde la barra superior.

INSTRUCCIÓN FINAL

Implementar la internacionalización completa de toda Oracle AI Database Academy.

No detenerse después de presentar una propuesta.

No solicitar aprobación por idioma, capítulo o laboratorio.

Completar toda la implementación, validación y preparación del PR en un único ciclo.

Comenzar ahora.