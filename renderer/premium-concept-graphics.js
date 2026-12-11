(() => {
  'use strict';
  let sequence=0;
  const G=()=>globalThis.OraclePremiumGraphics;
  const esc=v=>String(v??'NULL').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const text=(x,y,v,size=16,color='#d8effa',extra='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" ${extra}>${esc(v)}</text>`;
  function frame(id,title,body,w=800,h=440){return `<svg class="premium-concept-svg" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}-title ${id}-description"><title id="${id}-title">${esc(title)}</title><desc id="${id}-description">Representación conceptual. Sin cronología física, métricas ni eventos adicionales.</desc>${G().definitions(id)}<g transform="scale(${w/1280} ${h/650})">${G().technologyBackground(id)}</g>${body}</svg>`;}
  function tube(id,key,points,active=false,color='#67e8f9',nodes={}){
    const r={id:key,sourceNode:nodes.sourceNode||'concept-source',targetNode:nodes.targetNode||'concept-target',direction:'forward',eventTypes:[],objectType:'conceptual-relation',d:globalThis.OraclePremiumExecutionScene.pathThrough(points)};
    return G().pipeline(id,r,active,'concept-pipeline',{key,diameter:24,material:'reinforced-glass',color,intensity:active?.8:.32,state:active?'ACTIVE':'IDLE',bounds:{x:0,y:0,width:1400,height:1000}});
  }
  function ports(id,roads){return roads.map(r=>[r.points[0],r.points.at(-1)].map((point,i)=>{const near=i?r.points.at(-2):r.points[1],angle=Math.atan2(i?point[1]-near[1]:near[1]-point[1],i?point[0]-near[0]:near[0]-point[0])*180/Math.PI;return `<g transform="translate(${point[0]} ${point[1]}) scale(.7)">${G().connector(id,{x:0,y:0,angle},{role:i?'destination':'source',color:r.color||'#67e8f9',intensity:.6})}</g>`;}).join('')).join('');}
  function row(id,x,y,w,values,state='available'){
    const color=G().colors[state]||G().colors.available,words=values.map(v=>v===null?'NULL':String(v));
    return `<g class="concept-row" data-concept-row="${esc(id)}" data-row-state="${state}" transform="translate(${x} ${y})"><title>${esc(words.join(' · '))}</title><path d="M0 0l7-6h${w}l-7 6Z" fill="#45677c" stroke="#7ca7bd" stroke-width=".5"/><path d="M${w} 0l7-6v24l-7 6Z" fill="#0d263c" stroke="#42728e"/><rect width="${w}" height="24" rx="2" fill="${state==='absent'?'#382134':state==='received'?'#07392f':'#0b2639'}" stroke="${color}" stroke-width="${state==='transit'?1.8:1}"/>${words.map((v,i)=>text(7+i*w/words.length,17,v,13.5,v==='NULL'?'#ff9fb0':color,`font-weight="${v==='NULL'?800:650}" ${v.length>12?`textLength="${w/words.length-12}" lengthAdjust="spacingAndGlyphs"`:''}`)).join('')}</g>`;
  }
  function rack(id,{x,y,w=245,h=180,label,columns=[],rows=[],states=[],prefix='row'}){
    return `<g class="concept-table-rack" data-concept-node="${esc(prefix)}">${G().metalModule(id,{x,y,w,h})}${text(x+14,y+24,label,16,'#e8f8ff','font-weight="800"')}${text(x+14,y+44,columns.join(' · '),11.5,'#a8c9dc')}${rows.map((r,i)=>row(`${prefix}:${i+1}`,x+14,y+57+i*30,w-32,r,states[i]||'available')).join('')}</g>`;
  }
  function snapshot(type,d,phase=0,resultIndex=0){
    const stage=Math.min(3,Math.max(0,Number(phase)||0)),index=Math.min(Math.max(0,Number(resultIndex)||0),Math.max(0,d.rows.length-1)),result=d.rows[index]||null,self=type==='SELF';
    const left=result?d.a.findIndex(r=>r[1]===result[0]):-1,right=result?d.b.findIndex(r=>self?r[1]===result[1]:r[0]===result[1]):-1;
    const unmatchedA=type==='CROSS'?[]:d.a.map((r,i)=>i).filter(i=>self?!d.b.some(b=>d.a[i][2]!==null&&b[0]===d.a[i][2]):!d.b.some(b=>d.a[i][0]!==null&&b[1]===d.a[i][0]));
    const unmatchedB=self||type==='CROSS'?[]:d.b.map((r,i)=>i).filter(i=>!d.a.some(a=>d.b[i][1]!==null&&a[0]===d.b[i][1]));
    return Object.freeze({type,phase:stage,resultIndex:index,result,left,right,unmatchedA,unmatchedB,count:d.rows.length,hasNull:Boolean(result?.some(v=>v===null)),condition:type==='CROSS'?'A × B · SIN ON':self?'e.jefe_id = j.id':'A.id = B.cliente_id'});
  }
  function join(type,d,phase=0,resultIndex=0){
    const v=snapshot(type,d,phase,resultIndex),id=`concept-${++sequence}`,self=type==='SELF';
    const states=(side,rows)=>rows.map((r,i)=>v.phase>=1&&(side==='a'?v.left:v.right)===i?(v.phase===1?'transit':v.hasNull?'absent':'received'):v.phase>=2&&(side==='a'?v.unmatchedA:v.unmatchedB).includes(i)?'absent':'available');
    const roads=[{key:'source-a',sourceNode:'A',targetNode:'sql-join',points:[[270,188],[325,188],[325,203],[345,203]],active:v.phase===1},{key:'source-b',sourceNode:'B',targetNode:'sql-join',points:[[520,188],[480,188],[480,203],[460,203]],active:v.phase===1},{key:'join-result',sourceNode:'sql-join',targetNode:'R',points:[[400,255],[400,305],[410,305],[410,331]],active:v.phase===3,color:v.hasNull?'#ff7a90':'#3ee6a0'}];
    const body=roads.map(r=>tube(id,r.key,r.points,r.active,r.color,r)).join('')+
      rack(id,{x:25,y:75,w:245,h:202,label:self?'EMPLEADOS · ALIAS e':'CLIENTES · A',columns:d.ah,rows:d.a,states:states('a',d.a),prefix:'A'})+
      rack(id,{x:520,y:75,w:245,h:202,label:self?'EMPLEADOS · ALIAS j':'PEDIDOS · B',columns:d.bh,rows:d.b,states:states('b',d.b),prefix:'B'})+
      `<g class="concept-sql-operator" data-concept-node="sql-join">${G().metalModule(id,{x:345,y:158,w:115,h:97})}${text(402,182,type==='FULL'?'FULL OUTER':type,14,'#ffe4a2','text-anchor="middle" font-weight="850"')}${text(402,203,'SQL JOIN',13,'#67e8f9','text-anchor="middle"')}${text(402,229,v.phase===1?(type==='CROSS'?'COMBINAR':'ON / COMPARAR'):v.phase>=2?'CONSERVAR':'RELACIÓN',9.5,v.hasNull?'#ff9fb0':'#b6dbec','text-anchor="middle"')}</g>`+
      rack(id,{x:140,y:331,w:505,h:66,label:`RESULTS · ${v.phase===3?`${v.resultIndex+1} / ${v.count} FILAS`:'SELECCIÓN LÓGICA'}`,rows:[],prefix:'R'})+
      (v.phase===3&&v.result?row(`R:${v.resultIndex+1}`,154,366,468,v.result,v.hasNull?'absent':'received'):text(155,380,v.phase===2?'Conserva filas según JOIN; completa con NULL.':'Avanza para inspeccionar el resultado.',14,'#a8c9dc'))+
      text(28,33,v.condition,16,'#bdeafa','font-weight="750"')+text(28,426,'CIAN entrada │ ÁMBAR comparación │ ESMERALDA recepción │ CORAL sin pareja / NULL',12,'#b7d8e9');
    return frame(id,`${type} JOIN · etapa ${v.phase+1} · ${v.count} filas de resultado`,body+ports(id,roads));
  }
  function diagram(title,stages,caption='RELACIÓN CONCEPTUAL · SIN TRAZA FÍSICA'){
    const id=`concept-${++sequence}`,items=stages.slice(0,4),gap=items.length===4?245:330,box=items.length===4?194:245;
    const content=items.map((s,i)=>rack(id,{x:25+i*gap,y:115,w:box,h:155,label:s.label,rows:(s.lines||[]).slice(0,3).map(v=>[v]),states:(s.lines||[]).map(()=>s.state||'available'),prefix:`S${i}`})).join('');
    const roads=items.slice(1).map((s,i)=>({key:`dependency-${i}`,sourceNode:`S${i}`,targetNode:`S${i+1}`,points:[[25+i*gap+box,193],[25+(i+1)*gap,193]]})),links=roads.map(r=>tube(id,r.key,r.points,false,undefined,r)).join('');
    return frame(id,title,text(28,40,title,25,'#e7f6ff','font-weight="800"')+text(28,66,caption,12,'#8eb7cb')+links+content+ports(id,roads),1000,345);
  }
  function emblem(kind='sql'){
    const id=`concept-icon-${++sequence}`,glyph={sql:'SQL',memory:'MEM',results:'OUT',plan:'PLAN',join:'JOIN',vector:'VEC',shield:'ACL',quiz:'?'}[kind]||'SQL';
    return `<svg class="premium-concept-emblem" viewBox="0 0 94 90" aria-hidden="true"><defs><linearGradient id="${id}"><stop stop-color="#d3e7f2"/><stop offset=".18" stop-color="#345c79"/><stop offset=".5" stop-color="#0b2339"/><stop offset=".83" stop-color="#6c94af"/><stop offset="1" stop-color="#15334b"/></linearGradient></defs><path d="M8 29L25 12H84L67 29Z" fill="#6c96ad" stroke="#c7e6f3"/><path d="M67 29L84 12V65L67 82Z" fill="#1c3b52" stroke="#7194ab"/><rect x="8" y="29" width="59" height="53" rx="4" fill="url(#${id})" stroke="#b2d2e1"/><rect x="15" y="37" width="45" height="35" fill="#06172a" stroke="#4bb7d3"/>${text(37,59,glyph,12,'#8ceeff','text-anchor="middle" font-weight="850"')}<path d="M22 21H69M73 37l6-6M73 46l6-6M73 55l6-6" stroke="#a6c9dc"/><path d="M17 77H57" stroke="#3ee6a0"/></svg>`;
  }
  globalThis.OraclePremiumConceptGraphics=Object.freeze({escape:esc,text,frame,tube,ports,row,rack,snapshot,join,diagram,emblem});
})();
