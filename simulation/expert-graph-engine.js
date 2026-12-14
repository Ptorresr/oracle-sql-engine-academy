(() => {
  'use strict';const S=globalThis.OracleSqlSemanticCore;
  function analyze(data,p={}){
    const variant=['traversal','paths','pattern'].includes(p.variant)?p.variant:'traversal',maxDepth=Math.max(1,Math.min(3,Math.trunc(Number(p.depth))||3)),minWeight=Number.isFinite(Number(p.minWeight))?Math.max(0,Number(p.minWeight)):0,relation=p.relation||'all';
    if(!Array.isArray(data.vertices)||data.vertices.length<2||data.vertices.length>9||new Set(data.vertices.map(r=>r.id)).size!==data.vertices.length||!data.vertices.some(r=>r.id===data.start)||!data.vertices.some(r=>r.id===data.target)||data.edges.length>16||new Set(data.edges.map(r=>r.id)).size!==data.edges.length)throw TypeError('Grafo acotado: 2–9vértices y hasta16aristas únicas.');
    for(const edge of data.edges)if(!data.vertices.some(v=>v.id===edge.source)||!data.vertices.some(v=>v.id===edge.target)||!Number.isFinite(edge.weight))throw TypeError('Arista inválida.');
    const trace=[],results=[],seen=new Set([data.start]);
    function visit(id,vertices,edges){
      if(edges.length>=maxDepth)return;
      for(const edge of data.edges.filter(edge=>edge.source===id)){
        const accepted=edge.weight>=minWeight&&(relation==='all'||edge.relation===relation)&&!vertices.includes(edge.target);trace.push({kind:'check',edge:edge.id,accepted,reason:vertices.includes(edge.target)?'Vértice ya presente en el camino simple.':edge.weight<minWeight?'Peso inferior al umbral.':relation!=='all'&&edge.relation!==relation?'Relación distinta de la seleccionada.':'Arista dirigida compatible.'});if(!accepted)continue;
        const nextVertices=[...vertices,edge.target],nextEdges=[...edges,edge.id],fresh=!seen.has(edge.target);seen.add(edge.target);trace.push({kind:'forward',edge:edge.id,vertices:nextVertices,edges:nextEdges});
        const match=variant==='traversal'?fresh:variant==='paths'?edge.target===data.target:nextEdges.length===2;
        if(match){const row={id:variant==='traversal'?'visit:'+edge.target:'path:'+nextEdges.join(':'),label:nextVertices.join(' → '),values:{vertices:nextVertices.join(' → '),edges:nextEdges.join(', '),hops:nextEdges.length,totalWeight:nextEdges.reduce((n,id)=>n+data.edges.find(e=>e.id===id).weight,0)},originIds:nextVertices,at:edge.target};results.push(row);trace.push({kind:'match',row:S.clone(row)});}
        if(!(variant==='pattern'&&nextEdges.length===2))visit(edge.target,nextVertices,nextEdges);
        trace.push({kind:'back',edge:edge.id,vertices:[...vertices],edges:[...edges]});
      }
    }
    visit(data.start,[data.start],[]);return S.freeze({variant,maxDepth,minWeight,relation,trace,results,reachable:[...seen],pattern:'Dos aristas dirigidas consecutivas, vértices distintos; filtros de relación/peso en ambas aristas. Modelo de pattern matching acotado, no intérprete SQL/PGQ.'});
  }
  function sql(data,a){
    const queries=[],depths=a.variant==='pattern'?(a.maxDepth>=2?[2]:[]):Array.from({length:a.maxDepth},(_,i)=>i+1);
    for(const depth of depths){
      const vertices=Array.from({length:depth+1},(_,i)=>'v'+i),edges=Array.from({length:depth},(_,i)=>'e'+(i+1)),pattern='(v0 IS entity)'+edges.map((edge,i)=>`-[${edge} IS link]->(${vertices[i+1]} IS entity)`).join(''),conditions=[`v0.id = '${data.start}'`];
      for(let i=0;i<vertices.length;i++)for(let j=i+1;j<vertices.length;j++)conditions.push(`${vertices[i]}.id <> ${vertices[j]}.id`);
      for(const edge of edges){conditions.push(`${edge}.weight >= ${a.minWeight}`);if(a.relation!=='all')conditions.push(`${edge}.relation = '${a.relation}'`);}
      if(a.variant==='paths')conditions.push(`${vertices.at(-1)}.id = '${data.target}'`);
      const vertexPath=vertices.map(v=>v+'.id').join(" || ' -> ' || "),edgePath=edges.map(e=>e+'.id').join(" || ':' || ");
      queries.push(`SELECT * FROM GRAPH_TABLE(academy_graph\n MATCH ${pattern}\n WHERE ${conditions.join(' AND ')}\n COLUMNS (v0.id AS source_id, ${vertices.at(-1)}.id AS target_id,\n  ${vertexPath} AS vertex_path, ${edgePath} AS edge_path,\n  ${edges.map(e=>e+'.weight').join(' + ')} AS total_weight, ${depth} AS hops))`);
    }
    const query=queries.length?(a.variant==='traversal'?`SELECT DISTINCT target_id FROM (\n${queries.join('\nUNION ALL\n')}\n) ORDER BY target_id`:`SELECT * FROM (\n${queries.join('\nUNION ALL\n')}\n) ORDER BY edge_path`):"SELECT CAST(NULL AS VARCHAR2(30)) AS target_id FROM dual WHERE 1=0";
    return `-- Oracle26ai · SQL Property Graph. Requiere tablas/PK y privilegios.\n-- academy_vertices(id,name,kind); academy_edges(id,source_id,target_id,relation,weight).\nCREATE PROPERTY GRAPH academy_graph\n VERTEX TABLES (academy_vertices KEY(id) LABEL entity PROPERTIES(id, name, kind))\n EDGE TABLES (academy_edges KEY(id)\n  SOURCE KEY(source_id) REFERENCES academy_vertices(id)\n  DESTINATION KEY(target_id) REFERENCES academy_vertices(id)\n  LABEL link PROPERTIES(id, relation, weight));\n\n${query};\n-- Formas fijas1–3saltos, vértices distintos y filtros del caso.\n-- Equivalencia del subconjunto revisada estáticamente; sin ejecuciónOracle ni plan predicho.\n`;
  }

  function createTimeline(data,p={}){
    const a=analyze(data,p),rows=data.vertices.map(r=>({...S.clone(r),values:{kind:r.kind}})),b=S.builder({id:'expert-graph-'+data.id,title:a.variant==='traversal'?'Property Graph · recorrido dirigido':a.variant==='paths'?'Property Graph · caminos simples':'Pattern Matching · dos relaciones',rows,params:{...p,variant:a.variant},sql:sql(data,a),limit:'Grafo y recorridoDFS sintéticos, locales y acotados. No son detección real de fraude/AML ni ejecución de Oracle SQL/PGQ.'});
    b.emit('GRAPH_QUERY_STARTED',data.start,data.start,{rowIds:[data.start],label:'Inicio en '+data.start,explanation:'La referencia de consulta se coloca en el vértice inicial declarado. Se recorren aristas dirigidas; no se trasladan vértices ni datos físicos.',update:s=>{s.facts.cursor=data.start;s.facts.path=[data.start];s.facts.edges=[];s.facts.visited=[data.start];}});
    for(const item of a.trace){
      if(item.kind==='match'){b.result(item.row,item.row.at);continue;}
      const edge=data.edges.find(edge=>edge.id===item.edge),forward=item.kind==='forward',source=forward?edge.source:edge.target,target=forward?edge.target:edge.source;
      if(item.kind==='check'){b.emit('GRAPH_EDGE_CHECKED',edge.source,edge.target,{rowIds:[edge.source,edge.target],label:edge.id+' · '+(item.accepted?'compatible':'descartada'),explanation:edge.relation+' · peso='+edge.weight+'. '+item.reason,absent:!item.accepted,detail:{edgeId:edge.id},update:s=>{s.metrics.comparisons++;s.facts.edgeCheck={id:edge.id,accepted:item.accepted,reason:item.reason};}});continue;}
      b.emit(forward?'GRAPH_EDGE_TRAVERSED':'GRAPH_BACKTRACK',source,target,{rowIds:[],label:forward?edge.source+' → '+edge.target:'Volver '+edge.target+' → '+edge.source,explanation:forward?'La referencia de consulta sigue exactamente la arista dirigida declarada.':'Backtracking del algoritmo local: la referencia regresa por la misma geometría en sentido inverso; no cambia la dirección de la relación del grafo.',moves:[{id:'graph-query',type:'search-key',label:'QUERY',rowIds:[],source,target}],detail:{edgeId:edge.id,queryIds:['graph-query']},update:s=>{s.facts.cursor=target;s.facts.path=item.vertices;s.facts.edges=item.edges;if(!s.facts.visited.includes(target))s.facts.visited.push(target);}});
    }
    b.emit('GRAPH_QUERY_COMPLETED',data.start,data.start,{label:a.results.length+' resultados · recorrido completado',explanation:'Las rutas son relaciones de negocio. Coincidir con un patrón no demuestra fraude, causalidad ni recomendación válida fuera del dataset.',update:s=>{s.facts.complete=true;}});
    return b.finish({runKey:JSON.stringify([data.id,p]),analysis:a,source:S.clone(data),inputTables:[{caption:'Vértices sintéticos · identidad y propiedades',rows:data.vertices},{caption:'Aristas dirigidas · relaciones y pesos del caso',rows:data.edges}],challenge:[{question:'¿Cuántos resultados produce la consulta del modelo?',answer:String(a.results.length),explanation:'Se derivan de dirección, profundidad, relaciones y umbral elegidos; las rutas excluyen repetir vértices.'},{question:'¿Una relación o patrón demuestra fraude real? Responde no.',answer:'no',explanation:'El grafo contiene relaciones sintéticas. Se requiere evidencia, contexto y revisión humana para cualquier conclusión real.'}]});
  }
  globalThis.OracleExpertGraphEngine=S.freeze({analyze,createTimeline});
})();
