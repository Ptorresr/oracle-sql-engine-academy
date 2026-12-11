(() => {
  'use strict';
  const clamp=p=>Math.max(0,Math.min(1,Number(p)||0));
  function project(s,t,index,p=1){
    const G=globalThis.OraclePremiumGraphics,C=G.colors,R=globalThis.OraclePremiumExecutionScene.route,e=t.events[index],a=t.parameters,arrived=p>=.82,q=clamp(p/.82),state=globalThis.OracleOptimizerCardinalityEngine.stateAt(t,arrived?index:Math.max(0,index-1));
    const labels={INDEX_LOOKUP_EDUCATIONAL:'Índice educativo · sin traza B-Tree',FULL_SCAN_EDUCATIONAL:'Acceso amplio educativo',EVIDENCE_INSUFFICIENT:'Evidencia insuficiente',EMPTY_RESULT_EDUCATIONAL:'Resultado vacío educativo',NESTED_LOOPS_EDUCATIONAL:'Nested Loops educativo',HASH_JOIN_EDUCATIONAL:'Hash Join educativo',SORT_MERGE_EDUCATIONAL:'Sort Merge educativo'};
    const rows=s.tables.flatMap(t=>t.rows),output=state.resultRowIds||[],routes=[
      R('predicate-estimate','inputs','estimator',[[600,285],[655,285]],['CARDINALITY_ESTIMATE'],'declared-input'),
      R('estimate-alternatives','estimator','alternatives',[[900,285],[960,285]],['ACCESS_PATH_SELECTED'],'derived-value'),
      R('table-logical-access','source','logical-access',[[300,375],[350,375],[350,530],[650,530]],['TABLE_ACCESS']),
      R('logical-results','logical-access','results',[[900,550],[930,550],[930,600],[960,600]],['EMIT_ROW'],'result-row')
    ];
    let objects=[],phase=e.explanation.what;
    if(e.type==='TABLE_ACCESS'&&e.rowIds.length){const f=q*e.rowIds.length,k=Math.min(e.rowIds.length-1,Math.floor(f)),id=e.rowIds[k];objects=[{id,label:id,rowIds:[id],type:'data-row',routeId:'table-logical-access',progress:arrived?1:Math.min(1,f-k),color:arrived?C.received:C.transit,hide:arrived}];phase=arrived?'Muestra lógica recibida; no representa bloques leídos':`${id} · muestra declarada hacia acceso lógico`;}
    if(e.type==='EMIT_ROW'){const id=e.rowIds[0];objects=[{id,label:id,rowIds:[id],type:'result-row',routeId:'logical-results',progress:q,color:arrived?C.received:C.transit,hide:arrived}];phase=arrived?`${id} recibido en Results`:`${id} · emisión del resultado sintético`;}
    const processed=t.events.slice(0,arrived?index+1:index).some(x=>x.type==='TABLE_ACCESS');
    const nodes=[
      {id:'source',type:'table',x:30,y:205,w:270,h:235,label:'TABLAS DE ORIGEN',column:'ID · MUESTRA SINTÉTICA',rows:rows.slice(0,5).map(r=>({id:r.id,label:r.id,active:e.rowIds.includes(r.id)}))},
      {id:'inputs',type:'engine',x:370,y:205,w:230,h:150,label:'INPUTS / FILTER',lines:[`Población declarada: ${a.baseRows}`,`Selectividad: ${a.declaredSelectivity*100} %`,`Distribución: ${a.distribution}`,`Estadísticas: ${a.statisticsStatus}`],active:e.type==='CARDINALITY_ESTIMATE'},
      {id:'estimator',type:'engine',x:655,y:205,w:245,h:150,label:'CARDINALITY ESTIMATOR',lines:[`ceil(${a.baseRows} × ${a.declaredSelectivity})`,`= ${a.estimatedRows} filas estimadas*`,'Cálculo derivado · no E-Rows'],active:e.type==='CARDINALITY_ESTIMATE',state:a.statisticsStatus==='absent'?'warning':''},
      {id:'alternatives',type:'engine',x:960,y:205,w:270,h:205,label:'ACCESS / JOIN OPTIONS',lines:[labels[a.accessPath]||a.accessPath,labels[a.joinAlternative]||a.joinAlternative,`Índice declarado: ${a.indexAvailable?'sí':'no'}`,'Reglas locales, no decisiones CBO'],active:e.type==='ACCESS_PATH_SELECTED'},
      {id:'logical-access',type:'engine',x:650,y:455,w:250,h:200,label:'LOGICAL TABLE ACCESS',lines:['Muestra declarada · sin SQL real','Sin navegación física inventada'],rows:processed?e.type==='TABLE_ACCESS'?e.rowIds.slice(0,3).map(id=>({id,label:id,received:true})):(t.events.find(e=>e.type==='TABLE_ACCESS')?.rowIds||[]).slice(0,3).map(id=>({id,label:id,received:true})):[],active:e.type==='TABLE_ACCESS'},
      {id:'results',type:'results',x:960,y:535,w:270,h:160,label:'RESULTS / EVIDENCE',lines:[a.observationRows===null?'Observación: ausente':`Observación declarada: ${a.observationRows}`],rows:output.slice(-3).map(id=>({id,label:id,received:true})),state:output.length?'received':''}
    ];
    return {title:'Optimizer & Cardinality',subtitle:'Entradas declaradas → cálculo reproducible → alternativas educativas → muestra lógica.',event:e,phase,detail:e.explanation.how,nodes,routes,objects,arrived,state,output,activeRoutes:e.type==='CARDINALITY_ESTIMATE'?{'predicate-estimate':q}:e.type==='ACCESS_PATH_SELECTED'?{'estimate-alternatives':q}:{},limit:'No es una ejecución del CBO. La estimación no es una observación. No hay traza B-Tree, ROWID, Unique/Range Scan ni lecturas físicas en este modelo. Las conexiones superiores representan dependencia de cálculo, sin paquetes de filas.'};
  }
  globalThis.OraclePremiumOptimizerRenderer=Object.freeze({project});
})();
