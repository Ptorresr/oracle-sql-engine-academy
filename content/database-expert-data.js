(() => {
 'use strict';
 globalThis.oracleDatabaseExpertDatasets=Object.freeze([
  {id:'commerce',label:'Comercio · pedidos y existencias',purpose:'Consistencia de existencias, ventas particionadas y continuidad de pedidos.',unit:'unidades',rows:[{id:'R1',key:1,period:1,region:'N',value:100},{id:'R2',key:2,period:2,region:'S',value:60},{id:'R3',key:3,period:3,region:'N',value:30},{id:'R4',key:4,period:4,region:'O',value:90},{id:'R5',key:5,period:2,region:'S',value:40},{id:'R6',key:6,period:4,region:'N',value:80}]},
  {id:'finance',label:'Finanzas · libro sintético',purpose:'Conciliación transaccional, resúmenes por periodo y recuperación de registros.',unit:'importe sintético',rows:[{id:'R1',key:1,period:1,region:'N',value:300},{id:'R2',key:2,period:2,region:'S',value:150},{id:'R3',key:3,period:3,region:'N',value:50},{id:'R4',key:4,period:4,region:'O',value:220},{id:'R5',key:5,period:2,region:'S',value:80},{id:'R6',key:6,period:4,region:'N',value:130}]},
  {id:'operations',label:'Operaciones · inventario técnico',purpose:'Reservas concurrentes, distribución de registros y disponibilidad de operaciones.',unit:'piezas',rows:[{id:'R1',key:1,period:1,region:'N',value:80},{id:'R2',key:2,period:2,region:'S',value:40},{id:'R3',key:3,period:3,region:'N',value:20},{id:'R4',key:4,period:4,region:'O',value:70},{id:'R5',key:5,period:2,region:'S',value:30},{id:'R6',key:6,period:4,region:'N',value:60}]}
 ]);
})();
