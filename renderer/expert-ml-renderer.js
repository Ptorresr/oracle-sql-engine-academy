(() => {
  'use strict';
  const S=globalThis.OracleSqlSemanticCore,cache=new WeakMap();
  function geometry(t){
    if(cache.has(t))return cache.get(t);const a=t.analysis,nodes=[],routes=[],zones=[],clustering=a.variant==='clustering',height=clustering?2480:2230;
    const node=(id,label,x,y,w,h,kind)=>nodes.push({id,label,x,y,w,h,type:'expert-module',kind});
    const route=(source,target,points,kind='data')=>routes.push({...globalThis.OraclePremiumExecutionScene.route(source+'--'+target,source,target,points,[...new Set(t.events.filter(e=>e.source===source&&e.target===target).map(e=>e.type))]),kind});
    node('data','DATOS · TRAIN / HOLDOUT',50,300,330,500,'document-library');node('preparation','PREPARACIÓN · SOLO TRAIN',550,300,320,350,'document-reader');node('trainer','AJUSTE · '+a.model.kind.toUpperCase(),1060,250,340,400,'document-reader');node('model',a.variant==='classification'?'DECISION STUMP · ABANDONO':a.variant==='regression'?'REGRESIÓN · VENTAS':clustering?'K-MEANS · SEGMENTOS':'BASELINE · TRANSACCIONES',1600,250,500,500,'ml-'+a.variant);
    node('new','INFERENCIA · SIN TARGET',50,1150,330,300,'document-reader');node('scorer','SCORING · FEATURES',550,1100,350,400,'document-reader');node('metrics','MÉTRICAS · VALIDACIÓN',550,clustering?2140:1850,650,280,'ml-metrics');node('results','RESULTS · PREDICCIONES',1870,1150,380,650,'results');
    route('data','preparation',[[380,475],[550,475]]);route('preparation','trainer',[[870,475],[1060,475]]);route('trainer','model',[[1400,450],[1600,450]]);route('preparation','scorer',[[710,650],[710,1100]]);route('new','scorer',[[380,1300],[550,1300]]);route('scorer','metrics',[[725,1500],[725,clustering?2140:1850]]);
    route('model','scorer',[[2100,500],[2200,500],[2200,900],[850,900],[850,1100]],'dependency');
    if(a.variant==='regression'){
      node('estimates','ESTIMACIÓN · VALOR CONTINUO',1200,1150,400,400,'ranking');route('scorer','estimates',[[900,1300],[1200,1300]]);route('estimates','results',[[1600,1300],[1870,1300]]);
    }else{
      const receivers=clustering?Array.from({length:a.model.k},(_,i)=>({id:'cluster-'+i,label:'SEGMENTO C'+i})):a.variant==='classification'?[{id:'class-0',label:'CLASE0 · PERMANECE'},{id:'class-1',label:'CLASE1 · ABANDONO'}]:[{id:'typical',label:'TÍPICA · REGLA LOCAL'},{id:'alert',label:'ALERTA · REVISIÓN HUMANA'}];
      receivers.forEach((receiver,i)=>{
        const y=i===0?950:i===1?1370:1770,cy=y+140;node(receiver.id,receiver.label,1200,y,350,280,'ml-receiver');
        const sourceY=i===0?1200:i===1?1370:1430,bus=i===0?1010:i===1?1050:1010;route('scorer',receiver.id,[[900,sourceY],[bus,sourceY],[bus,cy],[1200,cy]]);
        const targetY=i===0?1280:i===1?1510:1710;if(i===1)route(receiver.id,'results',[[1550,cy],[1870,targetY]]);else route(receiver.id,'results',[[1550,cy],[i===0?1740:1750,cy],[i===0?1740:1750,targetY],[1870,targetY]]);
      });
    }
    zones.push({x:510,y:185,w:1620,h:620,label:'01 · ENTRENAMIENTO · PARÁMETROS APRENDIDOS / SIN HOLDOUT'},{x:510,y:1035,w:1140,h:clustering?1040:580,label:'02 · VALIDACIÓN E INFERENCIA · UN MODELO YA AJUSTADO'});
    for(const event of t.events)for(const move of event.moves)if(!routes.some(r=>r.sourceNode===move.source&&r.targetNode===move.target))throw Error('Missing ML route '+move.source+' → '+move.target);
    const value=S.freeze({nodes,routes,zones,width:2400,height});cache.set(t,value);return value;
  }
  function project(_s,t,index,progress){
    const p=Math.max(0,Math.min(1,Number(progress)||0)),event=t.events[index],state=S.stateAt(t,index,p),a=t.analysis,f=state.facts,g=geometry(t),nodes=g.nodes.map(n=>{
      let rows=state.nodes[n.id]||[],text='',caption='';
      if(n.id==='data')rows=a.prep.rows.map(r=>({id:r.id,label:r.id+' · '+JSON.stringify(r.features)+' · '+r.split,active:event.rowIds.includes(r.id)}));
      if(n.id==='preparation')text='Medias training: '+JSON.stringify(f.preparation?.means||[])+'\nEscalas training: '+JSON.stringify(f.preparation?.scales||[])+'\n'+(rows.at(-1)?rows.at(-1).id+' → '+JSON.stringify(rows.at(-1).prepared):'Esperando fila');
      if(n.id==='trainer')text='Training: '+(f.trainIds||[]).join(', ')+'\n'+(a.variant==='clustering'?'Iteración: '+(f.iteration||0):a.variant==='classification'?'Umbrales candidatos; minimizar errores de training.':a.variant==='regression'?'OLS: minimizar suma de residuos cuadrados en training.':'Calcular μ y σ del histórico training.');
      if(n.id==='new')text=JSON.stringify(a.query.features)+'\nObjetivo real desconocido. No forma parte de training.';
      if(n.id==='scorer')text=f.currentPrediction?JSON.stringify(f.currentPrediction):rows.at(-1)?rows.at(-1).id+' · features '+JSON.stringify(rows.at(-1).prepared):'Esperando un caso preparado';
      if(n.id.startsWith('cluster-')&&f.model)caption='Centroide z = ['+f.model.centers[Number(n.id.slice(8))].map(x=>x.toFixed(2)).join(', ')+']';
      if(n.id==='results')rows=state.output.map(r=>({id:r.id,label:r.id+' · '+Number(r.values.prediction).toFixed(3)+' · '+r.values.split,received:true}));
      return {...n,rows,text,lines:[],active:event.active.includes(n.id),state:n.id==='alert'&&event.target==='alert'?'absent':'',expertVisual:{kind:n.kind,text,caption,...(n.id==='model'?{model:f.model,analysis:a,current:f.currentPrediction,receivedIds:state.output.map(r=>r.id)}:n.id==='metrics'?{metrics:f.metrics}:{}),empty:'Sin predicciones recibidas'}};
    });
    return {timelineKey:t.runKey,title:t.title,subtitle:'Training, holdout e inferencia independientes · datos sintéticos · sin modelo Oracle ni decisiones automatizadas reales.',legendNote:'MÉTRICAS DEL DATASET SINTÉTICO',bounds:{width:g.width,height:g.height},nodes,routes:g.routes,zones:g.zones,objects:event.moves.map(m=>({...m,routeId:m.source+'--'+m.target,progress:p,hide:p===1})),activeRoutes:/PREDICTED/.test(event.type)?{'model--scorer':p}:{},event,state,output:state.output,logicalRelations:true,optimizeIdleRoutes:true,phase:event.label,detail:event.explanation,limit:t.limit};
  }
  globalThis.OracleExpertMlRenderer=Object.freeze({geometry,project});
})();
