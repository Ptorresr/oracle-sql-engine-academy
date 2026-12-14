(() => {
  'use strict';
  const S=globalThis.OracleSqlSemanticCore;
  globalThis.oracleExpertMlDatasets=S.freeze([
    ['retail-ml','Retail · fidelidad y ventas',1,'Retención de clientes, segmentación por frecuencia/gasto, ventas y pagos sintéticos.'],
    ['finance-ml','Finanzas · servicio comercial',10,'Abandono de suscripciones, segmentos comerciales, demanda y transacciones sintéticas.'],
    ['services-ml','Servicios · suscripciones',2,'Renovaciones, perfiles comerciales, ventas de servicio y cobros sintéticos.']
  ].map(([id,label,scale,purpose])=>({id,label,purpose,tasks:{
    classification:{title:'Predicción de abandono',featureNames:['dias_inactivo'],target:'abandono',rows:[[5,0],[50,1],[15,0],[65,1],[null,0],[40,1],[30,0],[55,1],[20,0],[70,1]].map(([x,target],i)=>({id:'CH-'+(i+1),label:'Cliente '+(i+1),features:[x],target})),query:[65]},
    regression:{title:'Estimación de ventas',featureNames:['inversion'],target:'ventas',rows:[[10,120],[30,165],[20,139],[50,202],[40,182],[null,161],[70,242],[60,218],[80,258],[90,283]].map(([x,y],i)=>({id:'VE-'+(i+1),label:'Campaña '+(i+1),features:[x],target:y*scale})),query:[65]},
    clustering:{title:'Segmentación comercial',featureNames:['frecuencia','gasto'],target:null,rows:[[2,20],[8,90],[1,10],[9,100],[3,25],[7,80],[4,30],[10,110],[2,35],[8,85]].map(([x,y],i)=>({id:'SE-'+(i+1),label:'Cuenta '+(i+1),features:[x,y*scale]})),query:[6,65*scale]},
    anomaly:{title:'Transacciones anómalas',featureNames:['importe'],target:'anomalia_referencia',rows:[40,50,45,60,55,null,48,230,68,41].map((x,i)=>({id:'TX-'+(i+1),label:'Transacción '+(i+1),features:[x===null?null:x*scale],target:i===7?1:0})),query:[170*scale]}
  }})));
})();
