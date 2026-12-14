(() => {
  'use strict';
  const S=globalThis.OracleSqlSemanticCore,G=globalThis.OraclePremiumGraphics,cache=new WeakMap();
  function geometry(t){
    if(cache.has(t))return cache.get(t);
    const nodes=[{id:'source',label:'ESQUEMA ORIGINAL · ATRIBUTOS',type:'schema-relation',x:50,y:420,w:390,h:Math.max(340,t.source.attributes.length*32+110)}];
    const targetHeight=Math.max(235,...t.tables.map(table=>table.columns.length*28+110)),rowStep=targetHeight+130;
    t.tables.forEach((table,i)=>nodes.push({id:`relation-${i}`,label:table.name,type:'schema-relation',x:850+(i%2)*480,y:240+Math.floor(i/2)*rowStep,w:390,h:targetHeight}));
    const height=Math.max(1120,Math.ceil(t.tables.length/2)*rowStep+300);
    const routes=t.tables.map((table,i)=>{
      const n=nodes[i+1],bus=520+i*36,fromY=540+i*27;
      return {...globalThis.OraclePremiumExecutionScene.route(`source--relation-${i}`,'source',n.id,[[440,fromY],[bus,fromY],[bus,n.y-85],[n.x+n.w/2,n.y-85],[n.x+n.w/2,n.y]],['ATTRIBUTE_PROJECTED'],'schema-attribute'),transportField:'attributeIds',label:`Proyección lógica de atributos → ${table.name}`};
    });
    const result=S.freeze({nodes,routes,width:1800,height});cache.set(t,result);return result;
  }
  function project(_scenario,t,index,progress){
    const p=Math.max(0,Math.min(1,Number(progress)||0)),event=t.events[index],state=S.stateAt(t,index,p),geo=geometry(t);
    const nodes=geo.nodes.map(n=>{
      const table=n.id==='source'?null:t.tables[Number(n.id.split('-')[1])];
      const rows=n.id==='source'?t.source.attributes.map(attr=>({id:`source:${attr}`,type:'schema-attribute',label:attr,active:event.attributeIds?.includes(attr)})):state.nodes[n.id]||[];
      return {...n,rows,active:event.active.includes(n.id),state:event.absent&&event.active.includes(n.id)?'absent':'',normalizationVisual:{kind:'relation',columns:table?.columns||t.source.attributes,keys:table?.pk||t.analysis.classification.keys[0],received:state.facts.received?.[n.id],source:n.id==='source',unf:t.params.target==='UNF'},lines:[]};
    });
    return {timelineKey:t.runKey,title:'Normalization Visual Studio',subtitle:'Atributos y relaciones · proyección educativa de metadatos; sin migración física ni SQL real',legendNote:'MODELO EDUCATIVO · SIN BENCHMARK',bounds:{width:geo.width,height:geo.height},event,nodes,routes:geo.routes,
      objects:event.moves.map(m=>({...m,type:'schema-attribute',routeId:`${m.source}--${m.target}`,progress:p,color:G.colors.transit,hide:p>=1})),
      state,output:state.output,phase:`${event.type==='ATTRIBUTE_PROJECTED'||event.type==='RELATION_POPULATED'?'Normalizar':state.facts.stage||'Diseñar'} · ${event.label}`,detail:event.explanation,limit:t.limit};
  }
  const oldComponent=G.masterComponent,oldContent=G.masterNodeContent,e=G.escape;
  function component(id,n){if(!n.normalizationVisual)return oldComponent?.(id,n)??null;return `${G.metalModule(id,n)}<path d="M${n.x+10} ${n.y+47}h${n.w-20}" stroke="#69ddf3" stroke-opacity=".6"/><rect x="${n.x+12}" y="${n.y+54}" width="${n.w-24}" height="${n.h-74}" rx="6" fill="#02131f" stroke="#48718b"/>`;}
  function content(_id,n){
    if(!n.normalizationVisual)return oldContent?.(_id,n)??null;
    const v=n.normalizationVisual,received=v.received!==undefined,color=n.state==='absent'?G.colors.absent:received?G.colors.received:G.colors.available;
    const rows=n.rows||[];
    return `<g data-normalization-table="${e(n.id)}">${rows.map((row,i)=>{const y=n.y+79+i*28;return `<g data-premium-item="${e(row.id)}" data-item-type="schema-attribute" data-row-id="${e(row.id)}"><title>${e(row.label)}</title><path d="M${n.x+22} ${y-15}l5-5h${n.w-55}l-5 5Z" fill="#3d6e88"/><rect x="${n.x+22}" y="${y-15}" width="${n.w-55}" height="23" rx="3" fill="${row.active?'#3c2e12':'#102d40'}" stroke="${row.active?G.colors.transit:color}"/><text x="${n.x+30}" y="${y+1}" fill="${row.active?G.colors.transit:color}" style="font-size:14px">${e(row.label)}</text></g>`;}).join('')}<text x="${n.x+25}" y="${n.y+n.h-24}" fill="${color}" style="font-size:12px">${e(received?`${v.received} tuplas únicas · recepción lógica`:v.conceptual?'Relación conceptual · atributos / claves':v.source?v.unf?'Entrada expandida de referencia · ver grupos UNF en Developer':'Dominios declarados · referencias persistentes':'Tabla destino · atributos recibidos '+rows.length)}</text></g>`;
  }
  // Additive dispatch; previously approved component functions retain their output.
  globalThis.OraclePremiumGraphics=Object.freeze({...G,masterComponent:component,masterNodeContent:content});
  let figureId=0;
  function erDiagram(model){
    const id=`normalization-er-${++figureId}`,w=1500,nodeH=Math.max(240,...model.tables.map(t=>t.columns.length*28+110)),h=Math.max(1050,Math.ceil(model.tables.length/2)*(nodeH+120)+240);
    const nodes=model.tables.map((t,i)=>({...t,x:120+(i%2)*760,y:200+Math.floor(i/2)*(nodeH+120),w:460,h:nodeH}));
    const edges=nodes.flatMap((n,i)=>(n.fks||[]).map((f,j)=>{
      const parent=nodes.find(p=>p.name===f.target),sameRow=n.y===parent.y;
      let points;
      if(sameRow)points=n.x>parent.x?[[n.x,n.y+110],[parent.x+parent.w,n.y+110]]:[[n.x+n.w,n.y+110],[parent.x,n.y+110]];
      else {const left=n.x<parent.x||n.x===parent.x,channel=left?65-i*3:1440+i*3;points=[[left?n.x:n.x+n.w,n.y+145],[channel,n.y+145],[channel,parent.y+180],[left?parent.x:parent.x+parent.w,parent.y+180]];}
      return `<path d="${globalThis.OraclePremiumExecutionScene.pathThrough(points)}" fill="none" stroke="#67e8f9" stroke-width="3"/><text x="${(points[0][0]+points[1][0])/2}" y="${points[0][1]-12}" fill="#ffc857" font-size="14">FK → PK · ${n.unique?.some(k=>k.join()===f.columns.join())?'0..1':'0..N'} : 1</text>`;
    })).join('');
    return `<svg viewBox="0 0 ${w} ${h}" class="normalization-er-svg" role="img" aria-labelledby="${id}-title ${id}-desc"><title id="${id}-title">Modelo entidad-relación y transformación lógica</title><desc id="${id}-desc">Relaciones declaradas PK/FK; líneas de integridad referencial sin transferencia física. Las relaciones opcionales requieren considerar NULL y participación por separado.</desc>${G.definitions(id)}<g transform="scale(${w/1280} ${h/650})">${G.technologyBackground(id)}</g><text x="55" y="65" fill="#d4f5ff" font-size="30">DISEÑO RELACIONAL · PK / FK</text><text x="55" y="100" fill="#9ac5dd" font-size="16">Conexiones de integridad referencial; no son tubos de tráfico físico.</text>${edges}${nodes.map(n=>{const data={...n,id:n.name,label:n.name,rows:n.columns.map(a=>({id:`er:${n.name}:${typeof a==='string'?a:a.name}`,label:`${n.pk.includes(typeof a==='string'?a:a.name)?'PK · ':n.fks.some(f=>f.columns.includes(typeof a==='string'?a:a.name))?'FK · ':''}${typeof a==='string'?a:a.name}`})),normalizationVisual:{source:false,conceptual:true}};return component(id,data)+`<text x="${n.x+20}" y="${n.y+28}" fill="#c4f1ff" font-size="18">${e(n.name)}</text>`+content(id,data);}).join('')}</svg>`;
  }
  function temporalDiagram(t){
    const id=`normalization-time-${++figureId}`,width=1500,height=650,start=Date.parse('2026-01-01'),end=Date.parse('2027-01-01'),x=date=>400+Math.max(0,Math.min(1,(Date.parse(date)-start)/(end-start)))*1010;
    return `<svg viewBox="0 0 ${width} ${height}" class="normalization-er-svg" role="img" aria-labelledby="${id}-title"><title id="${id}-title">Tres historias independientes; intervalos semiabiertos y fecha ${e(t.analysis.temporal.date)}</title>${G.definitions(id)}<g transform="scale(${width/1280} 1)">${G.technologyBackground(id)}</g><text x="45" y="65" fill="#d5f6ff" font-size="30">TIEMPO VÁLIDO · HISTORIAS INDEPENDIENTES</text><text x="45" y="100" fill="#a5d3ea" font-size="16">[desde, hasta) · fecha seleccionada ${e(t.analysis.temporal.date)} · horizonte dibujado: 2026</text>${['2026-01-01','2026-04-01','2026-07-01','2026-10-01'].map(date=>`<path d="M${x(date)} 150v410" stroke="#6194b2" stroke-opacity=".25"/><text x="${x(date)}" y="145" fill="#bfe9ff" font-size="14">${date}</text>`).join('')}${t.tables.map((table,i)=>{
      const attr=table.columns.find(a=>!['empleado','vigencia_desde','vigencia_hasta'].includes(a)),y=200+i*125;
      return `<text x="45" y="${y+35}" fill="#bcecff" font-size="22">${e(attr.toUpperCase())}</text>${table.rows.map(row=>{const xx=x(row.vigencia_desde),w=x(row.vigencia_hasta)-xx,active=row.vigencia_desde<=t.analysis.temporal.date&&t.analysis.temporal.date<row.vigencia_hasta,color=active?G.colors.received:G.colors.available;return `<g><title>${e(row[attr])}: ${row.vigencia_desde} ≤ fecha &lt; ${row.vigencia_hasta}</title><path d="M${xx} ${y}l9-9h${w-14}l-9 9Z" fill="#386f89" stroke="${color}"/><rect x="${xx}" y="${y}" width="${Math.max(1,w-5)}" height="55" rx="5" fill="${active?'#074b3e':'#102e42'}" stroke="${color}"/><text x="${xx+12}" y="${y+34}" fill="${color}" font-size="18">${e(row[attr])}${row.vigencia_hasta==='9999-12-31'?' →':''}</text></g>`;}).join('')}`;
    }).join('')}<path d="M${x(t.analysis.temporal.date)} 165v400" stroke="#ffc857" stroke-width="3"/><text x="45" y="610" fill="#9fcde4" font-size="17">La composición por fecha usa contención temporal. Separar historias no certifica 6NF formal.</text></svg>`;
  }
  function dimensionalDiagram(t){
    const id=`normalization-dw-${++figureId}`,star=t.params.dimension==='star',width=1660,height=1320;
    const make=(name,x,y,columns,w=370,h=210)=>({name,x,y,w,h,columns,pk:[]});
    const cards=[make('FACT_VENTAS',580,470,['fecha_id · cliente_id','producto_id · tienda_id','cantidad · importe'],420,230),make('DIM_FECHA',70,190,['fecha_id','contexto de calendario']),make('DIM_CLIENTE',70,770,['cliente_id','contexto de cliente']),make('DIM_TIENDA',610,930,['tienda_id','contexto de tienda']),make(star?'DIM_PRODUCTO_STAR':'DIM_PRODUCTO',1150,190,star?['producto_id','subcategoria','categoria']:['producto_id','subcategoria_id'])];
    if(!star)cards.push(make('SUBCATEGORIA',1150,510,['subcategoria_id','subcategoria','categoria_id']),make('CATEGORIA',1150,830,['categoria_id','categoria']));
    const line=points=>`<path d="${globalThis.OraclePremiumExecutionScene.pathThrough(points)}" fill="none" stroke="#67e8f9" stroke-width="4"/>`;
    let links=line([[440,300],[510,300],[510,560],[580,560]])+line([[440,880],[510,880],[510,640],[580,640]])+line([[820,930],[820,700]])+line([[1150,300],[1070,300],[1070,575],[1000,575]]);
    if(!star)links+=line([[1335,510],[1335,400]])+line([[1335,830],[1335,720]]);
    return `<svg viewBox="0 0 ${width} ${height}" class="normalization-er-svg" role="img" aria-labelledby="${id}-title"><title id="${id}-title">${star?'Star':'Snowflake'}: hechos al centro, dimensiones y grano explícito</title>${G.definitions(id)}<g transform="scale(${width/1280} ${height/650})">${G.technologyBackground(id)}</g><text x="45" y="65" fill="#def5ff" font-size="30">${star?'STAR · REDUNDANCIA CONTROLADA':'SNOWFLAKE · JERARQUÍA SEPARADA'}</text><text x="45" y="110" fill="#9ac9e3" font-size="17">Grano: fecha + cliente + producto + tienda · medidas: cantidad / importe</text>${links}${cards.map(n=>{const node={...n,id:n.name,rows:n.columns.map(a=>({id:`dim:${n.name}:${a}`,label:a})),normalizationVisual:{source:false,conceptual:true}};return component(id,node)+`<text x="${n.x+18}" y="${n.y+29}" fill="#cff3ff" font-size="19">${e(n.name)}</text>`+content(id,node);}).join('')}<text x="45" y="1250" fill="#b6dbed" font-size="17">Relaciones lógicas; sin paquetes físicos. Ambos modelos conservan Tecnología = 1100 en esta muestra.</text></svg>`;
  }
  globalThis.OracleNormalizationPremiumRenderer=Object.freeze({geometry,project,erDiagram,temporalDiagram,dimensionalDiagram});
})();
