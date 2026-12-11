(() => {
  'use strict';
  const C=globalThis.OracleSqlSemanticCore,variants=['non-correlated','correlated','scalar','exists','not-exists','in','not-in','any','all'];
  function createTimeline(dataset,input={}){
    const variant=variants.includes(input.variant)?input.variant:'non-correlated',p={variant,inner:['empty','with-null','single'].includes(input.inner)?input.inner:'declared',operator:['=','>','>=','<'].includes(input.operator)?input.operator:'>'},rows=C.clone(dataset.rows),correlated=['correlated','exists','not-exists'].includes(variant);
    let reference=C.clone(variant==='correlated'?rows:dataset.reference);
    if(p.inner==='empty')reference=[];if(p.inner==='single')reference=reference.slice(0,1);if(p.inner==='with-null')reference.push({id:`${dataset.id}-inner-null`,dept:null,threshold:null,salary:null,label:'NULL explícito · sin clave'});
    const innerTable=variant==='correlated'?'academy_inner_staff':'academy_rules';
    const condition={
      'non-correlated':`s.salary > (SELECT AVG(q.threshold) FROM ${innerTable} q)`,
      correlated:`s.salary > (SELECT AVG(q.salary) FROM ${innerTable} q WHERE q.dept = s.dept)`,
      exists:`EXISTS (SELECT 1 FROM ${innerTable} q WHERE q.dept = s.dept)`,
      'not-exists':`NOT EXISTS (SELECT 1 FROM ${innerTable} q WHERE q.dept = s.dept)`,
      in:`s.dept IN (SELECT q.dept FROM ${innerTable} q)`,
      'not-in':`s.dept NOT IN (SELECT q.dept FROM ${innerTable} q)`,
      any:`s.salary ${p.operator} ANY (SELECT q.threshold FROM ${innerTable} q)`,
      all:`s.salary ${p.operator} ALL (SELECT q.threshold FROM ${innerTable} q)`
    }[variant];
    const sql=`-- ${innerTable}: conjunto interno visible (${p.inner}); evaluación lógica, no plan físico.\nSELECT s.staff_id, s.name${variant==='scalar'?`, (SELECT q.threshold FROM ${innerTable} q) AS scalar_value`:''}\nFROM academy_staff s${variant==='scalar'?'':`\nWHERE ${condition}`}\nORDER BY s.staff_id;`;
    const b=C.builder({id:`subquery:${dataset.id}:${variant}`,title:`Subquery · ${variant.toUpperCase()}`,sql,rows,reference,params:p,limit:'Intérprete de este subconjunto SQL. WHERE conserva TRUE; UNKNOWN no es FALSE. Dependencias y evaluaciones lógicas, sin afirmar ejecución física por fila ni decisiones de unnesting del CBO.'});
    b.emit('SUBQUERY_START','input','engine',{label:`${variant} · ${reference.length} fila(s) internas`,update:s=>{s.facts.innerMode=p.inner;s.facts.correlated=correlated;s.metrics.unknown=0;s.nodes.memory=[];}});
    const move=(r,source,target)=>({id:r.id,source,target,rowIds:r.originIds||[r.id],label:r.label||r.id});
    const evaluateInner=outer=>{
      const selected=[];b.emit('SUBQUERY_BIND','engine','memory',{rowIds:outer?[outer.id]:[],label:outer?`Nueva dependencia lógica: ${outer.id}; reemplazar resultado interno anterior.`:'Evaluar el conjunto interno independiente.',update:s=>{s.nodes.memory=[];s.facts.outerRow=outer?.id||null;}});
      for(const r of reference){b.read(r,'reference');let truth=true;if(correlated){truth=C.eq(r.dept,outer.dept);b.emit('CORRELATION_EVAL','engine','memory',{rowIds:[outer.id,r.id],label:`${outer.id} ↔ ${r.id}: dept = dept → ${C.truth(truth)}`,absent:truth!==true,update:s=>{s.metrics.comparisons++;s.facts.correlation={outer:outer.id,inner:r.id,truth:C.truth(truth)};}});}if(truth===true){selected.push(r);b.emit('INNER_ROW_STORE','engine','memory',{rowIds:[r.id],label:`Conservar ${r.id} en el resultado interno`,moves:[move(r,'engine','memory')],update:s=>{s.nodes.memory.push({...r,received:true});s.nodes.engine=[];}});}}
      const value=variant==='correlated'?C.aggregate(selected.map(r=>r.salary),'AVG'):variant==='non-correlated'?C.aggregate(selected.map(r=>r.threshold),'AVG'):variant==='scalar'?selected[0]?.threshold??null:null;
      const material=selected.map(r=>({...r,received:true}));
      b.emit('SUBQUERY_RESULT','engine','memory',{rowIds:selected.map(r=>r.id),label:`Resultado interno: ${selected.length} fila(s)${['correlated','non-correlated','scalar'].includes(variant)?` · valor ${value??'NULL'}`:''}`,moves:[],update:s=>{s.nodes.memory=material;s.facts.innerCount=selected.length;s.facts.innerValue=value;}});
      return {selected,value};
    };
    const constant=correlated?null:evaluateInner(null);
    if(variant==='scalar'&&reference.length>1){b.emit('SCALAR_CARDINALITY_ERROR','memory','engine',{rowIds:reference.map(r=>r.id),label:'Error escalar: más de una fila (semántica ORA-01427). No hay resultado SQL válido.',absent:true,update:s=>{s.facts.error='SCALAR_CARDINALITY';}});return b.finish({error:'La subconsulta escalar devuelve más de una fila.',engineType:'subquery-engine',memoryLabel:'RESULTADO INTERNO · ERROR',challenge:[]});}
    for(const r of rows){b.read(r);const inner=correlated?evaluateInner(r):constant;let truth,value=inner.value;
      switch(variant){case 'non-correlated':case 'correlated':truth=C.compare(r.salary,value,'>');break;case 'scalar':truth=true;break;case 'exists':truth=inner.selected.length>0;break;case 'not-exists':truth=inner.selected.length===0;break;case 'in':truth=C.any(r.dept,inner.selected.map(x=>x.dept));break;case 'not-in':truth=C.not(C.any(r.dept,inner.selected.map(x=>x.dept)));break;case 'any':truth=C.any(r.salary,inner.selected.map(x=>x.threshold),p.operator);break;case 'all':truth=C.all(r.salary,inner.selected.map(x=>x.threshold),p.operator);break;}
      b.emit('SUBQUERY_PREDICATE','memory','engine',{rowIds:[r.id,...inner.selected.map(x=>x.id)],label:`${r.id} · ${variant==='scalar'?`valor escalar ${value??'NULL'}`:C.truth(truth)}`,absent:truth!==true,update:s=>{s.metrics.comparisons++;if(truth===null)s.metrics.unknown++;s.facts.current={row:r.id,truth:C.truth(truth),scalar:value,innerRows:inner.selected.map(x=>x.id)};s.nodes.engine=[{...r,label:`${r.id}: ${C.truth(truth)}`}];}});
      if(truth===true)b.result({id:r.id,originIds:[r.id],values:variant==='scalar'?{staff_id:r.staff_id,name:r.name,scalar_value:value}:{staff_id:r.staff_id,name:r.name},label:`${r.staff_id} · ${r.name}${variant==='scalar'?` · ${value??'NULL'}`:''}`});
    }
    const unknown=b.state.metrics.unknown;
    b.emit('SUBQUERY_COMPLETE','engine','results',{label:`${b.state.output.length} filas · ${unknown} UNKNOWN`,update:s=>{s.facts.optimizer='La correlación expresa dependencia lógica; no garantiza reevaluación física ni caché de resultados.';}});
    return b.finish({engineType:'subquery-engine',engineLabel:'SUBQUERY / COMPARISON',memoryLabel:'RESULTADO INTERNO · DEPENDENCIA',referenceLabel:innerTable.toUpperCase(),analysis:{innerRows:reference.length,unknown,emptyAny:false,emptyAll:true},challenge:[{question:'¿Cuántas filas devuelve el SQL actual?',answer:String(b.state.output.length),hint:'Solo TRUE pasa WHERE; una proyección escalar conserva las filas.',explanation:'El resultado se obtiene del predicado ternario o de la proyección escalar.'},{question:'¿Cuántos predicados externos evaluaron UNKNOWN?',answer:String(unknown),hint:'Consulta el contador unknown, distinto de FALSE.',explanation:'NULL propaga UNKNOWN salvo las identidades del conjunto vacío.'},{question:'¿ALL sobre un conjunto vacío devuelve TRUE?',answer:'si',hint:'No hay comparación que contradiga ALL.',explanation:'ANY vacío = FALSE; ALL vacío = TRUE, incluso para un operando NULL.'},{question:'¿Una subconsulta correlacionada obliga a una lectura física por fila externa?',answer:'no',hint:'Semántica lógica y plan físico son niveles distintos.',explanation:'El optimizador puede transformar consultas compatibles; mide el plan real.'}]});
  }
  globalThis.OracleMasterSubqueryEngine=C.freeze({createTimeline,variants});
})();
