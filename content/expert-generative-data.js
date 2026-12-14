(() => {
  'use strict';
  const S=globalThis.OracleSqlSemanticCore;
  const tasks={
    'retail-ai':{table:'academy_orders',question:'Importe de pedidos PAID por categoría',predicate:'PAID',operation:'sum',purpose:'Preparar un resumen comercial sin incluir pedidos pendientes.',rows:[['T1','running','PAID',120],['T2','trail','PAID',90],['T3','running','PAID',50],['T4','urban','PENDING',70]],sql:"SELECT category, SUM(amount) AS total FROM academy_orders WHERE status = 'PAID' GROUP BY category ORDER BY category"},
    'finance-ai':{table:'academy_payments',question:'Pagos PENDING ordenados por identificador',predicate:'PENDING',operation:'list',purpose:'Revisar pagos sintéticos pendientes sin ejecutar operaciones financieras.',rows:[['T1','transfer','PENDING',200],['T2','fee','POSTED',15],['T3','transfer','PENDING',75]],sql:"SELECT id, amount FROM academy_payments WHERE status = 'PENDING' ORDER BY id"},
    'operations-ai':{table:'academy_incidents',question:'Número de incidentes OPEN por categoría',predicate:'OPEN',operation:'count',purpose:'Priorizar colas operativas con un agregado reproducible.',rows:[['T1','network','OPEN',0],['T2','network','OPEN',0],['T3','storage','CLOSED',0],['T4','security','OPEN',0]],sql:"SELECT category, COUNT(*) AS total FROM academy_incidents WHERE status = 'OPEN' GROUP BY category ORDER BY category"}
  };
  globalThis.oracleExpertGenerativeDatasets=S.freeze(globalThis.oracleExpertAiDatasets.map(data=>{const task=tasks[data.id];return {...S.clone(data),purpose:'RAG/Hybrid: '+data.purpose+' Select AI: '+task.purpose,sqlTask:{...task,rows:task.rows.map(([id,category,status,amount])=>({id,category,status,amount}))}};}));
})();
