(() => {
  'use strict';
  globalThis.oracleExpertAgenticDatasets=Object.freeze([
    {id:'orders',label:'Comercio · pedido retenido',purpose:'Consultar estado y proponer revisión de un pedido con evidencia.',goal:'Revisar el pedido O-101 y proponer una acción autorizada.',entity:'O-101',table:'ACADEMY_AGENT_ORDERS',status:'RETENIDO',amount:820,policy:'Los pedidos retenidos requieren revisión humana antes de abrir una gestión.',action:'Abrir revisión de O-101'},
    {id:'maintenance',label:'Operaciones · mantenimiento',purpose:'Contrastar una alerta sintética con el procedimiento antes de crear una tarea.',goal:'Revisar el activo A-201 y proponer inspección.',entity:'A-201',table:'ACADEMY_AGENT_ASSETS',status:'REVISAR',amount:36,policy:'Una alerta no demuestra fallo. La inspección debe aprobarla una persona.',action:'Crear inspección de A-201'},
    {id:'service',label:'Servicios · reclamación',purpose:'Preparar un expediente sin conceder un reembolso automáticamente.',goal:'Revisar el caso C-301 y preparar una revisión.',entity:'C-301',table:'ACADEMY_AGENT_CASES',status:'ABIERTO',amount:120,policy:'El agente puede preparar evidencia; no puede autorizar pagos ni resolver derechos.',action:'Preparar revisión de C-301'}
  ]);
})();
