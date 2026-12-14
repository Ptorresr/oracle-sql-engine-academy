(() => {
  'use strict';const S=globalThis.OracleSqlSemanticCore,base=globalThis.oracleNormalizationCases.find(c=>c.id==='duality');
  globalThis.oracleExpertDualityDatasets=S.freeze([
    {id:'duality-1001',label:'Cliente · consultar pedido1001',orderId:1001,purpose:'Portal de cliente: recuperar pedido,cliente y productos como documento con procedencia.',base},
    {id:'duality-1002',label:'Operaciones · ajustar pedido1002',orderId:1002,purpose:'Preparación comercial: ajustar una cantidad permitida y observar la fila relacional correspondiente.',base},
    {id:'duality-1003',label:'Gobierno · revisar pedido1003',orderId:1003,purpose:'Gobierno de datos: comprobar límites de actualización y proteger identificadores y datos compartidos.',base}
  ]);
})();
