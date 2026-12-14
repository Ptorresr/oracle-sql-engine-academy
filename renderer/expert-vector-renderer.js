(() => {
  'use strict';
  const S=globalThis.OracleSqlSemanticCore,cache=new WeakMap();
  const node=(id,label,x,y,w,h,kind)=>({id,label,x,y,w,h,type:'expert-module',kind});
  function geometry(t){
    if(cache.has(t))return cache.get(t);const method=t.params.method,nodes=[],routes=[],zones=[];
    const add=(a,b,points,kind='data',key=`${a}--${b}`)=>{const route=globalThis.OraclePremiumExecutionScene.route(key,a,b,points,[...new Set(t.events.filter(e=>e.moves.some(m=>m.source===a&&m.target===b||m.source===b&&m.target===a)).map(e=>e.type))],kind==='dependency'?'search-key':'vector-reference');routes.push({...route,kind,transportField:kind==='dependency'?'queryIds':'rowIds'});};
    let width=2100,height=1450;
    if(method==='hnsw'){
      height=Math.max(1550,1050+Math.ceil(t.rows.length/4)*250);
      nodes.push(node('query','QUERY · EMBEDDING',40,200,270,220,'vector-register'),node('store','CORPUS · MISMAS 8 IDENTIDADES',40,700,270,380,'vector-store'),node('distance','DISTANCE ALU',1550,240,400,270,'vector-alu'),node('ranking','CANDIDATOS · DISTANCIA',1550,700,400,330,'ranking'),node('results','RESULTS · TOP-K',1550,1160,400,270,'results'));
      for(const layer of t.analysis.graph.layers){
        const start=layer.level===2?220:layer.level===1?550:900;
        zones.push({x:350,y:start-80,w:990,h:layer.level===0?440:230,label:`CAPA L${layer.level} · ${layer.nodeIds.length} nodos · conexiones de vecindad`});
        layer.nodeIds.forEach((id,i)=>nodes.push({...node(`h${layer.level}:${id}`,id,layer.level===2?580+i*450:380+(i%4)*240,start+(layer.level===0?Math.floor(i/4)*250:0),160,100,'graph-node'),docId:id,level:layer.level}));
      }
      const by=id=>nodes.find(n=>n.id===id),entry=by('h2:'+t.analysis.graph.entry);
      add('query',entry.id,[[310,300],[330,300],[330,165],[entry.x+80,165],[entry.x+80,entry.y]],'dependency');
      for(const layer of t.analysis.graph.layers){
        layer.edges.forEach((edge,i)=>{const a=by(`h${layer.level}:${edge.a}`),b=by(`h${layer.level}:${edge.b}`),top=Math.min(a.y,b.y)-45-(i%3)*12;
          add(a.id,b.id,a.y===b.y?[[a.x+80,a.y],[a.x+80,top],[b.x+80,top],[b.x+80,b.y]]:[[a.x+80,a.y],[a.x+80,a.y-45],[345,a.y-45],[345,b.y-45],[b.x+80,b.y-45],[b.x+80,b.y]],'dependency',`edge:${layer.level}:${edge.a}:${edge.b}`);
        });
        for(const id of layer.nodeIds)if(layer.level>0){const a=by(`h${layer.level}:${id}`),b=by(`h${layer.level-1}:${id}`);add(a.id,b.id,[[a.x+80,a.y],[a.x+80,a.y-60],[1390,a.y-60],[1390,b.y-60],[b.x+80,b.y-60],[b.x+80,b.y]],'dependency');}
      }
      const sources=[...new Set(t.events.filter(e=>e.type==='VECTOR_DISTANCE_CALCULATED').map(e=>e.source))];
      for(const id of sources){const n=by(id);add(id,'distance',[[n.x+80,n.y],[n.x+80,n.y-65],[1435,n.y-65],[1435,450],[1550,450]]);}
      add('distance','ranking',[[1750,510],[1750,700]]);add('ranking','results',[[1750,1030],[1750,1160]]);
    }else if(method==='ivf'){
      nodes.push(node('query','QUERY · EMBEDDING',50,180,300,230,'vector-register'),node('store','CORPUS · REFERENCIA',50,740,300,380,'vector-store'),node('distance','DISTANCE ALU',620,950,350,270,'vector-alu'),node('ranking','RANKING · CANDIDATOS',1170,950,350,350,'ranking'),node('results','RESULTS · TOP-K',1650,950,350,350,'results'));
      t.analysis.ivf.clusters.forEach((cluster,i)=>{const n=node(cluster.id,`IVF · CENTROIDE ${i+1}`,430+i*430,300,340,450,'centroid');nodes.push(n);add('query',n.id,[[350,220+i*18],[400+i*10,220+i*18],[400+i*10,180],[n.x+170,180],[n.x+170,300]],'dependency');add(n.id,'distance',[[n.x+170,750],[n.x+170,840],[795,840],[795,950]]);});
      add('distance','ranking',[[970,1085],[1070,1085],[1070,1125],[1170,1125]]);add('ranking','results',[[1520,1125],[1650,1125]]);
      zones.push({x:400,y:230,w:1280,h:560,label:'PARTICIONES POR CENTROIDE · DATOS PERSISTENTES DEL ÍNDICE EDUCATIVO'});
    }else{
      nodes.push(node('query','QUERY · EMBEDDING',40,200,300,230,'vector-register'),node('store','CORPUS · SCAN EXACTO',40,650,350,420,'vector-store'),node('distance','DISTANCE ALU',600,450,350,300,'vector-alu'),node('ranking','RANKING · DISTANCIA',1130,400,350,400,'ranking'),node('results','RESULTS · TOP-K',1630,500,330,350,'results'));
      add('store','distance',[[390,850],[480,850],[480,600],[600,600]]);add('query','distance',[[340,320],[480,320],[480,500],[600,500]],'dependency');add('distance','ranking',[[950,600],[1130,600]]);add('ranking','results',[[1480,600],[1550,600],[1550,675],[1630,675]]);
      zones.push({x:570,y:350,w:960,h:500,label:'EVALUACIÓN EXACTA · DISTANCIA A CADA FILA ELEGIBLE'});
    }
    for(const event of t.events)for(const move of event.moves)if(!routes.some(route=>route.sourceNode===move.source&&route.targetNode===move.target||route.sourceNode===move.target&&route.targetNode===move.source))throw Error('Missing vector route: '+move.source+' → '+move.target);
    const value=S.freeze({nodes,routes,zones,width,height});cache.set(t,value);return value;
  }
  function project(_scenario,t,index,progress){
    const p=Math.max(0,Math.min(1,Number(progress)||0)),event=t.events[index],state=S.stateAt(t,index,p),g=geometry(t),facts=state.facts,byDoc=id=>t.rows.find(row=>row.id===id);
    const nodes=g.nodes.map(n=>{
      let rows=state.nodes[n.id]||[],extra={};
      if(n.id==='query')extra.vector=t.params.query;
      if(n.id==='store')rows=t.rows.map(row=>({id:row.id,label:`${row.id} · [${row.vector.join(',')}]`,active:event.rowIds.includes(row.id)}));
      if(n.kind==='graph-node'){const found=facts.computed?.includes(n.docId),doc=byDoc(n.docId);extra={docId:n.docId,query:facts.queryLocation===n.id&&!event.moves.some(m=>m.id==='query-key'&&m.source===n.id&&p<1),distance:found?globalThis.OracleVectorDistanceEngine.calculate(t.params.metric,t.params.query,doc.vector).value:undefined};}
      if(n.kind==='centroid'){const cluster=t.analysis.ivf.clusters.find(c=>c.id===n.id);rows=cluster.rowIds.map(id=>({id,label:id,active:event.rowIds.includes(id)}));extra.caption='μ = ['+cluster.vector.map(x=>x.toFixed(2)).join(',')+']';}
      if(n.id==='distance'){let current=facts.current;if(event.type==='VECTOR_RANKED'&&facts.computed?.includes(event.rowIds[0])){const row=byDoc(event.rowIds[0]);current={id:row.id,query:t.params.query,vector:row.vector,distance:globalThis.OracleVectorDistanceEngine.calculate(t.params.metric,t.params.query,row.vector).value};}extra={current,metric:t.params.metric};}
      if(n.id==='results')rows=state.output.map(row=>({id:row.id,label:row.label,received:true}));
      return {...n,rows,rowIds:n.docId?[n.docId]:[],active:event.active.includes(n.id)||n.docId&&event.rowIds.includes(n.docId)||facts.selected?.includes(n.id),expertVisual:{kind:n.kind,...extra},lines:[]};
    });
    const objects=event.moves.map(move=>{const route=g.routes.find(r=>r.sourceNode===move.source&&r.targetNode===move.target||r.sourceNode===move.target&&r.targetNode===move.source);return {...move,routeId:route.id,direction:route.sourceNode===move.source?'forward':'reverse',progress:p,hide:p>=1};});
    const activeRoutes=event.type==='IVF_CENTROID_COMPARED'?Object.fromEntries(g.routes.filter(r=>r.sourceNode==='query'&&r.targetNode===event.target).map(r=>[r.id,p])):event.type==='VECTOR_DISTANCE_CALCULATED'&&t.params.method==='exact'?{'query--distance':p}:{};
    return {timelineKey:t.runKey,title:t.title,optimizeIdleRoutes:true,logicalRelations:true,subtitle:t.params.method==='hnsw'?'Grafo educativo por capas; la disposición no es un mapa de distancias. Consulta lógica, no tráfico físico.':t.params.method==='ivf'?'Centroides k-means L2 y particiones del dataset · selección por métrica; sin reproducir internals de Oracle.':'Embeddings sintéticos · todas las coordenadas intervienen en la distancia; menor distancia se ordena primero.',legendNote:'CONTEOS DEL MODELO · SIN BENCHMARK',bounds:{width:g.width,height:g.height},zones:g.zones,event,nodes,routes:g.routes,objects,activeRoutes,state,output:state.output,phase:event.label,detail:event.explanation,limit:t.limit};
  }
  globalThis.OracleExpertVectorRenderer=Object.freeze({geometry,project});
})();
