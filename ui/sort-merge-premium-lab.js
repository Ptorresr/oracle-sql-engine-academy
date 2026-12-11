(() => {
  'use strict';
  const api=globalThis.OraclePremiumLabRuntime.create({id:'sort-merge-join',host:'comparison',title:'Premium Sort Merge Join',scenarios:globalThis.oracleExecutionComparisonScenarios,buildTimeline:s=>globalThis.OracleJoinComparisonEngine.createTimeline(s,'merge'),project:globalThis.OraclePremiumSortMergeRenderer.project,summary:'Dos entradas, secuencias ordenadas y parejas con procedencia persistente.',education:'Sort Merge relaciona entradas por igualdad mediante secuencias ordenadas. SORT_INPUT es un evento agregado: si los datos ya están ordenados, la escena conserva el orden y no inventa swaps ni trabajo de ordenación. MERGE_ADVANCE identifica la fila izquierda y sus coincidencias; no enumera punteros ni comparaciones fallidas.',plan:'TABLE ACCESS A/B → preparación de secuencias → MERGE_ADVANCE → EMIT_ROW. Esquema conceptual del motor existente, sin coste ni ejecución física supuestos.'});
  if(!api)return;globalThis.OraclePremiumSortMergeLab=api;
  const link=document.createElement('a');link.href='#sort-merge-join';link.className='btn primary';link.textContent='Abrir Premium Sort Merge →';document.getElementById('comparison').querySelector('p').after(link);
  window.dispatchEvent(new CustomEvent('academy:premium-sort-ready'));
})();
