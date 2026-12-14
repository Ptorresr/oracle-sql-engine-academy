(() => {
  'use strict';
  const S=globalThis.OracleSqlSemanticCore,cache=new WeakMap();
  function geometry(t){
    if(cache.has(t))return cache.get(t);const nodes=[],routes=[],zones=[];
    const node=(id,label,x,y,w,h,kind)=>nodes.push({id,label,x,y,w,h,type:'expert-module',kind});
    const route=(source,target,points,kind='data')=>routes.push({...globalThis.OraclePremiumExecutionScene.route(source+'--'+target,source,target,points,[...new Set(t.events.filter(e=>e.source===source&&e.target===target).map(e=>e.type))],'document-reference'),kind});
    let width=2100,height=1900;
    if(t.params.variant==='rag'){
      node('documents','DOCUMENTOS · CORPUS SINTÉTICO',50,230,290,360,'document-library');node('ingestion','INGESTIÓN · REFERENCIAS',480,230,270,300,'document-library');node('chunker','CHUNKING · TEXTO / OFFSET',900,230,290,320,'chunker');node('embedding','EMBEDDINGS · SINTÉTICOS',1330,230,300,320,'chunk-vector');node('store','VECTOR STORE · CHUNKS',1740,230,300,570,'vector-store');
      node('query','CONSULTA · USUARIO',50,950,290,250,'document-reader');node('retrieval','RETRIEVAL · DISTANCIAS',480,930,300,390,'ranking');node('ranking','RANKING · TOP-K',930,930,300,360,'ranking');node('context','CONTEXTO · EVIDENCIA',1380,930,300,360,'document-library');node('prompt','PROMPT · DATOS CITADOS',1380,1440,600,300,'document-reader');node('results','RESPUESTA · SIMULACIÓN EXTRACTIVA',480,1440,650,300,'document-reader');
      route('documents','ingestion',[[340,380],[480,380]]);route('ingestion','chunker',[[750,380],[900,380]]);route('chunker','embedding',[[1190,380],[1330,380]]);route('embedding','store',[[1630,380],[1740,380]]);
      route('store','retrieval',[[1890,800],[1890,855],[630,855],[630,930]]);route('query','retrieval',[[340,1080],[480,1080]]);route('retrieval','ranking',[[780,1120],[930,1120]]);route('ranking','context',[[1230,1120],[1380,1120]]);route('context','prompt',[[1530,1290],[1530,1440]]);route('prompt','results',[[1380,1590],[1130,1590]]);
      zones.push({x:35,y:170,w:2030,h:650,label:'01 · PREPARACIÓN DEL CORPUS · SIN SERVICIO DE EMBEDDINGS'},{x:450,y:875,w:1260,h:470,label:'02 · RECUPERACIÓN EXACTA Y PROCEDENCIA'},{x:450,y:1380,w:1570,h:400,label:'03 · PROMPT Y RESPUESTA LOCAL · NO HAY UN LLM'});
    }else if(t.params.variant==='hybrid'){
      width=2250;height=1650;node('query','CONSULTA · DOS SEÑALES',60,200,360,240,'document-reader');node('corpus','DOCUMENTOS · FILTRO COMPARTIDO',60,650,360,430,'document-library');node('text','RAMA TEXTUAL · TOKENS',680,300,350,350,'ranking');node('vector','RAMA VECTORIAL · COSINE',680,1100,350,350,'ranking');node('fusion','FUSION ENGINE · RRF',1300,700,350,430,'fusion');node('results','RESULTS · UNION + TOP-K',1830,700,350,430,'results');
      route('corpus','text',[[420,800],[540,800],[540,475],[680,475]]);route('corpus','vector',[[420,950],[570,950],[570,1275],[680,1275]]);route('text','fusion',[[1030,475],[1150,475],[1150,800],[1300,800]]);route('vector','fusion',[[1030,1275],[1150,1275],[1150,1030],[1300,1030]]);route('fusion','results',[[1650,915],[1830,915]]);
      route('query','text',[[420,260],[855,260],[855,300]],'dependency');route('query','vector',[[240,440],[240,550],[470,550],[470,1510],[855,1510],[855,1450]],'dependency');
      zones.push({x:650,y:240,w:430,h:460,label:'01A · COINCIDENCIA LÉXICA LOCAL'},{x:650,y:1040,w:430,h:460,label:'01B · SIMILITUD SINTÉTICA'},{x:1270,y:640,w:930,h:550,label:'02 · POSICIONES → RRF → RESULTADOS'});
    }else{
      width=2200;height=1700;node('user','USUARIO · OBJETIVO',50,250,300,250,'document-reader');node('metadata','METADATOS · ALLOWLIST',50,850,310,320,'document-library');node('context','CONTEXTO · INTENCIÓN',520,400,320,360,'document-reader');node('generator','GENERACIÓN · PREDEFINIDA',1050,400,380,360,'sql-terminal');node('validator','VALIDACIÓN · CASO LOCAL',1660,400,360,360,'validation');node('data','DATOS · TABLA SINTÉTICA',1660,1110,360,400,'document-library');node('execution','EVALUADOR · JAVASCRIPT',1050,1110,380,400,'ranking');node('results','RESULTS · PROCEDENCIA',480,1110,360,400,'results');
      route('user','context',[[350,375],[430,375],[430,500],[520,500]]);route('metadata','context',[[360,1010],[430,1010],[430,650],[520,650]]);route('context','generator',[[840,580],[1050,580]]);route('generator','validator',[[1430,580],[1660,580]]);route('validator','execution',[[1840,760],[1840,925],[1240,925],[1240,1110]]);route('data','execution',[[1660,1310],[1430,1310]]);route('execution','results',[[1050,1310],[840,1310]]);
      zones.push({x:490,y:340,w:1560,h:470,label:'01 · CONTEXTO → CANDIDATO → POLÍTICA / INTENCIÓN'},{x:450,y:1050,w:1600,h:510,label:'02 · EVALUACIÓN PREDEFINIDA · SIN EJECUTAR SQL'});
    }
    for(const event of t.events)for(const move of event.moves)if(!routes.some(r=>r.sourceNode===move.source&&r.targetNode===move.target))throw Error('Missing generative route: '+move.source+' → '+move.target);
    const value=S.freeze({nodes,routes,zones,width,height});cache.set(t,value);return value;
  }
  function project(_s,t,index,progress){
    const p=Math.max(0,Math.min(1,Number(progress)||0)),event=t.events[index],state=S.stateAt(t,index,p),g=geometry(t),a=t.analysis,f=state.facts;
    const nodes=g.nodes.map(n=>{let rows=state.nodes[n.id]||[],text='',caption='';
      if(n.id==='documents'||n.id==='corpus')rows=t.source.documents.map(r=>({id:r.id,label:r.id+' · '+r.label}));
      if(n.id==='query')text=t.params.variant==='rag'?a.query:a.query+'\n'+a.queryRule;
      if(n.id==='user')text=a.task.question;
      if(n.id==='metadata')rows=['id','category','status','amount'].map(id=>({id:'column:'+id,label:id+(id==='amount'?' NUMBER':' VARCHAR2')}));
      if(n.id==='data')rows=a.task.rows.map(r=>({id:r.id,label:`${r.id} · ${r.category} · ${r.status} · ${r.amount}`}));
      if(n.id==='context'&&t.params.variant==='select-ai')text=(f.columns||[]).join(', ')+'\n'+(f.question||'');
      if(n.id==='prompt')text=f.prompt||'';
      if(n.id==='generator')text=f.generated||'';
      if(n.id==='validator')text=f.approved===undefined?'Esperando candidato':f.approved?'APROBADO · intención y política del caso':(f.reasons||[]).join(' ');
      if(n.id==='results'){rows=state.output.map(r=>({id:r.id,label:r.label,received:true}));if(t.params.variant==='rag')text=f.answer||'';}
      if(n.id==='fusion')caption='Σ 1 / ('+a.penalty+' + posición)';
      if(n.id==='embedding')caption='Vector heredado del documento · 3D';
      if(event.source===n.id&&event.rowIds.length)rows=[...rows.filter(r=>event.rowIds.includes(r.id)),...rows.filter(r=>!event.rowIds.includes(r.id))];
      return {...n,rows,text,lines:[],active:event.active.includes(n.id),state:event.absent&&event.target===n.id?'absent':'',expertVisual:{kind:n.kind,text,caption,empty:n.id==='results'?'Sin resultados recibidos':'Esperando el evento'}};
    });
    const objects=event.moves.map(m=>({...m,routeId:m.source+'--'+m.target,progress:p,hide:p===1})),activeRoutes=t.params.variant==='hybrid'&&event.type==='HYBRID_QUERY_DEFINED'?{'query--text':p,'query--vector':p}:{};
    return {timelineKey:t.runKey,title:t.title,subtitle:t.params.variant==='rag'?'Documentos sintéticos y referencias citadas · todos los pasos derivan del mismo timeline.':t.params.variant==='hybrid'?'Tokens únicos y COSINE · filtro común · fusión por posiciones · sin Oracle Text real.':'Lenguaje natural catalogado · SQL predefinido · validación limitada · evaluador de datos local.',legendNote:'SIMULACIÓN LOCAL · SIN LLM',bounds:{width:g.width,height:g.height},nodes,routes:g.routes,zones:g.zones,objects,activeRoutes,event,state,output:state.output,logicalRelations:true,optimizeIdleRoutes:true,phase:event.label,detail:event.explanation,limit:t.limit};
  }
  globalThis.OracleExpertGenerativeRenderer=Object.freeze({geometry,project});
})();
