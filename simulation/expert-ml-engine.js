(() => {
  'use strict';
  const S=globalThis.OracleSqlSemanticCore,mean=xs=>xs.reduce((n,x)=>n+x,0)/xs.length;
  const dist2=(a,b)=>a.reduce((n,x,i)=>n+(x-b[i])**2,0),bounded=(v,min,max,d)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Math.trunc(Number(v)))):d;
  function prepare(rows,trainSize){
    if(!Array.isArray(rows)||rows.length<6||rows.length>24||new Set(rows.map(r=>r.id)).size!==rows.length)throw TypeError('ML educativo requiere6–24filas conID único.');
    const dimensions=rows[0].features.length;if(dimensions<1||dimensions>2||rows.some(r=>r.features.length!==dimensions||r.features.some(x=>x!==null&&!Number.isFinite(x))))throw TypeError('Features: 1–2dimensiones, números finitos o NULL.');
    const n=Math.min(rows.length-2,trainSize),training=rows.slice(0,n),means=Array.from({length:dimensions},(_,i)=>{const values=training.map(r=>r.features[i]).filter(x=>x!==null);if(!values.length)throw TypeError('No se puede imputar una columna de entrenamiento completamente NULL.');return mean(values);});
    const imputed=rows.map((r,i)=>({...S.clone(r),split:i<n?'train':'validation',prepared:r.features.map((x,axis)=>x===null?means[axis]:x),imputed:r.features.some(x=>x===null)})),scales=means.map((_,axis)=>Math.sqrt(mean(imputed.slice(0,n).map(r=>(r.prepared[axis]-means[axis])**2)))||1);
    return {rows:imputed,training:imputed.slice(0,n),validation:imputed.slice(n),means,scales,rule:'Partición por orden declarado. Imputación/media y escala ajustadas exclusivamente con training; no se usa validación para elegir parámetros.'};
  }
  function stump(rows){
    if(rows.some(r=>![0,1].includes(r.target)))throw TypeError('La clasificación del caso requiere objetivos0/1.');
    const xs=[...new Set(rows.map(r=>r.prepared[0]))].sort((a,b)=>a-b),thresholds=[xs[0]-1,...xs.slice(1).map((x,i)=>(x+xs[i])/2),xs.at(-1)+1],candidates=[];
    for(const threshold of thresholds)for(const direction of [1,-1]){const errors=rows.filter(r=>(direction===1?Number(r.prepared[0]>=threshold):Number(r.prepared[0]<threshold))!==r.target).length;candidates.push({kind:'stump',threshold,direction,errors});}
    return candidates.sort((a,b)=>a.errors-b.errors||a.threshold-b.threshold||b.direction-a.direction)[0];
  }
  function linear(rows){
    if(rows.some(r=>!Number.isFinite(r.target)))throw TypeError('Regresión requiere targets numéricos finitos.');
    const mx=mean(rows.map(r=>r.prepared[0])),my=mean(rows.map(r=>r.target)),den=rows.reduce((n,r)=>n+(r.prepared[0]-mx)**2,0),slope=den?rows.reduce((n,r)=>n+(r.prepared[0]-mx)*(r.target-my),0)/den:0;
    return {kind:'linear',slope,intercept:my-slope*mx,constantFeature:den===0};
  }
  function kmeans(rows,k){
    const vectors=rows.map(r=>r.standardized),snapshots=[];let centers=[vectors[0].slice()];
    while(centers.length<k){const next=vectors.map((x,i)=>({x,i,d:Math.min(...centers.map(c=>dist2(c,x)))})).sort((a,b)=>b.d-a.d||a.i-b.i)[0];centers.push(next.x.slice());}
    let assignments=[];
    for(let iteration=1;iteration<=12;iteration++){
      const next=vectors.map(x=>centers.map((c,id)=>({id,d:dist2(c,x)})).sort((a,b)=>a.d-b.d||a.id-b.id)[0].id),stable=JSON.stringify(next)===JSON.stringify(assignments);assignments=next;centers=centers.map((old,id)=>{const members=vectors.filter((_,i)=>assignments[i]===id);return members.length?old.map((_,axis)=>mean(members.map(x=>x[axis]))):old;});snapshots.push({iteration,assignments:[...assignments],centers:S.clone(centers)});if(stable)break;
    }
    return {kind:'kmeans',k,centers,assignments,snapshots,inertia:vectors.reduce((n,x,i)=>n+dist2(x,centers[assignments[i]]),0)};
  }
  function baseline(rows,threshold){const mu=mean(rows.map(r=>r.prepared[0])),sigma=Math.sqrt(mean(rows.map(r=>(r.prepared[0]-mu)**2)));return {kind:'zscore',mean:mu,sigma,threshold,rule:'Desviación poblacional del training; |z|≥umbral marca1=anomalía local. Siσ=0, un valor diferente deμ se marca sin inventar unz finito.'};}
  function predict(model,values){
    if(model.kind==='stump')return {prediction:model.direction===1?Number(values[0]>=model.threshold):Number(values[0]<model.threshold)};
    if(model.kind==='linear')return {prediction:model.intercept+model.slope*values[0]};
    if(model.kind==='kmeans'){const ranked=model.centers.map((c,cluster)=>({cluster,distance:Math.sqrt(dist2(c,values))})).sort((a,b)=>a.distance-b.distance||a.cluster-b.cluster);return {prediction:ranked[0].cluster,distance:ranked[0].distance};}
    const z=model.sigma?(values[0]-model.mean)/model.sigma:null;return {prediction:model.sigma?Number(Math.abs(z)>=model.threshold):Number(values[0]!==model.mean),z};
  }
  function metrics(kind,rows,model){
    if(kind==='clustering')return {trainingInertia:model.inertia,validationMeanSquaredDistance:mean(rows.map(r=>r.distance**2)),validationCount:rows.length,interpretation:'Distancias sobre features estandarizadas. No accuracy: no se usaron clases verdaderas.'};
    if(kind==='regression'){const mae=mean(rows.map(r=>Math.abs(r.prediction-r.target))),mse=mean(rows.map(r=>(r.prediction-r.target)**2)),avg=mean(rows.map(r=>r.target)),sst=rows.reduce((n,r)=>n+(r.target-avg)**2,0),sse=rows.reduce((n,r)=>n+(r.prediction-r.target)**2,0);return {mae,rmse:Math.sqrt(mse),rSquared:sst?1-sse/sst:null,validationCount:rows.length};}
    const out={tp:0,tn:0,fp:0,fn:0};for(const row of rows)out[row.prediction===1?row.target===1?'tp':'fp':row.target===1?'fn':'tn']++;return {...out,accuracy:(out.tp+out.tn)/rows.length,precision:out.tp+out.fp?out.tp/(out.tp+out.fp):null,recall:out.tp+out.fn?out.tp/(out.tp+out.fn):null,validationCount:rows.length,positiveClass:kind==='anomaly'?'1=anomalía local (OraclePREDICTION de anomalías usa0 para anómalo)':'1=abandono'};
  }
  function analyze(data,p={}){
    const variant=['classification','regression','clustering','anomaly'].includes(p.variant)?p.variant:'classification',task=data.tasks[variant],prep=prepare(task.rows,bounded(p.trainSize,4,6,6));
    for(const row of prep.rows)row.standardized=row.prepared.map((v,i)=>(v-prep.means[i])/prep.scales[i]);
    const training=prep.rows.filter(r=>r.split==='train'),validation=prep.rows.filter(r=>r.split==='validation'),model=variant==='classification'?stump(training):variant==='regression'?linear(training):variant==='clustering'?kmeans(training,bounded(p.clusters,2,3,2)):baseline(training,bounded(p.threshold,2,4,3));
    const score=row=>({...row,...predict(model,variant==='clustering'?row.standardized:row.prepared)}),scored=validation.map(score),queryFeatures=p.query==='lower'?task.query.map(x=>x*.5):p.query==='higher'?task.query.map(x=>x*1.5):task.query.slice(),query=score({id:'NEW-1',label:'Caso nuevo · sin target conocido',features:queryFeatures,prepared:queryFeatures,standardized:queryFeatures.map((x,i)=>(x-prep.means[i])/prep.scales[i]),split:'inference'});
    return S.freeze({variant,task,prep:{...prep,training,validation},model,scored,query,metrics:metrics(variant,scored,model)});
  }
  function sql(a){
    const fn=a.variant==='regression'?'REGRESSION':a.variant==='clustering'?'CLUSTERING':'CLASSIFICATION',name='ACADEMY_'+a.variant.toUpperCase(),target=a.variant==='clustering'||a.variant==='anomaly'?'NULL':"'target'",algo={classification:'ALGO_DECISION_TREE',regression:'ALGO_GENERALIZED_LINEAR_MODEL',clustering:'ALGO_KMEANS',anomaly:'ALGO_SUPPORT_VECTOR_MACHINES'}[a.variant];
    return `-- Oracle26ai OML forSQL · referencia, no equivalencia con el algoritmoJS.\n-- Preparar academy_ml_train / academy_ml_apply con case_id, features y target apropiado.\n-- Para clustering/anomalías, excluir las etiquetas de referencia de train/apply.\n-- Requiere CREATE MINING MODEL y privilegios de datos. No ejecutar en esta página.\nCREATE TABLE academy_ml_settings (setting_name VARCHAR2(128), setting_value VARCHAR2(4000));\nINSERT INTO academy_ml_settings VALUES (DBMS_DATA_MINING.ALGO_NAME, DBMS_DATA_MINING.${algo});\nBEGIN\n DBMS_DATA_MINING.CREATE_MODEL(\n  model_name => '${name}', mining_function => DBMS_DATA_MINING.${fn},\n  data_table_name => 'ACADEMY_ML_TRAIN', case_id_column_name => 'CASE_ID',\n  target_column_name => ${target}, settings_table_name => 'ACADEMY_ML_SETTINGS');\nEND;\n/\nSELECT case_id, ${a.variant==='clustering'?'CLUSTER_ID':'PREDICTION'}(${name} USING *) AS model_result\nFROM academy_ml_apply;\n-- Validar con datos separados y métricas apropiadas; no reutilizar target como feature.\n-- AnomalyOracle:0=anómalo,1=típico. El modeloJS usa1=anomalía y no implementaSVM.\n`;
  }
  function createTimeline(data,p={}){
    const a=analyze(data,p),rows=a.prep.rows.map(r=>({...S.clone(r),values:{features:r.features,target:r.target??null,split:r.split}})),b=S.builder({id:'expert-ml-'+data.id,title:a.task.title+' · modelo educativo',rows:[...rows,{...a.query,values:{features:a.query.features,split:'inference'}}],params:{...p,variant:a.variant},sql:sql(a),limit:'AlgoritmosJavaScript acotados y datasets sintéticos; no son Oracle Machine Learning, inferencia remota ni evaluación de personas reales.'});
    const send=(type,source,target,item,explanation,update=()=>{})=>b.emit(type,source,target,{rowIds:item.originIds||[item.id],label:item.label||item.id,explanation,moves:[{id:item.id,label:item.label||item.id,type:item.type||'data-row',rowIds:item.originIds||[item.id],source,target}],update:s=>{(s.nodes[target]??=[]).push(S.clone(item));update(s);}});
    b.emit('ML_DATA_SPLIT','data','preparation',{label:'Separar training y validación antes de preparar',explanation:a.prep.rule,update:s=>{s.facts.trainIds=a.prep.training.map(r=>r.id);s.facts.validationIds=a.prep.validation.map(r=>r.id);s.facts.preparation={means:a.prep.means,scales:a.prep.scales};s.facts.phase='preparation';}});
    for(const row of a.prep.training){send('TRAIN_ROW_PREPARED','data','preparation',row,`${row.id}: ${row.imputed?'NULL imputado usando media de training.':'Valor válido.'} Features=${JSON.stringify(row.prepared)}.`,s=>{s.metrics.rowsRead++;s.nodes.preparation=[S.clone(row)];});send('TRAIN_SAMPLE_ACCEPTED','preparation','trainer',row,'Se incorpora al conjunto de ajuste, sin consultar los targets de validación.');}
    if(a.variant==='clustering')for(const snap of a.model.snapshots)b.emit('KMEANS_ITERATION','trainer','trainer',{rowIds:a.prep.training.map(r=>r.id),label:`k-means · iteración ${snap.iteration}`,explanation:'Asignar por distanciaL2 y recalcular medias sobre features estandarizadas. Iteraciones del algoritmo local, no Oracle.',update:s=>{s.facts.iteration=snap.iteration;s.facts.clusterState=snap;}});
    send('MODEL_FITTED','trainer','model',{id:'model-1',label:a.model.kind.toUpperCase()+' · AJUSTADO',type:'ml-model',originIds:a.prep.training.map(r=>r.id)},'Artefacto calculado exclusivamente a partir del training. No se selecciona un modelo usando el resultado de validación.',s=>{s.facts.model=a.model;s.facts.phase='validation';});
    const targetFor=row=>a.variant==='clustering'?'cluster-'+row.prediction:a.variant==='classification'?'class-'+row.prediction:a.variant==='anomaly'?row.prediction?'alert':'typical':'estimates';
    for(const row of a.scored){send('VALIDATION_ROW_PREPARED','data','preparation',row,'Se aplican medias/escalas ya ajustadas; el target queda reservado para contrastar la predicción.',s=>{s.metrics.rowsRead++;s.nodes.preparation=[S.clone(row)];});send('VALIDATION_SAMPLE','preparation','scorer',row,'Referencia de validación: el predictor solo consume features preparadas.');
      const target=targetFor(row);send('MODEL_PREDICTED','scorer',target,{...row,label:row.id+' → '+(a.variant==='clustering'?'C':'')+(Number.isInteger(row.prediction)?row.prediction:row.prediction.toFixed(3))},'Predicción calculada por el modelo local. No se ofrece probabilidad o confianza no calibrada.',s=>{s.facts.currentPrediction={id:row.id,prediction:row.prediction,target:row.target??null,z:row.z??null,distance:row.distance??null};s.metrics.comparisons++;});
      b.result({id:row.id,label:row.id+' · '+row.prediction,originIds:[row.id],values:{split:'validation',prediction:row.prediction,target:row.target??null,...(row.z!==undefined?{z:row.z}:{}),...(row.distance!==undefined?{distance:row.distance}:{})}},target);
    }
    send('VALIDATION_METRICS','scorer','metrics',{id:'metrics-1',label:'MÉTRICAS · VALIDACIÓN',type:'metric-record',originIds:a.scored.map(r=>r.id)},'Métricas derivadas del holdout sintético. No estiman calidad universal ni rendimiento de Oracle.',s=>{s.facts.metrics=a.metrics;s.facts.phase='inference';});
    send('INFERENCE_REQUEST','new','scorer',a.query,'Caso nuevo sin target conocido; no se integra en el entrenamiento.');send('INFERENCE_PREDICTED','scorer',targetFor(a.query),{...a.query,label:'NEW-1 → '+a.query.prediction},'Predicción educativa sobre el caso nuevo. No implica una decisión empresarial automática.',s=>{s.facts.currentPrediction={id:'NEW-1',prediction:a.query.prediction,target:null,z:a.query.z??null,distance:a.query.distance??null};});b.result({id:'NEW-1',label:'NEW-1 · inferencia',originIds:['NEW-1'],values:{split:'inference',prediction:a.query.prediction,target:null}},targetFor(a.query));
    return b.finish({runKey:JSON.stringify([data.id,p]),analysis:a,source:S.clone(data),challenge:[{question:'¿Cuántas filas se usan para entrenar este modelo?',answer:String(a.prep.training.length),explanation:'Training y holdout se separan antes de ajustar imputación, escalas y modelo.'},{question:'¿Se conoce el target real de NEW-1? Responde no.',answer:'no',explanation:'La inferencia no dispone de verdad de referencia; las métricas se calculan solo con la validación declarada.'}]});
  }
  globalThis.OracleExpertMlEngine=S.freeze({prepare,stump,linear,kmeans,baseline,predict,metrics,analyze,createTimeline});
})();
