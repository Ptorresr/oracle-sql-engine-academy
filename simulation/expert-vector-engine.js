(() => {
  'use strict';
  const S=globalThis.OracleSqlSemanticCore,D=globalThis.OracleVectorDistanceEngine;
  const clamp=(value,low,high,defaultValue)=>Number.isFinite(Number(value))?Math.max(low,Math.min(high,Math.trunc(Number(value)))):defaultValue;
  const byDistance=(a,b)=>a.distance-b.distance||a.id.localeCompare(b.id);
  function normalize(data,p={}){
    const dimensions=p.dimensions===2||p.dimensions==='2'?2:3,metric=['COSINE','EUCLIDEAN','DOT'].includes(p.metric)?p.metric:'COSINE';
    if(!Array.isArray(data?.documents)||data.documents.length<3||data.documents.length>24||new Set(data.documents.map(row=>row.id)).size!==data.documents.length)throw new TypeError('El modelo vectorial admite 3–24 documentos con IDs únicos.');
    const query=data.queryVector.slice(0,dimensions),documents=data.documents.map(row=>({...S.clone(row),vector:row.vector.slice(0,dimensions)}));
    if(documents.some(row=>!D.valid(query,row.vector)||D.calculate(metric,query,row.vector).value===null))throw new TypeError('Vectores incompatibles o vector cero para distancia coseno.');
    return {dimensions,metric,topK:clamp(p.topK,1,3,2),neighbors:clamp(p.neighbors,1,3,2),ef:clamp(p.ef,1,8,4),probes:clamp(p.probes,1,3,1),filter:p.filter||'all',variant:p.variant||'exact',query,documents};
  }
  function rank(config,ids){return config.documents.filter(row=>ids.includes(row.id)&&(config.filter==='all'||row.category===config.filter)).map(row=>({...row,distance:D.calculate(config.metric,config.query,row.vector).value})).filter(row=>row.distance!==null).sort(byDistance);}
  function buildGraph(config){
    const levels=[2,0,1,0,2,0,0,1],layers=[];
    for(let level=2;level>=0;level--){
      const nodes=config.documents.filter((_,i)=>(levels[i]??0)>=level),edges=new Map();
      for(const row of nodes){const nearest=nodes.filter(other=>other.id!==row.id).map(other=>({id:other.id,distance:D.calculate(config.metric,row.vector,other.vector).value})).sort(byDistance).slice(0,config.neighbors);
        for(const other of nearest){const [a,b]=[row.id,other.id].sort();edges.set(a+'|'+b,{a,b,level});}}
      layers.push({level,nodeIds:nodes.map(row=>row.id),edges:[...edges.values()]});
    }
    return {levels,layers,entry:config.documents[0].id,rule:'Niveles fijos [2, 0, 1, 0, 2, 0, 0, 1]; vecinos k-NN simétricos por métrica. Modelo educativo, no construcción interna de Oracle.'};
  }
  function searchGraph(config,graph){
    const trace=[],distances=new Map(),seen=new Set();
    const evaluate=(id,reason,level)=>{if(!distances.has(id)){const row=config.documents.find(row=>row.id===id),distance=D.calculate(config.metric,config.query,row.vector).value;distances.set(id,distance);trace.push({type:'distance',id,distance,reason,level});}return distances.get(id);};
    let current=graph.entry;
    trace.push({type:'entry',id:current,level:2});evaluate(current,'entry',2);
    for(const layer of graph.layers.filter(layer=>layer.level>0)){
      let improving=true;
      while(improving){improving=false;const neighbors=layer.edges.filter(e=>e.a===current||e.b===current).map(e=>e.a===current?e.b:e.a),best=neighbors.map(id=>({id,distance:evaluate(id,'greedy-neighbor',layer.level)})).sort(byDistance)[0];
        if(best&&(best.distance<evaluate(current,'current',layer.level)||best.distance===distances.get(current)&&best.id<current)){trace.push({type:'hop',from:current,to:best.id,level:layer.level});current=best.id;improving=true;}}
      trace.push({type:'descend',id:current,fromLevel:layer.level,toLevel:layer.level-1});
    }
    const layer=graph.layers.find(layer=>layer.level===0),queue=[{id:current,distance:evaluate(current,'entry-l0',0)}],queued=new Set([current]);
    while(queue.length&&seen.size<config.ef){queue.sort(byDistance);const next=queue.shift();if(seen.has(next.id))continue;seen.add(next.id);trace.push({type:'expand',id:next.id,level:0,queue:queue.map(row=>row.id)});
      for(const edge of layer.edges.filter(e=>e.a===next.id||e.b===next.id)){const id=edge.a===next.id?edge.b:edge.a,distance=evaluate(id,'candidate-neighbor',0);if(!queued.has(id)){queue.push({id,distance});queued.add(id);}}}
    return {candidateIds:[...distances.keys()],expanded:[...seen],trace,distanceEvaluations:distances.size};
  }
  function buildIvf(config){
    const docs=config.documents,dist=(a,b)=>D.euclidean(a,b)**2;
    let centroids=[docs[0].vector.slice()];
    while(centroids.length<3){const candidate=docs.map(row=>({row,distance:Math.min(...centroids.map(c=>dist(c,row.vector)))})).sort((a,b)=>b.distance-a.distance||a.row.id.localeCompare(b.row.id))[0];centroids.push(candidate.row.vector.slice());}
    let assignment=[],iterations=0;
    for(;iterations<8;iterations++){
      const next=docs.map(row=>centroids.map((vector,id)=>({id,distance:dist(row.vector,vector)})).sort((a,b)=>a.distance-b.distance||a.id-b.id)[0].id);
      const stable=JSON.stringify(next)===JSON.stringify(assignment);assignment=next;
      centroids=centroids.map((old,id)=>{const members=docs.filter((_,i)=>assignment[i]===id);return members.length?old.map((_,axis)=>members.reduce((sum,row)=>sum+row.vector[axis],0)/members.length):old;});
      if(stable){iterations++;break;}
    }
    return {iterations,clusters:centroids.map((vector,id)=>({id:`cluster-${id}`,vector,rowIds:docs.filter((_,i)=>assignment[i]===id).map(row=>row.id)})),rule:'k-means L2 determinista, inicialización por puntos alejados y hasta ocho iteraciones; no reproduce entrenamiento interno de Oracle.'};
  }
  function searchIvf(config,index){
    const ranked=index.clusters.map(cluster=>({...cluster,distance:D.calculate(config.metric,config.query,cluster.vector).value})).sort(byDistance),selected=ranked.slice(0,config.probes);
    const candidateIds=selected.flatMap(cluster=>cluster.rowIds).filter(id=>{const row=config.documents.find(row=>row.id===id);return config.filter==='all'||row.category===config.filter;});
    return {centroids:ranked,selectedIds:selected.map(cluster=>cluster.id),candidateIds,distanceEvaluations:3+candidateIds.length};
  }
  function compare(data,params={}){
    const config=normalize(data,params),graph=buildGraph(config),ivf=buildIvf(config),hnswSearch=searchGraph(config,graph),ivfSearch=searchIvf(config,ivf),all=config.documents.map(row=>row.id),exact=rank(config,all).slice(0,config.topK),truth=new Set(exact.map(row=>row.id));
    const result=(method,candidateIds,evaluations)=>{const results=rank(config,candidateIds).slice(0,config.topK);return {method,candidateIds,results,distanceEvaluations:evaluations,recall:truth.size?results.filter(row=>truth.has(row.id)).length/truth.size:null};};
    return S.freeze({config,graph,ivf,hnswSearch,ivfSearch,exact,strategies:[result('exact',all,config.documents.filter(row=>config.filter==='all'||row.category===config.filter).length),result('hnsw',hnswSearch.candidateIds,hnswSearch.distanceEvaluations),result('ivf',ivfSearch.candidateIds,ivfSearch.distanceEvaluations)],comparable:{dataset:data.id,metric:config.metric,dimensions:config.dimensions,filter:config.filter,topK:config.topK,query:config.query}});
  }
  function sql(config,method){return `-- Oracle AI Database 26ai; vectores sintéticos. No se ejecuta desde la academia.
CREATE TABLE ACADEMY_VECTORS (id VARCHAR2(20) PRIMARY KEY, category VARCHAR2(40), embedding VECTOR(${config.dimensions}, FLOAT32));
${config.documents.map(row=>`INSERT INTO ACADEMY_VECTORS VALUES ('${row.id}', '${row.category}', TO_VECTOR('${JSON.stringify(row.vector)}', ${config.dimensions}, FLOAT32));`).join('\n')}
${method==='hnsw'?`CREATE VECTOR INDEX ACADEMY_HNSW ON ACADEMY_VECTORS (embedding) ORGANIZATION INMEMORY NEIGHBOR GRAPH DISTANCE ${config.metric};`:method==='ivf'?`CREATE VECTOR INDEX ACADEMY_IVF ON ACADEMY_VECTORS (embedding) ORGANIZATION NEIGHBOR PARTITIONS DISTANCE ${config.metric} PARAMETERS (TYPE IVF, NEIGHBOR PARTITIONS 3);`:'-- Búsqueda exacta: sin exigir un índice aproximado.'}
SELECT id, VECTOR_DISTANCE(embedding, TO_VECTOR('${JSON.stringify(config.query)}', ${config.dimensions}, FLOAT32), ${config.metric}) AS distance
FROM ACADEMY_VECTORS${config.filter==='all'?'':" WHERE category = '"+String(config.filter).replace(/'/g,"''")+"'"}
ORDER BY distance${method==='exact'?', id':''}
FETCH ${method==='exact'?'EXACT FIRST':'APPROX FIRST'} ${config.topK} ROWS ONLY;
-- El recorrido JS es educativo; ni el grafo, ni sus niveles ni sus límites son parámetros internos inferidos de Oracle.`;}
  function createTimeline(data,params={}){
    const analysis=compare(data,params),config=analysis.config,method=['hnsw','ivf'].includes(config.variant)?config.variant:config.variant==='comparison'?'hnsw':'exact',strategy=analysis.strategies.find(s=>s.method===method);
    const b=S.builder({id:`expert-vector-${data.id}`,title:method==='hnsw'?'HNSW · capas y vecinos':method==='ivf'?'IVF · centroides y particiones':'Vector Search · distancia y Top-K',sql:sql(config,method),rows:config.documents,params:{...config,method},limit:'Embeddings sintéticos y algoritmos JavaScript educativos; no inferencia, índice Oracle, plan observado ni benchmark real.'});
    b.emit('EMBEDDING_DEFINED','query','query',{label:`Consulta sintética · ${config.dimensions} dimensiones`,explanation:'Las coordenadas son datos explícitos del escenario, no la salida de un modelo de embeddings.',update:s=>{s.nodes.query=[{id:'query-key',label:JSON.stringify(config.query)}];s.facts.method=method;s.facts.computed=[];s.facts.expanded=[];}});
    const emitDistance=(id,location,extra={})=>{const row=config.documents.find(row=>row.id===id),distance=D.calculate(config.metric,config.query,row.vector).value;
      b.emit('VECTOR_DISTANCE_CALCULATED',location,'distance',{rowIds:[id],label:`${id} · ${config.metric} = ${distance.toFixed(5)}`,explanation:`Comparación local sobre ${config.dimensions} coordenadas. ${config.metric==='DOT'?'DOT devuelve el producto interno negado; menor distancia corresponde a mayor producto.':'Se ordena por distancia ascendente.'} No mide trabajo de Oracle.`,moves:[{id,type:'vector-reference',label:id,rowIds:[id],source:location,target:'distance'}],update:s=>{s.metrics.comparisons++;s.facts.computed.push(id);s.facts.current={id,vector:row.vector,query:config.query,distance,similarity:config.metric==='DOT'?-distance:null,...extra};s.nodes.distance=[{id,label:`${id} · ${distance.toFixed(5)}`}];}});
    };
    if(method==='hnsw'){
      for(const trace of analysis.hnswSearch.trace){
        const node=(id,level)=>`h${level}:${id}`;
        if(trace.type==='distance')emitDistance(trace.id,node(trace.id,trace.level),{level:trace.level,reason:trace.reason});
        else if(trace.type==='entry'||trace.type==='hop'||trace.type==='descend'){
          const source=trace.type==='entry'?'query':node(trace.from||trace.id,trace.fromLevel??trace.level),target=node(trace.to||trace.id,trace.toLevel??trace.level);
          b.emit(trace.type==='entry'?'HNSW_ENTRY':trace.type==='hop'?'HNSW_GREEDY_HOP':'HNSW_LAYER_DESCEND',source,target,{label:trace.type==='descend'?`Descender L${trace.fromLevel} → L${trace.toLevel}`:trace.type==='entry'?'Entrar por el nodo declarado':`${trace.from} → ${trace.to} · mejora local`,explanation:'Referencia de consulta sobre una conexión del grafo educativo; no representa una fila ni tráfico físico.',moves:[{id:'query-key',type:'search-key',label:'QUERY',rowIds:[],source,target}],detail:{queryIds:['query-key']},update:s=>{s.facts.queryLocation=target;}});
        }else b.emit('HNSW_CANDIDATE_EXPANDED',node(trace.id,0),node(trace.id,0),{rowIds:[trace.id],label:`Extraer ${trace.id} de candidatos`,explanation:'La cola selecciona el candidato conocido con menor distancia. Esta selección ilumina el nodo; no inventa un salto entre nodos desconectados.',update:s=>{s.facts.expanded.push(trace.id);s.facts.queue=trace.queue;}});
      }
    }else if(method==='ivf'){
      for(const cluster of analysis.ivfSearch.centroids)b.emit('IVF_CENTROID_COMPARED','query',cluster.id,{label:`Centroide ${cluster.id}: ${cluster.distance.toFixed(5)}`,explanation:'Se compara la consulta con un centroide calculado por el k-means L2 educativo.',update:s=>{s.metrics.comparisons++;s.facts.centroid=cluster.id;s.facts.selected=analysis.ivfSearch.selectedIds;}});
      for(const id of strategy.candidateIds)emitDistance(id,analysis.ivf.clusters.find(cluster=>cluster.rowIds.includes(id)).id);
    }else for(const row of config.documents.filter(row=>config.filter==='all'||row.category===config.filter))emitDistance(row.id,'store');
    const ranked=rank(config,strategy.candidateIds);
    for(const row of ranked)b.emit('VECTOR_RANKED','distance','ranking',{rowIds:[row.id],label:`Ordenar ${row.id} por distancia`,explanation:'El ranking conserva identidad y distancia calculada del candidato; empates se ordenan por ID en el modelo exacto.',moves:[{id:row.id,type:'vector-reference',label:row.id,rowIds:[row.id],source:'distance',target:'ranking'}],update:s=>{(s.nodes.ranking??=[]).push({id:row.id,label:`${row.id} · ${row.distance.toFixed(5)}`});}});
    for(const row of strategy.results)b.result({id:row.id,label:`${row.id} · ${row.distance.toFixed(5)}`,values:{label:row.label,distance:row.distance,category:row.category},originIds:[row.id]},'ranking');
    b.emit('RECALL_CHECKED','ranking','results',{label:strategy.recall===null?'Sin objetivos elegibles para recall':`Recall educativo: ${(strategy.recall*100).toFixed(1)}%`,explanation:'La referencia exacta usa el mismo corpus, consulta, métrica, dimensionalidad, filtro y K. Recall es una propiedad de este resultado sintético; no una medición de Oracle.',update:s=>{s.facts.recall=strategy.recall;s.facts.distanceEvaluations=strategy.distanceEvaluations;}});
    return b.finish({runKey:JSON.stringify([data.id,params]),analysis,graph:method,source:S.clone(data),challenge:[{question:'¿Cuántas dimensiones usa el vector de consulta actual?',answer:String(config.dimensions),explanation:'El espacio de búsqueda usa todas las coordenadas indicadas, aunque el diagrama sea una proyección.'},{question:'¿Cuántas filas devuelve este Top-K del modelo?',answer:String(strategy.results.length),explanation:'El resultado respeta el filtro y la estrategia; puede contener menos de K candidatos elegibles.'}]});
  }
  globalThis.OracleExpertVectorEngine=S.freeze({normalize,rank,buildGraph,searchGraph,buildIvf,searchIvf,compare,createTimeline});
})();
