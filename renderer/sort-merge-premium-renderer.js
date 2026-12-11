(() => {
  "use strict";
  const clamp=p=>Math.max(0,Math.min(1,Number(p)||0));
  const display=(s,side,r)=>`${r.id} · ${r[s[side].key]??'NULL'}`;
  const isOrdered=(s,side)=>{const keys=s[side].rows.map(r=>r[s[side].key]).filter(k=>k!=null);return keys.every((k,i)=>!i||keys[i-1]<=k);};
  function project(s,t,index,p=1){
    const e=t.events[index],history=t.events.slice(0,index+1),g=globalThis.OraclePremiumGraphics,c=g.colors,R=globalThis.OraclePremiumExecutionScene.route;
    let phase=e.label,objects=[],arrived=p>=1,completedSort=null,activeSide=null,comparison=[],selected=[];
    const queues={};
    for(const side of ['left','right']){
      const sort=[...history].reverse().find(a=>a.type==='SORT_INPUT'&&a.source===s[side].name);
      queues[side]=sort?sort.rowIds.map(id=>s[side].rows.find(r=>r.id===id)).filter(Boolean):[];
      if(e===sort&&p<1)queues[side]=[];
    }
    let targetY=290;
    if(e.type==='SORT_INPUT'){
      activeSide=e.source===s.left.name?'left':'right';const ids=e.rowIds,raw=p/.82*ids.length,i=Math.min(Math.max(0,ids.length-1),Math.floor(raw)),local=p>=.82?1:raw-i,q=clamp(local/.86);
      const current=s[activeSide].rows.find(r=>r.id===ids[i]),count=p>=.82?ids.length:i+(q>=1?1:0);
      queues[activeSide]=ids.slice(0,count).map(id=>s[activeSide].rows.find(r=>r.id===id));
      const page=Math.floor(i/4),rowSlot=i-page*4;targetY=(activeSide==='left'?200:490)+81+rowSlot*24;
      if(current){objects=[{id:`${activeSide}:${current.id}`,label:current.id,rowIds:[current.id],routeId:`sort-${activeSide}`,progress:q,hide:q>=1,color:q>=1?c.received:c.transit}];selected=[current.id];}
      arrived=p>=.82;completedSort=activeSide;
      phase=arrived?`${s[activeSide].name}: secuencia disponible`:`${isOrdered(s,activeSide)?'Entrada ya ordenada; se conserva su secuencia':'Preparación agregada de ordenación'} · ${i+1}/${ids.length}`;
    }else if(e.type==='MERGE_ADVANCE'){
      const ids=e.rowIds,raw=p/.82*ids.length,i=Math.min(ids.length-1,Math.floor(raw)),local=p>=.82?1:raw-i,q=clamp(local/.86),side=i===0?'left':'right',row=s[side].rows.find(r=>r.id===ids[i]);
      if(row)objects=[{id:`${side}:${row.id}`,label:row.id,rowIds:[row.id],routeId:`${side}-merge`,progress:q,color:p>=.82?(ids.length>1?c.received:c.absent):c.transit}];
      selected=ids;arrived=p>=.82;
      comparison=[`Izquierda: ${display(s,'left',s.left.rows.find(r=>r.id===ids[0]))}`,ids.length>1?`Coincidencias: ${ids.slice(1).join(', ')}`:'Sin coincidencia declarada'];
      phase=arrived?(ids.length>1?`Claves coincidentes · ${ids.length-1} pareja(s); emisión separada`:'Sin coincidencias; avanza la entrada izquierda'):'Merge · avance agregado de las filas declaradas';
    }else if(e.type==='EMIT_ROW'){
      const q=clamp(p/.82);arrived=p>=.82;objects=[{id:`result:${e.result.leftId}:${e.result.rightId}`,label:`${e.result.leftId}+${e.result.rightId}`,rowIds:[...e.rowIds],routeId:'merge-results',progress:q,color:arrived?c.received:c.transit,hide:arrived}];
      selected=e.rowIds;phase=arrived?'Resultado recibido con ambos IDs':'Emisión de la pareja coincidente';comparison=[`Izquierda: ${e.result.leftId}`,`Derecha: ${e.result.rightId}`];
    }else if(e.type==='TABLE_ACCESS'){selected=e.rowIds;phase='Filas disponibles; no implica una lectura física animada';}
    else if(e.type==='READ_BLOCK')phase=`Solicitud lógica · ${e.blockIds.join(', ')} · sin I/O físico supuesto`;
    const state=globalThis.OracleJoinComparisonEngine.stateAt(t,arrived?index:Math.max(0,index-1));
    const emitted=t.events.slice(0,index).filter(a=>a.type==='EMIT_ROW').length,slot=e.type==='EMIT_ROW'?emitted:Math.max(0,emitted-1),resultY=611+slot*24;
    const routes=[
      R('sort-left','left-table','left-sort',[[250,295],[310,295],[310,260],[380,260],[380,e.type==='SORT_INPUT'&&activeSide==='left'?targetY:281],[443,e.type==='SORT_INPUT'&&activeSide==='left'?targetY:281]],['SORT_INPUT']),
      R('sort-right','right-table','right-sort',[[250,605],[310,605],[310,640],[380,640],[380,e.type==='SORT_INPUT'&&activeSide==='right'?targetY:571],[443,e.type==='SORT_INPUT'&&activeSide==='right'?targetY:571]],['SORT_INPUT']),
      R('left-merge','left-sort','merge-engine',[[680,300],[745,300],[745,370],[845,370]],['MERGE_ADVANCE']),
      R('right-merge','right-sort','merge-engine',[[680,590],[755,590],[755,440],[845,440]],['MERGE_ADVANCE']),
      R('merge-results','merge-engine','results',[[1000,485],[1050,485],[1050,resultY],[1118,resultY]],['EMIT_ROW'],'result-row')
    ];
    const tableRows=side=>s[side].rows.slice(0,4).map(r=>({id:`${side}:${r.id}`,rowId:r.id,label:display(s,side,r),active:selected.includes(r.id)}));
    const queueRows=side=>{const list=queues[side],active=side===activeSide&&e.type==='SORT_INPUT';const page=active?Math.floor(Math.min(e.rowIds.length-1,Math.floor(p/.82*e.rowIds.length))/4):0;return list.slice(page*4,page*4+4).map(r=>({id:`${side}:${r.id}`,rowId:r.id,label:display(s,side,r),received:true,active:selected.includes(r.id)}));};
    const nodes=[
      {id:'left-table',type:'table',x:30,y:180,w:250,h:190,label:s.left.name,column:s.left.key,rows:tableRows('left')},
      {id:'right-table',type:'table',x:30,y:490,w:250,h:190,label:s.right.name,column:s.right.key,rows:tableRows('right')},
      {id:'left-sort',type:'sort',x:425,y:200,w:255,h:180,label:isOrdered(s,'left')?'ORDERED INPUT A':'SORT ENGINE A',lines:[isOrdered(s,'left')?'Dataset ya ordenado · no swaps simulados':'SORT_INPUT · operación agregada'],rows:queueRows('left'),active:completedSort==='left'},
      {id:'right-sort',type:'sort',x:425,y:490,w:255,h:200,label:isOrdered(s,'right')?'ORDERED INPUT B':'SORT ENGINE B',lines:[isOrdered(s,'right')?'Dataset ya ordenado · no swaps simulados':'SORT_INPUT · operación agregada'],rows:queueRows('right'),active:completedSort==='right'},
      {id:'merge-engine',type:'merge',x:820,y:285,w:250,h:210,label:'MERGE ENGINE',lines:['Avance agregado · claves y duplicados'],rows:e.type==='MERGE_ADVANCE'?e.rowIds.map((id,i)=>({id:`${i?'right':'left'}:${id}`,rowId:id,label:id,active:true})).slice(0,4):[],active:e.type==='MERGE_ADVANCE'||e.type==='EMIT_ROW'},
      {id:'compare-unit',type:'compare',x:820,y:545,w:180,h:145,label:'COMPARE UNIT',lines:comparison.length?comparison:['Referencias lógicas','Sin comparaciones inventadas'],active:e.type==='MERGE_ADVANCE'},
      {id:'results',type:'results',x:1100,y:530,w:145,h:190,label:'RESULTS',lines:[`${state.output.length} pares recibidos`],rows:state.output.map(r=>({id:`result:${r.leftId}:${r.rightId}`,label:`${r.leftId}+${r.rightId}`,received:true})),state:e.type==='EMIT_ROW'&&arrived?'received':''}
    ];
    return {title:'Sort Merge Join',subtitle:'Dos secuencias. Claves alineadas. La multiplicidad conserva ambos orígenes.',event:e,phase,detail:typeof e.explanation==='string'?e.explanation:'',limit:'Flujo lógico del motor existente. SORT_INPUT es agregado; no se simulan swaps, punteros ni comparaciones fallidas.',nodes,routes,objects,state,output:state.output,arrived,queues,isOrdered:{left:isOrdered(s,'left'),right:isOrdered(s,'right')}};
  }
  globalThis.OraclePremiumSortMergeRenderer=Object.freeze({project,isOrdered});
})();
