(() => {
 'use strict';const S=globalThis.OracleSqlSemanticCore;
 function create(layout,decorate) {
  const cache=new WeakMap();
  function geometry(t){if(cache.has(t))return cache.get(t);const spec=layout(t),nodes=spec.nodes.map(([id,label,x,y,w,h,kind])=>({id,label,x,y,w,h,kind,type:'expert-module'})),routes=spec.routes.map(([source,target,points])=>globalThis.OraclePremiumExecutionScene.route(source+'--'+target,source,target,points,[...new Set(t.events.filter(e=>e.source===source&&e.target===target).map(e=>e.type))],'database-reference')),g=S.freeze({...spec,nodes,routes});cache.set(t,g);return g;}
  function project(_source,t,index,progress){const p=Math.max(0,Math.min(1,Number(progress)||0)),event=t.events[index],state=S.stateAt(t,index,p),g=geometry(t),nodes=g.nodes.map(n=>{const d=decorate(n,state.facts,state,t,event)||{};return {...n,rows:state.nodes[n.id]||[],active:event.active.includes(n.id),state:event.absent&&event.target===n.id?'absent':'',...d,expertVisual:{kind:n.kind,caption:'MODELO LOCAL · SIN ORACLE REAL',empty:'Sin objetos recibidos',...d.expertVisual}};});return {timelineKey:t.runKey,title:t.title,subtitle:t.limit,legendNote:'ESTADOS Y CONTEOS DEL MODELO · NO TELEMETRÍA',bounds:{width:g.width,height:g.height},nodes,routes:g.routes,zones:g.zones||[],objects:event.moves.map(m=>({...m,routeId:m.source+'--'+m.target,progress:p,hide:p===1})),event,state,output:state.output,inspectorRows:[...event.moves.map(m=>{const row=event.snapshot.nodes[m.target]?.find(r=>r.id===m.id);return {...row?.values,id:m.id,containerId:m.source};}),...nodes.flatMap(n=>(n.rows||[]).map(r=>({...r.values,id:r.rowId||r.id,containerId:n.id})))],optimizeIdleRoutes:true,phase:event.label,detail:event.explanation,limit:t.limit};}
  return Object.freeze({geometry,project});
 }
 globalThis.OracleDatabaseExpertScene=Object.freeze({create});
})();
