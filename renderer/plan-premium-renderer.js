(() => {
  'use strict';
  function layout(plan){
    const nodes=plan.nodes.slice(0,160),byId=new Map(nodes.map(n=>[n.id,n])),children=new Map(nodes.map(n=>[n.id,[]]));
    for(const n of nodes)if(byId.has(n.parentId)&&n.parentId!==n.id)children.get(n.parentId).push(n);
    const roots=nodes.filter(n=>!byId.has(n.parentId)||n.parentId===n.id),positions=new Map(),visiting=new Set();let leaf=0,maxDepth=0;
    function visit(n,depth){if(visiting.has(n.id)||positions.has(n.id))return positions.get(n.id)?.leaf??leaf;visiting.add(n.id);maxDepth=Math.max(maxDepth,depth);const kids=children.get(n.id).filter(k=>!visiting.has(k.id));const values=kids.map(k=>visit(k,depth+1)),x=values.length?values.reduce((a,b)=>a+b,0)/values.length:leaf++;positions.set(n.id,{leaf:x,depth});visiting.delete(n.id);return x;}
    roots.forEach(n=>visit(n,0));nodes.forEach(n=>{if(!positions.has(n.id))visit(n,0);});
    const width=Math.max(1280,leaf*350+80),height=Math.max(800,(maxDepth+1)*180+260),count=Math.max(1,leaf);
    return {width,height,positions:new Map([...positions].map(([id,p])=>[id,{x:50+(p.leaf+.5)*(width-100)/count-145,y:180+p.depth*180,w:290,h:115}]))};
  }
  function project(t,index,p=1){
    const plan=t.plan,state=globalThis.OraclePlanDiagnosticsTimeline.stateAt(t,index),e=state.current,L=layout(plan),R=globalThis.OraclePremiumExecutionScene.route,selected=state.node?.id;
    const nodes=plan.nodes.slice(0,160).map(n=>({id:n.id,type:'operator',...L.positions.get(n.id),label:`${n.id} · ${n.operation}`,lines:[n.object||'Objeto no informado',Object.entries(n.metrics).filter(([k,v])=>v?.raw&&k!=='extra').slice(0,3).map(([k,v])=>`${k}: ${v.raw}`).join(' · ')||'Métricas no informadas',n.predicate?'Predicado disponible en Inspector':'Sin predicado asociado'],active:n.id===selected,state:n.id===selected&&e.type==='PLAN_OPERATOR_END'?'received':''}));
    const routes=nodes.filter(n=>L.positions.has(plan.nodes.find(x=>x.id===n.id)?.parentId)).map(n=>{const parentId=plan.nodes.find(x=>x.id===n.id).parentId,a=L.positions.get(parentId),b=L.positions.get(n.id);return R(`plan-${parentId}-${n.id}`,parentId,n.id,[[a.x+a.w/2,a.y+a.h],[a.x+a.w/2,a.y+a.h+34],[b.x+b.w/2,a.y+a.h+34],[b.x+b.w/2,b.y]],['PLAN_OPERATOR_START','PLAN_OPERATOR_END'],'diagnostic-relation');});
    return {title:'Execution Plan Diagnostics',subtitle:'Jerarquía importada y evidencia disponible · recorrido diagnóstico, sin transferencias físicas.',event:e,phase:e?`${selected} · ${state.node.operation} · ${e.type==='PLAN_OPERATOR_START'?'lectura de evidencia':'evidencia consolidada'}`:'Importa un plan para ver operadores',detail:e?.explanation.how||'Sin plan importado.',limit:'Las conexiones indican relaciones padre/hijo parseadas. Su iluminación señala el operador del recorrido diagnóstico; no representa filas, memoria, I/O ni tiempo de ejecución. Los valores solo proceden del texto importado.',bounds:{width:L.width,height:L.height},nodes,routes,objects:[],activeRoutes:Object.fromEntries(routes.filter(r=>r.targetNode===selected).map(r=>[r.id,Math.max(0,Math.min(1,p))])),state,output:[],arrived:p>=1};
  }
  globalThis.OraclePremiumPlanRenderer=Object.freeze({layout,project});
})();
