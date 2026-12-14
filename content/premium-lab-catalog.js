(() => {
  'use strict';
  globalThis.oraclePremiumLabCatalog=Object.freeze([
    ['buffer-cache-io','Buffer Cache & I/O','Bloques identificables, lectura conceptual y recepción en memoria.','DATABASE INTERNALS'],
    ['nested-loops-join','Nested Loops Join','Fila externa, comparación declarada e iteración con procedencia.','JOIN EXECUTION'],
    ['hash-join-premium','Hash Join','Build, Probe, buckets por clave y recepción de resultados.','JOIN EXECUTION'],
    ['sort-merge-join','Sort Merge Join','Entradas ordenadas y multiplicidad, sin operaciones SORT inventadas.','JOIN EXECUTION'],
    ['comparison','JOIN Comparison','Dos métodos, eventos propios y resultados lógicos comparables.','COMPARISON'],
    ['pga-workareas-temp','PGA / Workareas / TEMP','Optimal, One-Pass y Multi-Pass con ida y retorno del lote TEMP.','DATABASE INTERNALS'],
    ['optimizer-cardinality','Optimizer & Cardinality','Entradas declaradas, cálculo derivado y observación separada.','EDUCATIONAL OPTIMIZER'],
    ['intelligence','Execution Plan Diagnostics','Árbol parseado, predicados, evidencia e hipótesis diagnósticas.','IMPORTED EVIDENCE'],
    ['performance-what-if','Performance What-If A/B','Parámetros y estados independientes, sin benchmarks ficticios.','COMPARISON'],
    ['ai-vector-search','AI Vector Search','Vectores sintéticos y Top-K con IDs del escenario.','SIMULATED AI'],
    ['hybrid-vector-search','Hybrid Search','Señales textuales/vectoriales y fusión local explícita.','SIMULATED AI'],
    ['select-ai-flow','Select AI','SQL predefinido, políticas y resultado simulado.','SIMULATED AI'],
    ['rag-architecture','RAG Architecture','Chunks y recuperación autorizada, sin llamadas a modelos.','SIMULATED AI'],
    ['agentic-workflows','Agentic Workflows','Selección y autorización de herramientas predefinidas; ninguna se ejecuta.','SIMULATED AI'],
    ['architecture-explorer','Architecture Explorer','Grafo editable y relaciones declaradas, sin tráfico real.','ARCHITECTURE'],
    ...(globalThis.oracleMasterReleaseCatalog?.active()||[]).map(m=>[m.variants[0].route,m.title,m.why,'MASTER RELEASE']),
    ...(globalThis.oracleExpertReleaseCatalog?.active()||[]).map(m=>[m.variants[0].route,m.title,m.why,'EXPERT RELEASE'])
  ].map(([route,title,description,group])=>Object.freeze({route,title,description,group})));
})();
