(() => {
  'use strict';const S=globalThis.OracleSqlSemanticCore,cache=new WeakMap();
  function geometry(t) {
    if(cache.has(t))return cache.get(t);
    const mcp=t.analysis.variant==='mcp',spec=mcp?[
      ['host','HOST · CONSENTIMIENTO Y CONTEXTO',60,650,430,550,'document-reader'],['client','CLIENT · UNA SESIÓN / SERVIDOR',800,650,470,550,'document-reader'],['server','SERVER · CAPACIDADES ANUNCIADAS',1650,650,530,600,'mcp-server'],['tools','TOOLS · ACCIÓN CONTROLADA',2600,200,500,400,'document-reader'],['resources','RESOURCES · CONTEXTO URI',2600,900,500,400,'document-reader'],['prompts','PROMPTS · PLANTILLA DEL USUARIO',2600,1600,500,400,'document-reader']
    ]:[
      ['user','USUARIO · OBJETIVO',60,650,350,330,'document-reader'],['agent','AGENT · ORQUESTADOR LOCAL',750,650,600,600,'agent-control'],['knowledge','KNOWLEDGE BASE · POLÍTICA',60,170,350,300,'document-reader'],['vector','VECTOR SEARCH · SELECCIÓN LOCAL',750,170,600,300,'document-reader'],['sql','SQL TOOL · SOLO CATÁLOGO FIJO',60,1300,350,350,'sql-terminal'],['validation','VALIDACIÓN · EVIDENCIA',1700,650,450,500,'validation'],['human','HUMAN IN THE LOOP · DECISIÓN',2500,650,450,500,'authorization-gate'],['action','HERRAMIENTA · ACCIÓN ACOTADA',2500,1450,450,350,'document-reader'],['results','RESULTS · INFORME EXPLICABLE',3400,650,450,500,'document-reader']
    ];
    const nodes=spec.map(([id,label,x,y,w,h,kind])=>({id,label,x,y,w,h,kind,type:'expert-module'})),routes=[];
    const route=(source,target,points)=>routes.push(globalThis.OraclePremiumExecutionScene.route(source+'--'+target,source,target,points,[...new Set(t.events.filter(e=>e.source===source&&e.target===target).map(e=>e.type))],'protocol-message'));
    if(mcp) {
      route('host','client',[[490,850],[800,850]]);route('client','host',[[800,1050],[490,1050]]);
      route('client','server',[[1270,850],[1650,850]]);route('server','client',[[1650,1100],[1270,1100]]);
      route('server','tools',[[2180,800],[2350,800],[2350,400],[2600,400]]);route('tools','server',[[2600,500],[2450,500],[2450,900],[2180,900]]);
      route('server','resources',[[2180,1000],[2600,1000]]);route('resources','server',[[2600,1180],[2180,1180]]);
      route('server','prompts',[[1900,1250],[1900,1740],[2600,1740]]);route('prompts','server',[[2600,1880],[1750,1880],[1750,1250]]);
    } else {
      route('user','agent',[[410,815],[750,815]]);route('agent','knowledge',[[750,750],[550,750],[550,350],[410,350]]);route('knowledge','vector',[[410,350],[750,350]]);route('vector','agent',[[1050,470],[1050,650]]);
      route('agent','sql',[[750,1100],[550,1100],[550,1450],[410,1450]]);route('sql','agent',[[410,1570],[650,1570],[650,1170],[750,1170]]);route('agent','validation',[[1350,850],[1700,850]]);route('validation','human',[[2150,850],[2500,850]]);route('human','action',[[2725,1150],[2725,1450]]);
      route('action','results',[[2950,1620],[3180,1620],[3180,1000],[3400,1000]]);route('human','results',[[2950,850],[3400,850]]);route('validation','results',[[1925,650],[1925,520],[3260,520],[3260,1080],[3400,1080]]);
    }
    const result=S.freeze({nodes,routes,width:mcp?3300:4000,height:mcp?2240:2060,zones:mcp?[{x:20,y:560,w:520,h:720,label:'HOST · POLÍTICA LOCAL; SIN TOKEN REAL'},{x:750,y:560,w:560,h:720,label:'CLIENT · JSON-RPC2.0 · VERSIÓN 2025-11-25'},{x:1600,y:560,w:620,h:770,label:'SERVER · DESPACHO'},{x:2550,y:120,w:600,h:1950,label:'CAPACIDADES DISTINTAS · NO SON CONEXIONES REALES'}]:[{x:700,y:560,w:700,h:770,label:'PLANIFICACIÓN / OBSERVACIÓN · REGLAS PREFIJADAS'},{x:2450,y:560,w:550,h:680,label:'DOBLE GATE · PERSONA + PERMISO'},{x:3350,y:560,w:550,h:680,label:'RESPUESTA / PROCEDENCIA'}]});cache.set(t,result);return result;
  }
  function project(_source,t,index,progress) {
    const p=Math.max(0,Math.min(1,Number(progress)||0)),event=t.events[index],state=S.stateAt(t,index,p),f=state.facts,g=geometry(t),a=t.analysis,mcp=a.variant==='mcp';
    const texts={user:t.source.goal,knowledge:t.source.policy,vector:f.policy||'Esperando la política del caso. Sin score sintético.',sql:state.nodes.sql?.at(-1)?.values?JSON.stringify(state.nodes.sql.at(-1).values,null,2):'SELECT entity_id,status,amount\nWHERE entity_id = '+t.source.entity,validation:f.validated===undefined?'Esperando evidencia':f.validated?'Entidad y evidencia del caso aceptadas.':'Evidencia rechazada; ninguna acción.',human:'DECISIÓN: '+(f.decision||'sin solicitud')+'\nPERMISO: '+(f.permission||a.permission)+'\n'+(f.actionApplied?'Acción local permitida':'La aprobación no amplía privilegios.'),action:f.actionApplied?t.source.action:'Sin acción ejecutada',results:state.output.length?JSON.stringify(state.output[0].values,null,2):'Esperando informe',host:'Objetivo: '+t.source.goal+'\nAUTORIZACIÓN: '+(f.authorized===undefined?'sin evaluar':f.authorized?'permitida':'denegada'),client:f.lastMessage?JSON.stringify(f.lastMessage,null,2):'Esperando initialize',server:f.lastMessage?JSON.stringify(f.lastMessage,null,2):'tools · resources · prompts',tools:'lookup_status(entity)\nSolo lectura de dato sintético',resources:'academy://policy\n'+t.source.policy,prompts:'review_case(entity)\nPlantilla explícita del usuario'};
    const nodes=g.nodes.map(n=>({...n,rows:state.nodes[n.id]||[],active:event.active.includes(n.id),state:event.absent&&event.target===n.id?'absent':'',expertVisual:{kind:n.kind==='authorization-gate'?'validation':n.kind,text:texts[n.id]||'',caption:mcp?'MENSAJES LOCALES · NO RED':'REGLAS LOCALES · NO INFERENCIA',trace:n.id==='agent'?f.trace||[]:undefined,plan:n.id==='agent'?f.plan||[]:undefined,lastMessage:n.id==='server'?f.lastMessage:undefined,empty:'Sin objetos recibidos'}}));
    const inspectorRows=Object.entries(state.nodes).flatMap(([containerId,rows])=>rows.map(row=>({id:row.id,containerId,...row.values})));
    return {timelineKey:t.runKey,title:t.title,subtitle:mcp?'Solicitudes,respuestas y notificaciones locales · tools ≠ resources ≠ prompts · gate de autorización conceptual':'Objetivo → evidencia → validación → aprobación humana → acción acotada · traza de reglas, no pensamiento de unLLM',legendNote:'SIMULACIÓN LOCAL · SIN INFERENCIA / SQL / MCP REALES',bounds:{width:g.width,height:g.height},nodes,routes:g.routes,zones:g.zones,objects:event.moves.map(m=>({...m,routeId:m.source+'--'+m.target,progress:p,hide:p===1})),event,state,output:state.output,inspectorRows,optimizeIdleRoutes:true,phase:event.label,detail:event.explanation,limit:t.limit};
  }
  globalThis.OracleExpertAgenticRenderer=Object.freeze({geometry,project});
})();
