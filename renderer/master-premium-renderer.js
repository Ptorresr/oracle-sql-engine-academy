(() => {
  'use strict';
  const C=globalThis.OracleSqlSemanticCore,cache=new WeakMap();
  const node=(id,label,x,y,w=280,h=240,type='memory')=>({id,label,x,y,w,h,type,rows:[]});
  const cy=n=>n.y+n.h/2,cx=n=>n.x+n.w/2;
  function geometry(t){
    if(cache.has(t))return cache.get(t);
    let nodes=[],pairs=new Map(),width=1800,height=1100;
    const add=(a,b,points,kind='data')=>pairs.set(`${a}--${b}`,{sourceNode:a,targetNode:b,points,kind});
    if(t.graph==='btree'){
      width=2000;height=1450;nodes=[node('query','CLAVE / PREDICADO',40,180,250,150,'filter-engine'),node('root','ROOT BLOCK',40,450,250,180,'btree-root'),...t.tree.branches.map((b,i)=>node(b.id,`BRANCH BLOCK ${i+1}`,430,250+i*550,250,180,'btree-branch')),...t.tree.leaves.map((l,i)=>node(l.id,`LEAF BLOCK ${i+1}`,830,180+i*300,250,180,'btree-leaf')),node('table','TABLE BLOCKS · PERSISTENTES',1240,450,280,400,'table'),node('cache','BUFFER CACHE · MODELO S9',1240,1000,280,230),node('filter','PREDICADO SQL',1650,1050,280,200,'filter-engine'),node('results','RESULTS',1650,500,280,300)];
      add('query','root',[[165,330],[165,450]],'probe');
      const byId=id=>nodes.find(n=>n.id===id);
      for(const child of t.tree.root.children){const n=byId(child);add('root',child,[[290,540],[350,540],[350,cy(n)],[n.x,cy(n)]],'probe');}
      for(const b of t.tree.branches)for(const child of b.children){const a=byId(b.id),n=byId(child);add(b.id,child,[[680,cy(a)],[750,cy(a)],[750,cy(n)],[830,cy(n)]],'probe');}
      for(let i=1;i<t.tree.leaves.length;i++){const a=byId(t.tree.leaves[i-1].id),b=byId(t.tree.leaves[i].id);add(a.id,b.id,[[cx(a),a.y+a.h],[cx(b),b.y]],'probe');}
      for(const leaf of t.tree.leaves){const n=byId(leaf.id);add(n.id,'cache',[[1080,cy(n)],[1160,cy(n)],[1160,1115],[1240,1115]],'reference');add(n.id,'results',[[1080,cy(n)],[1120,cy(n)],[1120,1330],[1590,1330],[1590,720],[1650,720]]);}
      add('query','cache',[[290,255],[350,255],[350,130],[1190,130],[1190,1050],[1240,1050]],'reference');add('table','cache',[[1380,850],[1380,1000]]);add('cache','filter',[[1520,1115],[1580,1115],[1580,1150],[1650,1150]]);add('filter','results',[[1790,1050],[1790,800]]);
    }else if(t.graph==='parallel'){
      const dop=t.params.dop;height=dop===4?1450:1150;width=2000;const ys=Array.from({length:dop},(_,i)=>380+i*230),middle=(ys[0]+ys.at(-1))/2+90;
      nodes=[node('input','ENTRADA A · STAFF',30,330,300,280,'table'),node('reference','ENTRADA B · DEPARTMENTS',30,height-400,300,280,'table'),node('coordinator','QUERY COORDINATOR',850,160,300,160,'px-coordinator'),node('engine','DISTRIBUTION / TABLE QUEUES',850,middle-100,300,200,'distribution-engine'),node('results','RESULTS · QC GATHER',1660,middle-130,280,300),...ys.flatMap((y,i)=>[node(`producer-${i}`,`PX PRODUCER ${i+1}`,430,y,220,180,'px-worker'),node(`consumer-${i}`,`PX CONSUMER ${i+1}`,1270,y,220,180,'px-worker')])];
      const by=id=>nodes.find(n=>n.id===id);
      for(let i=0;i<dop;i++){const a=by(`producer-${i}`),b=by(`consumer-${i}`);for(const source of ['input','reference']){const n=by(source);add(source,a.id,[[330,cy(n)],[370,cy(n)],[370,cy(a)],[430,cy(a)]]);}add(a.id,'engine',[[650,cy(a)],[745,cy(a)],[745,middle],[850,middle]]);add('engine',b.id,[[1150,middle],[1210,middle],[1210,cy(b)],[1270,cy(b)]]);add(b.id,'results',[[1490,cy(b)],[1580,cy(b)],[1580,middle+20],[1660,middle+20]]);add('coordinator',a.id,[[850,220],[780,220],[780,a.y+30],[650,a.y+30]],'dependency');add('coordinator',b.id,[[1150,220],[1235,220],[1235,b.y+30],[1270,b.y+30]],'dependency');}
    }else{
      const used=new Set(t.events.flatMap(e=>[e.source,e.target,...e.moves.flatMap(m=>[m.source,m.target])])),hasRef=used.has('reference'),hasTemp=used.has('temp');height=hasTemp?1400:1050;
      nodes=[node('input','FUENTE · STAFF',40,hasRef?230:400,320,280,'table'),node('engine',t.engineLabel||'SQL PROCESSING ENGINE',490,420,320,300,t.engineType||'filter-engine'),node('memory',t.memoryLabel||'ESTADO INTERMEDIO',940,220,320,350,t.memoryType||'memory'),node('results','RESULTS · IDENTIDAD',1360,470,330,350)];
      if(hasRef)nodes.push(node('reference',t.referenceLabel||'ENTRADA / SUBCONSULTA',40,760,320,250,'table'));if(hasTemp)nodes.push(node('temp','TEMP · PARCIALES DE GRUPO',1000,920,200,300,'temp'));
      const input=nodes[0];add('input','engine',[[360,cy(input)],[420,cy(input)],[420,570],[490,570]]);if(hasRef)add('reference','engine',[[360,885],[420,885],[420,650],[490,650]]);
      add('engine','memory',[[810,540],[870,540],[870,395],[940,395]]);add('memory','engine',[[940,470],[895,470],[895,670],[810,670]]);add('engine','results',hasTemp?[[810,660],[870,660],[870,1290],[1750,1290],[1750,900],[1525,900],[1525,820]]:[[650,720],[650,900],[1525,900],[1525,820]]);add('memory','results',[[1260,395],[1300,395],[1300,720],[1360,720]]);
      if(hasTemp){const port=globalThis.OraclePremiumGraphics.datafilePort(nodes.find(n=>n.id==='temp'));add('memory','temp',[[1100,570],[1100,870],[1300,870],[1300,port.y],[port.x,port.y]]);}
    }
    const required=new Set(t.events.flatMap(e=>e.moves.map(m=>`${m.source}--${m.target}`)));
    for(const key of required){if(key==='temp--memory')continue;if(!pairs.has(key))throw Error(`Una conexión requiere geometría explícita: ${key}`);}
    // Structural edges and actual event transport share these exact authored paths.
    const routes=[...pairs].map(([id,r])=>{
      const transported=t.events.flatMap(e=>e.moves.filter(m=>`${m.source}--${m.target}`===id||(id==='memory--temp'&&m.source==='temp'&&m.target==='memory')).map(m=>({event:e.type,type:m.type||'data-row'}))),types=[...new Set(transported.map(m=>m.type))],objectType=types[0]||(r.kind==='probe'?'search-key':r.kind==='reference'?'rowid-reference':r.kind==='dependency'?'diagnostic-relation':'data-row');
      return {...globalThis.OraclePremiumExecutionScene.route(id,r.sourceNode,r.targetNode,r.points,[...new Set(transported.map(m=>m.event))],objectType),kind:r.kind,points:r.points,objectTypes:types.length?types:[objectType],transportField:objectType==='search-key'?'probeIds':objectType==='diagnostic-relation'?null:objectType==='data-block'?'blockIds':'rowIds',label:`${r.sourceNode} → ${r.targetNode}${r.kind==='dependency'?' · control lógico, sin filas':''}`};
    });
    const result=C.freeze({nodes,routes,width,height});cache.set(t,result);return result;
  }
  const format=r=>r.label||`${r.staff_id??r.id} · ${r.dept??'NULL'} · ${r.salary??'NULL'}`;
  function project(_scenario,t,index,progress){
    const p=Math.max(0,Math.min(1,Number(progress)||0)),ev=t.events[index],s=C.stateAt(t,index,p),g=geometry(t),G=globalThis.OraclePremiumGraphics;
    let routes=g.routes;if(ev.moves.some(m=>m.source==='temp'&&m.target==='memory'))routes=routes.map(r=>r.id==='memory--temp'?{...r,direction:'reverse',sourceNode:'temp',targetNode:'memory'}:r);
    const activeSet=new Set(ev.active),nodes=g.nodes.map(n=>{
      let rows=(s.nodes[n.id]||[]).map(r=>typeof r==='string'?{id:r,label:r}:r);
      rows=rows.map(r=>({...r,active:r.active||ev.rowIds.includes(r.id)||r.originIds?.some(id=>ev.rowIds.includes(id))}));
      if(n.id==='input'||n.id==='table')rows=t.rows.map(r=>({id:r.id,rowId:r.id,label:format(r),active:ev.rowIds.includes(r.id)}));
      if(n.id==='reference')rows=t.reference.map(r=>({id:r.id,rowId:r.id,label:format(r),active:ev.rowIds.includes(r.id)}));
      if(n.id==='results')rows=s.output.map(r=>({id:r.id,rowId:r.originIds?.[0]||r.id,label:r.label||`${r.id} · ${JSON.stringify(r.values||{})}`,received:true}));
      if(n.type==='btree-leaf')rows=t.tree.leaves.find(l=>l.id===n.id).entries.map(r=>({id:`entry:${r.id}`,rowId:r.id,label:`${t.params.columns.split(',').map(c=>r[c]??'NULL').join('/')} · F1/B${r.rowid.block}/S${r.rowid.slot}`,active:ev.rowIds.includes(r.id)}));
      if(n.type==='btree-branch')rows=t.tree.branches.find(b=>b.id===n.id).children.map(id=>({id:`pointer:${id}`,label:`→ ${id}`}));
      if(n.id==='root')rows=t.tree.root.children.map(id=>({id:`pointer:${id}`,label:`→ ${id}`}));
      if(n.id==='query')rows=[{id:'query-predicate',label:`${t.params.columns} · ${t.params.key}`}];
      if(t.graph==='btree'&&s.facts.probeLocation===n.id&&!ev.moves.some(m=>m.id===s.facts.probeId&&m.source===n.id&&p<1))rows.push({id:s.facts.probeId,label:`Clave (${s.facts.currentKey.join('/')})`,active:true,received:true});
      let masterVisual=null;
      const facts=s.facts;
      if(t.graph==='btree'&&['root','query',...t.tree.branches.map(b=>b.id),...t.tree.leaves.map(l=>l.id)].includes(n.id)){
        const range=id=>{const leaf=t.tree.leaves.find(l=>l.id===id),entries=leaf?leaf.entries:t.tree.branches.find(b=>b.id===id).children.flatMap(key=>t.tree.leaves.find(l=>l.id===key).entries),tuple=r=>t.params.columns.split(',').map(c=>r[c]??'NULL').join('/');return entries.length?`${tuple(entries[0])}…${tuple(entries.at(-1))}`:'vacío';};
        if(n.id==='root'||n.type==='btree-branch')rows=rows.map(r=>r.id.startsWith('pointer:')?{...r,label:`${range(r.id.slice(8))} → ${r.id.slice(8)}`}:r);
        masterVisual={kind:'index',caption:n.type==='btree-leaf'?'CLAVE · ROWID SINTÉTICO':'LÍMITES DE CLAVE / REFERENCIAS'};
      }
      if(n.id==='engine'||n.id==='memory'){
        if(t.engineType==='subquery-engine')masterVisual={kind:n.id==='engine'?'comparison':'inner-set',caption:n.id==='engine'?'ÚLTIMO PREDICADO LÓGICO':`CONJUNTO INTERNO · ${rows.length} filas`,truth:ev.type==='CORRELATION_EVAL'?facts.correlation?.truth:facts.current?.truth,footer:facts.outerRow?`Dependencia: ${facts.outerRow}`:'Evaluación interna'};
        if(t.engineType==='cte-container')masterVisual={kind:n.id==='memory'?(t.params.variant==='recursive'?'cte-queue':'cte-store'):'cte-operator',caption:n.id==='memory'?(t.params.variant==='recursive'?'FRONTERA DE RECURSIÓN':'RESULTADO CTE REUTILIZABLE'):'WITH · DEPENDENCIAS LÓGICAS',footer:t.params.variant==='recursive'?`Profundidad: ${facts.depth??0} · CYCLE ${t.params.cycle}`:`Forma: ${facts.form} · ${facts.reference||'intermedio'}`};
        if(t.engineType==='window-partition'&&n.id==='engine'&&facts.currentRow){const current=t.rows.find(r=>r.id===facts.currentRow);if(current)rows=[{id:current.id,rowId:current.id,type:'row-reference',label:`Referencia ${current.staff_id} · salary ${current.salary}`,active:true}];}
        if(t.engineType==='window-partition')masterVisual={kind:n.id==='memory'?'window':'partition',caption:n.id==='memory'?`${facts.hasFrame?t.params.frame:'POSICIÓN'} · PARTICIÓN ${facts.partition??'preparando'}`:'PARTITION BY · ORDEN LÓGICO',current:facts.currentRow,frameIds:facts.frameIds||[],peers:facts.peers||[],footer:facts.currentRow?`Valor: ${facts.value??'NULL'} · ${facts.hasFrame?'IN = frame':'peers = empate'}`:'Filtrar salary NULL antes de OVER'};
        if(t.engineType==='aggregation-engine')masterVisual={kind:n.id==='memory'?'groups':'aggregate-operator',caption:n.id==='memory'?`ACUMULADORES · ${s.metrics.groupsResident??0}/${t.params.memory} grupos`:`${t.params.function}${t.params.distinct?' DISTINCT':''} · AGRUPAR POR dept`,footer:n.id==='memory'?`TEMP: ${s.metrics.tempWrites??0} escrituras / ${s.metrics.tempReads??0} lecturas`:`HAVING COUNT(*) >= ${t.params.having}`};
      }
      const total=rows.length,max=n.type==='table'?4:masterVisual?Math.max(1,Math.floor((n.h-(masterVisual.kind==='index'?110:133))/28)+1):Math.max(3,Math.floor((n.h-100)/24));let visible=rows;
      if(rows.length>max){const ai=rows.findIndex(r=>r.active);visible=ai>=max?rows.slice(ai-max+1,ai+1):rows.slice(0,max);}
      return {...n,masterVisual,active:activeSet.has(n.id),state:ev.absent&&activeSet.has(n.id)?'absent':p>=1&&activeSet.has(n.id)?'received':'',rows:visible,lines:n.type==='table'?[`${total} filas declaradas · muestra ${visible.length}`]:total>max?[`${visible.length}/${total} identidades visibles`]:[],rowHeight:24};
    });
    const objects=ev.moves.map(m=>({id:m.id,type:m.type||'data-row',label:m.label||m.id,rowIds:m.rowIds||[],blockIds:m.blockIds||[],routeId:m.source==='temp'&&m.target==='memory'?'memory--temp':`${m.source}--${m.target}`,progress:p,color:G.colors.transit,hide:p>=1}));
    return {title:t.title,subtitle:t.graph==='btree'?'Claves ordenadas · ROWID sintético · caché FIFO educativa; sin orden físico ni decisión real del CBO':t.graph==='parallel'?'Productores → distribución/TQ → consumidores → QC; reglas del modelo, sin procesos físicos ni speedup':t.engineType==='window-partition'?'PARTITION BY / ORDER BY / frame explícito · salary IS NOT NULL antes de OVER · se conserva la identidad de fila':t.engineType==='aggregation-engine'?'Grupos por dept · acumuladores reales del modelo · memoria en grupos, no bytes · TEMP solo con parciales declarados':t.engineType==='cte-container'?'Expresiones, dependencias y frontera recursiva · estrategia conceptual; WITH no garantiza materialización':'Evaluación lógica · WHERE conserva TRUE · UNKNOWN no equivale a FALSE · sin afirmar ejecución física por fila',bounds:{width:g.width,height:g.height},event:ev,nodes,routes,objects,activeRoutes:Object.fromEntries(routes.filter(r=>r.kind==='dependency'&&ev.type==='PX_SETUP').map(r=>[r.id,p])),state:s,output:s.output,phase:ev.absent?'Sin coincidencia / advertencia':objects.length?p>=1?'Recepción confirmada':'En tránsito por geometría compartida':ev.label,detail:ev.explanation,limit:t.limit};
  }
  globalThis.OracleMasterPremiumRenderer=Object.freeze({project,geometry});
})();
