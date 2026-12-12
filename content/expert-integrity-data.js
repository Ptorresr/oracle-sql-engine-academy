(() => {
  'use strict';const S=globalThis.OracleSqlSemanticCore;
  globalThis.oracleExpertIntegrityDatasets=S.freeze([
    ['integrity-aml','AML · registro de transferencias','Conservar trazabilidad de transferencias sintéticas y detectar alteraciones del registro; no clasificar lavado real.','TRANSFER',[1200,800,1600,450]],
    ['integrity-commerce','Comercio · historial de pedidos','Distinguir historial de eventos comerciales protegido de un estado mutable de pedidos.','ORDER_EVENT',[120,80,200,55]],
    ['integrity-operations','Operaciones · evidencia de cambios','Revisar integridad de un registro de cambios sintético con auditoría y retención declaradas.','CONFIG_EVENT',[1,2,1,3]]
  ].map(([id,label,purpose,type,amounts])=>({id,label,purpose,rows:amounts.map((amount,i)=>({id:'EV-'+(i+1),label:type+' '+(i+1),type,amount,createdDay:i})),note:'Reloj y valores sintéticos; no registros financieros,personales ni infraestructura real.'})));
})();
