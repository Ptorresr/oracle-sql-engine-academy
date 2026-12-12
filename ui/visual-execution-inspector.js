(() => {
  'use strict';
  const registry=new Map(),esc=v=>globalThis.OraclePremiumGraphics.escape(v),selector='[data-premium-item],[data-moving-id],[data-object-id],[data-bucket-id],[data-memory-slot],[data-premium-component],[data-buffer-component],[data-hj-component],[data-nl-component],.buffer-data-pipeline,[data-plan-node]';
  function identity(node){
    const d=node.dataset;
    if(node.matches('.buffer-data-pipeline'))return {id:d.routeId,type:'connection',source:d.sourceNode,target:d.targetNode,state:d.pipelineState,label:node.getAttribute('aria-label')||`${d.sourceNode} → ${d.targetNode}`};
    if(d.bucketId)return {id:d.bucketId,type:'hash-bucket'};
    if(d.memorySlot!==undefined)return {id:d.memorySlot,type:'memory-cell'};
    const id=d.premiumItem||d.movingId||d.objectId||d.premiumComponent||d.bufferComponent||d.hjComponent||d.nlComponent||d.planNode;
    return {id,type:d.itemType||d.objectType||(d.planNode?'operator':d.premiumComponent||d.bufferComponent||d.hjComponent||d.nlComponent?'component':d.blockColor?'data-block':'data-row'),rowIds:(d.rowIds||d.rowId||'').split(',').filter(Boolean),label:node.getAttribute('aria-label')||node.querySelector('title')?.textContent||id};
  }
  function facts(state,selection=null){
    const e=state.event||state.events?.[state.index],v=state.view||{},snapshot=v.state||state.state||{},entity=selection||{id:v.object?.id||v.objects?.[0]?.id||e?.operatorId||e?.type||'Sin evento',type:v.object?.kind||v.objects?.[0]?.type||'event'},route=v.routes?.find(r=>r.id===(entity.type==='connection'?entity.id:v.activeRoute||v.objects?.find(o=>o.id===entity.id)?.routeId)),bucket=v.buckets?.find(b=>b.id===entity.id),node=v.nodes?.find(n=>n.id===entity.id),resident=v.nodes?.flatMap(n=>n.rows||[]).find(r=>r.id===entity.id),slot=entity.type==='memory-cell'?snapshot.cacheState?.residentBlockIds?.[Number(entity.id)]:null;
    const scenario=state.scenario,rows=[...(scenario?.tables?.flatMap(t=>t.rows)||[]),...(scenario?.build?.rows||scenario?.build?.blocks?.flatMap(b=>b.rows)||[]),...(scenario?.probe?.rows||scenario?.probe?.blocks?.flatMap(b=>b.rows)||[]),...(scenario?.left?.rows||[]),...(scenario?.right?.rows||[])],row=rows.find(r=>r.id===entity.id||entity.rowIds?.includes(r.id)||r.id===String(entity.id).replace(/^(build|probe|outer|inner):/,'')),keys=row?Object.entries(row).filter(([k,v])=>!['id','block','blockId'].includes(k)&&['string','number'].includes(typeof v)||v===null).map(([k,v])=>`${k}=${v??'NULL'}`).join(' · '):'';
    const involved=(e?.rowIds||[]).includes(entity.id)||(e?.blockIds||[]).includes(entity.id)||(entity.rowIds||[]).some(id=>e?.rowIds?.includes(id)),explanation=typeof e?.explanation==='string'?e.explanation:[e?.explanation?.what,e?.explanation?.how,e?.explanation?.why].filter(Boolean).join(' ');
    const status=entity.state|| (bucket?`Residentes: ${bucket.stored?.join(', ')||'ninguno'}`:entity.type==='memory-cell'?slot?`Ocupada por ${slot}`:'Libre':resident?.received?'Recibido':node?.state||(involved||!selection?`${(state.progress??1)<1?'En curso':'Evento completado'} · ${v.phase||e?.label||''}`:'Disponible; conserva el evento como contexto'));
    return {'Identidad':entity.id,'Tipo':entity.type,'Estado':status,'Evento asociado':e?`${e.step} · ${e.type}`:'Sin evento','Origen → destino':`${entity.source||route?.sourceNode||e?.source||'Sin origen'} → ${entity.target||route?.targetNode||e?.target||'Sin destino'}`,'Ruta activa':entity.type==='connection'?entity.label||entity.id:route?.label||route?.id||v.activeRoute||v.objects?.map(o=>o.routeId).join(', ')||'Sin transferencia de datos en este evento','Datos / claves':bucket?`Clave: ${String(bucket.key)} · filas: ${bucket.stored?.join(', ')||'ninguna'}`:keys||resident?.label||entity.label||`Filas: ${e?.rowIds?.join(', ')||'ninguna'} · bloques: ${e?.blockIds?.join(', ')||'ninguno'}`,'Explicación educativa':explanation||e?.label||'Selecciona un evento.','Límites':v.limit||'Modelo educativo local. Los IDs pertenecen al escenario; el movimiento no prueba ejecución física, I/O ni rendimiento de Oracle.'};
  }
  function register({id,root,api}){
    if(!root||!api?.getState||registry.has(id))return;
    let selection=null,eventKey='',last='',panel=null;
    function ensure(){if(panel?.isConnected)return;panel=document.createElement('section');panel.className='premium-inspector visual-execution-inspector';panel.dataset.visualInspector=id;panel.innerHTML='<span class="kicker">VISUAL EXECUTION INSPECTOR · MISMO EVENT INSPECTOR</span><h3>Identidad, recorrido y evidencia</h3><p>Selecciona un objeto, celda, bucket, operador o conexión. El timeline conserva el estado educativo.</p><dl></dl>';root.append(panel);last='';}
    function refresh(){ensure();const s=api.getState(),key=`${s.view?.timelineKey||''}:${s.index}:${s.event?.type}:${s.event?.rowIds?.join('|')}:${s.event?.operatorId||''}`;if(key!==eventKey){selection=null;eventKey=key;}
      for(const n of root.querySelectorAll(selector)){if(n.closest('.visual-execution-inspector'))continue;if(!n.hasAttribute('tabindex'))n.setAttribute('tabindex','0');if(!n.hasAttribute('role'))n.setAttribute('role','button');if(!n.hasAttribute('aria-label'))n.setAttribute('aria-label',`Inspeccionar ${identity(n).id}`);}
      const data=facts(s,selection),json=JSON.stringify(data);if(json===last)return;last=json;panel.querySelector('dl').innerHTML=Object.entries(data).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    }
    const select=e=>{if(e.target.closest('.visual-execution-inspector'))return;const n=e.target.closest(selector);if(n&&root.contains(n)){refresh();selection=identity(n);refresh();}};
    root.addEventListener('click',select,true);root.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)&&e.target.closest(selector)){e.preventDefault();select(e);}},true);
    const observer=new MutationObserver(records=>{if(records.some(r=>!r.target.closest?.('.visual-execution-inspector')))refresh();});observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['data-event','data-event-type','data-animated-flow-progress','data-progress']});
    const entry=Object.freeze({refresh,getSelection:()=>selection,getFacts:()=>facts(api.getState(),selection)});registry.set(id,entry);refresh();return entry;
  }
  globalThis.OracleVisualExecutionInspector=Object.freeze({facts,identity,register,refresh:id=>registry.get(id)?.refresh(),get:id=>registry.get(id),registered:()=>[...registry.keys()]});
})();
