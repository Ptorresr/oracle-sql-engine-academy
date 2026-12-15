# Multilingual Edition — implementación y estado

**Estado: desarrollo incompleto en `feature/multilingual-academy`.** Esta rama aún no cumple el alcance completo de [MULTILINGUAL_EDITION_SCOPE.md](MULTILINGUAL_EDITION_SCOPE.md) y no debe publicarse como una edición traducida.

## Arquitectura actual

- `i18n/i18n.js` centraliza los IDs estables, selección inicial (`localStorage` → idiomas del navegador → español), fallback, interpolación, plurales y formatos `Intl`. La preferencia usa exclusivamente `oracle-sql-academy.language.v1`; no migra ni escribe las claves de progreso o tema.
- `i18n/locales/` separa mensajes comunes, catálogo, títulos de capítulos y controles iniciales de normalización. Cada entrada declara texto fuente y variantes ES, EN y PT-BR. `report()` detecta valores ausentes, IDs desconocidos y texto visible no registrado.
- `i18n/dom.js` traduce nodos de texto y atributos accesibles al montarse o cambiar, incluido SVG. Conserva el nodo y su contenido fuente en `WeakMap`: cambiar idioma no reconstruye modelos, timelines, escenas ni controles. `MutationObserver` procesa nuevos nodos. `pre`, `code`, `script`, `style`, `textarea` y `[data-i18n-skip]` conservan SQL y contenido técnico.
- El selector de la barra superior funciona sin recarga, usa un `<select>` nativo con foco visible y es independiente del tema. `document.documentElement.lang` cambia con la selección y se emite `academy:locale-change` para futuras vistas que requieran tratamiento especial.
- Todo es local y estático. No se añaden llamadas a traducción, backend, LLM ni dependencias de terceros en runtime.

## Glosario técnico

`i18n/glossary.js` conserva términos oficiales, keywords y operadores. Se mantienen: SQL, Oracle Database, Oracle AI Database, Oracle RAC, Exadata, Data Guard, GoldenGate, Select AI, AI Vector Search, JSON Relational Duality, Buffer Cache, Shared Pool, SGA, PGA, TEMP, REDO, UNDO, ROWID, DBWR, LGWR, HNSW, IVF, RAG, MCP, HASH JOIN, NESTED LOOPS, SORT MERGE JOIN, TABLE ACCESS FULL, INDEX RANGE SCAN, Smart Scan, Storage Index y Cache Fusion. Sus explicaciones sí deben traducirse.

## Añadir un idioma o un mensaje

1. Añadir el código a `supported` y `normalize` en `i18n/i18n.js`, y al selector de `i18n/dom.js`.
2. Añadir el valor a cada ID existente en `i18n/locales/`; mantener los nombres de producto, SQL y eventos de `i18n/glossary.js`.
3. Para un mensaje nuevo, registrar un ID estable y su `source` exacto en el módulo correspondiente. Usar `{name}` para parámetros y `{one, other}` para plurales. Evitar interpolar HTML.
4. Ejecutar `node scripts/i18n-report.js --json`, `node --test tests/*.test.js` y revisión visual en los tres idiomas, ambos temas y anchos 1440/768/375. Comprobar que el reporte no contiene textos de interfaz sin traducir.
5. Verificar cambios de idioma durante Play/Pause, foco, Inspector y Presentation Mode. El SQL y los identificadores del modelo deben seguir intactos.

## Cobertura y trabajo pendiente

El reporte automático inspecciona metadatos de catálogos y normalización; `OracleI18n.report()` complementa con texto del DOM observado. En esta revisión encontró **538 cadenas candidatas y 440 sin mapeo**, aunque algunas son términos técnicos permitidos. **La cobertura no está completa**: las narrativas de las nueve formas normales, los nueve casos, la mayoría de las variantes Master/Expert, laboratorios dinámicos, SVG y mensajes de estado todavía requieren traducción contextual revisada. También faltan la matriz visual 702, perfilado de rendimiento i18n y comprobación de descarga SQL de extremo a extremo. El detector no equivale a una auditoría editorial: algunas cadenas técnicas pueden aparecer como pendientes y el texto incrustado en imágenes requiere tratamiento propio.

La QA local comprobó el selector en ES/EN/PT-BR y, en Normalization Visual Studio, el cambio con simulación pausada conservó escenario `commercial`, velocidad 1× e índice avanzado. La aplicación pública y el progreso original permanecen fuera de esta rama.
