(() => {
  'use strict';
  const clamp=p=>Math.max(0,Math.min(1,Number(p)||0));
  function project(s,t,index,p=1){
    const e=t.events[index],G=globalThis.OraclePremiumGraphics,C=G.colors,R=globalThis.OraclePremiumExecutionScene.route,q=clamp(p/.82),arrived=p>=.82;
    const state=globalThis.OracleWorkareaTempEngine.stateAt(t,arrived?index:Math.max(0,index-1));
    const history=t.events.slice(0,arrived?index+1:index),written=history.filter(e=>e.type==='TEMP_WRITE').length;
    const params=t.parameters,initialProcess=e.type==='WORKAREA_PROCESS'&&e.workareaState.currentPhase===1;
    let phase=e.explanation.what,objects=[];
    const port=G.datafilePort({x:1000,y:400,w:200,h:300});
    const tempPoints=[[800,350],[885,350],[885,260],[1240,260],[1240,port.y],[port.x,port.y]];
    const tempRoute=R('workarea-temp','workarea','temp',tempPoints,['TEMP_WRITE','TEMP_READ'],'data-block');
    const routes=[R('operation-memory','sql-operation','workarea',[[300,325],[365,325],[365,380],[490,380]],['WORKAREA_PROCESS'],'data-batch'),Object.freeze({...tempRoute,sourceNode:e.type==='TEMP_READ'?'temp':'workarea',targetNode:e.type==='TEMP_READ'?'workarea':'temp',direction:e.type==='TEMP_READ'?'reverse':'forward'}),R('workarea-results','workarea','results',[[800,430],[905,430],[905,640],[820,640]],['WORKAREA_COMPLETE'],'result-batch')];
    if(e.type==='TEMP_WRITE'||e.type==='TEMP_READ'){
      const id=e.blockIds[0];objects=[{id,label:id,type:'data-block',blockIds:[id],rowIds:[...e.rowIds],routeId:'workarea-temp',progress:q,color:arrived?C.received:C.transit,hide:arrived}];phase=`${e.type==='TEMP_WRITE'?'Escritura':'Lectura'} TEMP educativa · ${Math.round(q*100)} % · ${id}`;
    }else if(initialProcess&&e.rowIds.length){objects=[{id:`batch:${e.rowIds.join('|')}`,label:`${e.rowIds.length} filas`,type:'data-batch',rowIds:[...e.rowIds],routeId:'operation-memory',progress:q,color:arrived?C.received:C.transit,hide:arrived}];phase=arrived?'Lote de muestra disponible en Workarea':'Procesamiento inicial · lote lógico hacia Workarea';}
    else if(e.type==='WORKAREA_COMPLETE'&&e.rowIds.length){objects=[{id:`batch:${e.rowIds.join('|')}`,label:`${e.rowIds.length} filas`,type:'result-batch',rowIds:[...e.rowIds],routeId:'workarea-results',progress:q,color:arrived?C.received:C.transit,hide:arrived}];phase=arrived?'Resultado recibido · muestra declarada':`Resultado de ${params.classificationLabel} en tránsito`;
    }else if(e.type==='WORKAREA_PROCESS')phase=`Procesamiento en memoria · fase ${e.workareaState.currentPhase}; sin I/O adicional inventado`;
    const residents=[...new Set(state.processedRowIds)],sample=e.rowIds;
    const nodes=[
      {id:'sql-operation',type:'engine',x:50,y:220,w:250,h:190,label:'SQL PROCESSING ENGINE',lines:[params.operation==='HASH_JOIN'?'Operación HASH JOIN':'Operación SORT',`${params.rows} filas educativas · muestra ${sample.length}`],rows:sample.slice(0,4).map(id=>({id,rowId:id,label:id,active:initialProcess}))},
      {id:'workarea',type:'memory',x:460,y:200,w:380,h:260,label:'PGA / WORKAREA',lines:[`Presupuesto*: ${params.memoryBudgetUnits} · trabajo*: ${params.estimatedWorkUnits}`,`${params.classificationLabel} · fase ${state.workareaState.currentPhase}`],rows:residents.slice(0,4).map(id=>({id,rowId:id,label:id,received:true})),blockIds:e.type==='TEMP_READ'&&arrived?e.blockIds:[],blockPort:{x:800,y:350},active:['WORKAREA_ALLOCATE','WORKAREA_PROCESS','TEMP_READ','TEMP_WRITE','WORKAREA_COMPLETE'].includes(e.type),state:arrived?'received':''},
      {id:'temp',type:'temp',x:1000,y:400,w:200,h:300,label:'TEMP STORAGE',lines:[`${state.metrics.tempWriteEvents} escrituras* / ${state.metrics.tempReadEvents} lecturas*`],blockIds:written?['TEMP-EDUCATIONAL']:[],blockPort:port,state:e.type==='TEMP_WRITE'&&arrived?'received':'',active:e.type==='TEMP_WRITE'||e.type==='TEMP_READ'},
      {id:'results',type:'results',x:575,y:550,w:300,h:150,label:'RESULTS',lines:[arrived&&e.type==='WORKAREA_COMPLETE'?'Muestra lógica recibida':'Esperando finalización'],rows:(state.resultRowIds||[]).slice(0,3).map(id=>({id,rowId:id,label:id,received:true})),state:e.type==='WORKAREA_COMPLETE'&&arrived?'received':''}
    ];
    return {title:'PGA · Workareas · TEMP',subtitle:'Memoria de trabajo, fases temporales y resultados con identidad persistente.',event:e,phase,detail:`${e.explanation.how} ${e.explanation.why}`,limit:'Unidades, clasificación y fases ilustrativas del modelo. TEMP-EDUCATIONAL es el ID del lote declarado; no representa un bloque físico medido. No se inventan particiones ni I/O.',nodes,routes,objects,state,arrived,output:state.resultRowIds||[],blockPalette:{...G.createBlockPalette(s.blockLayout.map(b=>b.blockId)),'TEMP-EDUCATIONAL':{top:'#ffe7a6',light:'#ffc857',front:'#a76913',side:'#63400f',edge:'#ffe7a6'}}};
  }
  globalThis.OraclePremiumWorkareaRenderer=Object.freeze({project});
})();
