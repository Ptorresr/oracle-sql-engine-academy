(() => {
  'use strict';
  const G=globalThis.OraclePremiumGraphics,prefix='academy-catalog-materials',e=G.escape;
  const label=(x,y,text,size=16)=>`<text x="${x}" y="${y}" fill="#bfeaf8" font-size="${size}" font-family="system-ui" font-weight="700">${e(text)}</text>`;
  const module=(x,y,w,h,title)=>G.metalModule(prefix,{x,y,w,h})+label(x+12,y+27,title,13);
  const table=(x,y,title,rows=['PK · ID','FK · REF'])=>module(x,y,150,135,title)+rows.map((row,i)=>`<path d="M${x+12} ${y+52+i*29}l7-5h116l-7 5Z" fill="#426f88"/><rect x="${x+12}" y="${y+52+i*29}" width="116" height="24" rx="3" fill="#0b2c40" stroke="#6dc6df"/>`+label(x+21,y+69+i*29,row,11)).join('');
  const link=points=>{const d=globalThis.OraclePremiumExecutionScene.pathThrough(points,14);return `<path d="${d}" fill="none" stroke="#072136" stroke-width="13"/><path d="${d}" fill="none" stroke="#39768e" stroke-width="9"/><path d="${d}" fill="none" stroke="#93def1" stroke-opacity=".8" stroke-width="2"/>`;};
  const chip=(x,y,text)=>module(x,y,135,100,text)+`<path d="M${x+24} ${y+52}l37-15 42 15-42 19Z" fill="#1e526c" stroke="#73d9ec"/>`;
  const disk=(x,y,w=175,h=235)=>G.premiumDatafile(prefix,{x,y,w,h});
  function figure(area){
    let svg='';
    switch(area){
      case 'modeling':svg=link([[190,105],[280,105],[280,145],[370,145]])+table(40,45,'ENTIDAD · PK')+table(370,85,'RELACIÓN · FK');break;
      case 'foundations':svg=table(35,60,'ENTRADAS',['A · CLAVE','B · CLAVE'])+link([[185,125],[280,125]])+module(280,45,270,155,'SQL · RESULTADO')+label(300,118,'SELECT … FROM …',19)+label(300,158,'ON · NULL · FILAS',14);break;
      case 'advanced':svg=link([[170,90],[260,90],[260,180],[370,180]])+table(30,35,'WITH · DEPENDENCIA')+table(200,75,'SUBQUERY',['TRUE / FALSE','UNKNOWN'])+chip(405,135,'WINDOW FRAME');break;
      case 'execution':svg=link([[170,130],[245,130],[245,105],[335,105],[335,170],[430,170]])+table(20,60,'ROW SOURCE')+chip(240,55,'SQL OPERATOR')+module(430,120,125,100,'RESULTS')+label(449,185,'ID + ORIGEN',11);break;
      case 'storage':{const n={x:25,y:10,w:180,h:240},port=G.datafilePort(n);svg=disk(n.x,n.y,n.w,n.h)+link([[port.x,port.y],[260,port.y],[260,145],[355,145]])+module(355,65,190,145,'BUFFER CACHE')+G.memoryCell(prefix,370,110,155)+label(370,190,'PGA / TEMP',15);break;}
      case 'indexes':svg=link([[295,75],[295,115],[135,115],[135,165]])+link([[295,115],[460,115],[460,165]])+chip(230,15,'ROOT')+chip(65,165,'LEAF')+chip(395,165,'ROWID');break;
      case 'optimizer':svg=module(35,35,250,185,'PLAN / EVIDENCIA')+label(55,110,'ESTIMADO',18)+label(55,150,'OBSERVADO',18)+link([[285,130],[385,130]])+chip(390,80,'HIPÓTESIS');break;
      case 'database':svg=link([[185,100],[285,100],[285,200],[370,200]])+module(25,40,160,130,'INSTANCE A')+module(370,40,160,130,'INSTANCE B')+link([[370,105],[285,105]])+disk(225,135,120,140);break;
      case 'vector':svg=module(25,40,220,180,'QUERY · VECTOR')+label(50,115,'[0.2, 0.8, 0.1]',20)+link([[245,125],[340,125]])+chip(350,45,'HNSW')+chip(400,165,'IVF');break;
      case 'generative':svg=table(20,50,'DOCUMENTOS',['CHUNK · ID','PROCEDENCIA'])+link([[170,120],[245,120],[245,160],[355,160]])+chip(245,45,'CONTEXTO')+module(390,120,170,110,'RESPUESTA')+label(405,191,'CITAS / LÍMITES',12);break;
      case 'ml':svg=table(25,40,'TRAIN / HOLDOUT',['FEATURES','TARGET'])+link([[175,110],[260,110]])+module(260,40,285,190,'MODELO / VALIDACIÓN')+`<path d="M290 95v100h220M305 180l48-20 45-6 55-47" fill="none" stroke="#73d9ec" stroke-width="4"/>`;break;
      case 'graph-spatial':svg=link([[115,105],[245,105],[245,170],[350,170]])+chip(35,55,'VERTEX')+chip(235,135,'EDGE')+module(400,40,145,170,'SPATIAL')+`<path d="M420 165l30-58 59 18-7 53Z" fill="#156779" fill-opacity=".4" stroke="#88e2f1" stroke-width="3"/>`;break;
      case 'converged':svg=disk(40,15,170,225)+link([[185,115],[300,115]])+table(320,40,'RELACIONAL',['PK / FK','INTEGRIDAD'])+label(335,225,'{ JSON } · GRAPH',17);break;
      case 'agentic':svg=table(15,40,'POLÍTICA',['CONTEXTO','EVIDENCIA'])+link([[165,110],[245,110]])+chip(245,60,'AGENT')+link([[380,110],[455,110],[455,165]])+module(405,165,150,85,'PERSONA + PERMISO');break;
    }
    return `<svg viewBox="0 0 600 300" role="img" aria-labelledby="academy-area-${area}-title"><title id="academy-area-${area}-title">Mapa conceptual de ${e(area)}; sin simulación ni secuencia de ejecución</title><path d="M0 270L300 160 600 270M80 300l220-140 220 140M0 260h600M0 285h600" stroke="#23536e" stroke-opacity=".55" fill="none"/>${svg}</svg>`;
  }
  function install(root){if(!document.getElementById(prefix)){const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');defs.id=prefix;defs.setAttribute('width','0');defs.setAttribute('height','0');defs.setAttribute('aria-hidden','true');defs.style.position='absolute';defs.innerHTML=G.definitions(prefix);root.prepend(defs);}for(const host of root.querySelectorAll('[data-area-graphic]'))if(!host.querySelector('svg'))host.innerHTML=figure(host.dataset.areaGraphic);}
  globalThis.OracleLearningCatalogGraphics=Object.freeze({install,figure});globalThis.OracleLearningCatalogUI?.upgradeGraphics();
})();
