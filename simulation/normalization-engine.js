(() => {
  'use strict';
  const C=globalThis.OracleRelationalDependencyCore,S=globalThis.OracleSqlSemanticCore;
  const clone=S.clone,freeze=S.freeze;
  const project=(rows,cols)=>[...new Map(rows.map(row=>{const r=Object.fromEntries(cols.map(a=>[a,row[a]]));return [JSON.stringify(r),r];})).values()];
  function fragmentKeys(model,cols){
    const keys=[];
    const subsets=Array.from({length:2**cols.length},(_,mask)=>cols.filter((_,i)=>mask&(1<<i))).sort((a,b)=>a.length-b.length);
    for(const subset of subsets)if(!keys.some(k=>k.every(a=>subset.includes(a)))&&cols.every(a=>C.closure(model,subset).attributes.includes(a)))keys.push(subset);
    return keys;
  }
  function temporalTables(data){
    return data.tables.map(table=>{
      const value=table.columns.find(a=>!['empleado','vigencia_desde','vigencia_hasta'].includes(a)),rows=[];
      for(const row of data.rows){const prev=rows.at(-1);if(prev&&prev.empleado===row.empleado&&prev[value]===row[value]&&prev.vigencia_hasta===row.vigencia_desde)prev.vigencia_hasta=row.vigencia_hasta;else rows.push(Object.fromEntries(table.columns.map(a=>[a,row[a]])));}
      return {...clone(table),rows};
    });
  }
  function temporalAt(tables,date){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))||new Date(date+'T00:00:00Z').toISOString().slice(0,10)!==date)throw new TypeError('Selecciona una fecha ISO válida.');
    const matches=tables.map(t=>t.rows.filter(r=>r.vigencia_desde<=date&&date<r.vigencia_hasta));
    return {date,scope:'provided-instance-at-date',status:matches.some(rows=>rows.length>1)?'overlap':matches.some(rows=>!rows.length)?'gap':'complete',state:matches.every(rows=>rows.length===1)?Object.assign({},...matches.map((rows,i)=>Object.fromEntries(tables[i].columns.filter(a=>!a.startsWith('vigencia_')).map(a=>[a,rows[0][a]])))):null};
  }
  function validateIntervals(tables){
    const issues=[];
    for(const table of tables){
      const rows=[...table.rows].sort((a,b)=>String(a.empleado).localeCompare(String(b.empleado))||a.vigencia_desde.localeCompare(b.vigencia_desde));
      rows.forEach((r,i)=>{
        if(!(r.vigencia_desde<r.vigencia_hasta))issues.push({table:table.name,employee:r.empleado,type:'invalid-interval',start:r.vigencia_desde});
        const next=rows[i+1];if(next?.empleado===r.empleado&&next.vigencia_desde<r.vigencia_hasta)issues.push({table:table.name,employee:r.empleado,type:'overlap',start:next.vigencia_desde});
        if(next?.empleado===r.empleado&&next.vigencia_desde>r.vigencia_hasta)issues.push({table:table.name,employee:r.empleado,type:'gap',start:r.vigencia_hasta,end:next.vigencia_desde});
      });
    }
    return {scope:'provided-intervals-only',valid:!issues.some(i=>i.type!=='gap'),issues};
  }
  function dualityDocument(rows,order=1001){
    const lines=rows.filter(r=>r.pedido_id===order),first=lines[0];if(!first)return null;
    return {_id:order,pedidoId:order,cliente:{id:first.cliente_id,nombre:first.nombre_cliente},productos:lines.map(r=>({id:r.producto_id,nombre:r.nombre_producto,cantidad:r.cantidad}))};
  }
  function dualityUpdate(rows,{field='cantidad',product='P01',value=3,order=1001}={}){
    if(field!=='cantidad'||!Number.isInteger(Number(value))||Number(value)<=0)return {allowed:false,rows:clone(rows),reason:'Solo cantidad admite UPDATE en este mapeo; debe ser un entero positivo.'};
    if(!rows.some(r=>r.pedido_id===order&&r.producto_id===product))return {allowed:false,rows:clone(rows),reason:'La línea indicada no existe; INSERT no está habilitado.'};
    return {allowed:true,rows:rows.map(r=>r.pedido_id===order&&r.producto_id===product?{...r,cantidad:Number(value)}:{...r}),reason:'UPDATE de cantidad permitido; cambio conceptual en la fila de DETALLE_PEDIDO.'};
  }
  function prepare(data,params={}){
    let rows=clone(data.rows),target=params.target||data.target,tables=clone(data.tables),rule='FDs declaradas',formalStatus='fd-proof';
    if(data.id==='human-resources'){
      const skills=['SQL','Python','Java'].slice(0,Math.max(1,Math.min(3,Math.trunc(Number(params.skills)||2)))),languages=['Español','Inglés','Portugués'].slice(0,Math.max(1,Math.min(3,Math.trunc(Number(params.languages)||2))));
      rows=skills.flatMap(habilidad=>languages.map(idioma=>({empleado:'E01',habilidad,idioma})));rule='MVD declarada: empleado →→ habilidad; la independencia justifica el JOIN binario.';formalStatus='declared-mvd-theorem';
    }
    const model=C.createModel({attributes:data.attributes,dependencies:data.dependencies}),classification=C.normalForms(model,{atomic:target!=='UNF'});
    if(data.id==='commercial'){
      if(target==='UNF')tables=[{name:'PEDIDOS_UNF',columns:['pedido_id','cliente_id','nombre_cliente','ciudad_cliente','producto_id','nombre_producto','cantidad'],pk:['pedido_id','producto_id'],fks:[]}];
      if(target==='1NF')tables=[{name:'PEDIDO_LINEA_1NF',columns:[...data.attributes],pk:['pedido_id','producto_id'],fks:[]}];
      if(target==='2NF')tables=[{name:'PEDIDOS_2NF',columns:['pedido_id','cliente_id','nombre_cliente','ciudad_cliente'],pk:['pedido_id'],fks:[]},tables[2],{...tables[3],fks:[{columns:['pedido_id'],target:'PEDIDOS_2NF',references:['pedido_id']},tables[3].fks[1]]}];
    }
    if(data.id==='university'&&target==='3NF')tables=[{name:'ASIGNACION',columns:[...data.attributes],pk:['estudiante','asignatura'],fks:[]}];
    let algorithm=null;
    if(['synthesis-3nf','decompose-bcnf'].includes(params.algorithm)&&!['temporal','domains','supply','human-resources','warehouse','duality'].includes(data.id)){
      algorithm=params.algorithm==='synthesis-3nf'?C.synthesize3NF(model):C.decomposeBCNF(model);
      tables=algorithm.fragments.map((columns,i)=>({name:`RELACION_${i+1}`,columns:[...columns],pk:[...fragmentKeys(model,columns)[0]],fks:[]}));
    }
    if(data.id==='warehouse'&&params.dimension==='star')tables=data.tables.filter(t=>!['CATEGORIA','SUBCATEGORIA'].includes(t.name)).map(t=>t.name==='DIM_PRODUCTO'?{...clone(t),name:'DIM_PRODUCTO_STAR',columns:['producto_id','subcategoria_id','subcategoria','categoria_id','categoria'],fks:[]}:t.name==='FACT_VENTAS'?{...clone(t),fks:t.fks.map(f=>f.target==='DIM_PRODUCTO'?{...clone(f),target:'DIM_PRODUCTO_STAR'}:clone(f))}:clone(t));
    const fragments=tables.map(t=>t.columns);
    if(data.id==='supply'){
      formalStatus=params.jd==='A'?'declared-jd':'no-jd-declared';
      rule=params.jd==='A'?'JD empresarial explícita: una terna es válida si y solo si sus tres pares son válidos.':'Sin JD declarada; el JOIN de pares puede autorizar suministros espurios.';
      if(params.jd==='A')rows=clone(C.reconstructInstance(model,rows,fragments).joined);
    }
    const analysis={scope:'declared-fds-and-domain-atomicity',classification,cover:C.minimalCover(model),instance:C.verifyInstance(model,rows),rule,formalStatus,algorithm};
    if(data.id==='temporal'){
      tables=temporalTables(data);analysis.temporal=temporalAt(tables,params.date||'2026-08-01');analysis.intervals=validateIntervals(tables);analysis.formalStatus='6nf-not-verified';
      analysis.reconstruction={scope:'provided-instance-at-date',equal:analysis.temporal.state!==null&&data.rows.some(r=>r.vigencia_desde<=analysis.temporal.date&&analysis.temporal.date<r.vigencia_hasta&&['empleado','salario','departamento','cargo'].every(k=>r[k]===analysis.temporal.state[k]))};
      analysis.lossless={scope:'temporal-jd-not-verified',lossless:null};analysis.preservation={preserved:null,scope:'temporal-constraints-not-verified'};
    }else{
      tables=tables.map(t=>({...t,rows:project(rows,t.columns)}));
      analysis.reconstruction=C.reconstructInstance(model,rows,tables.map(t=>t.columns));
      analysis.lossless=C.losslessDecomposition(model,tables.map(t=>t.columns));analysis.preservation=C.dependencyPreservation(model,tables.map(t=>t.columns));
    }
    if(data.mvds)analysis.mvds=data.mvds.map(m=>({...m,check:C.verifyMultivaluedDependency(model,rows,m.left,m.right)}));
    if(data.id==='human-resources'||data.id==='supply'&&params.jd==='A'){
      analysis.fdOnlyLossless=analysis.lossless;
      analysis.lossless={scope:data.id==='human-resources'?'under-explicit-mvd':'under-explicit-jd',lossless:true,basis:rule};
    }
    if(data.id==='domains'){analysis.formalStatus='dknf-not-verified';analysis.rule=data.rules.join(' ');}
    if(data.id==='temporal')analysis.rule=data.rules.join(' ');
    if(data.id==='domains')analysis.domains={scope:'provided-instance-only',domain:params.badPrice?-5:1000,priceValid:!params.badPrice,category:params.category==='PREMIUM'?'PREMIUM':'ESTANDAR',discount:Number(params.discount)||0,ruleValid:(Number(params.discount)||0)>=0&&(Number(params.discount)||0)<=(params.category==='PREMIUM'?20:10),dknf:'not-verified'};
    if(data.id==='warehouse')analysis.dimensional={grain:['fecha_id','cliente_id','producto_id','tienda_id'],starJoins:1,snowflakeJoins:3,totals:rows.reduce((out,r)=>(out[r.categoria]=(out[r.categoria]||0)+r.importe,out),{}),unit:'structural-join-count-not-performance'};
    if(data.id==='duality'){analysis.document=dualityDocument(rows);analysis.duality=dualityUpdate(rows,{field:params.field||'cantidad',value:params.quantity??3});analysis.changedDocument=dualityDocument(analysis.duality.rows);}
    return {data,params:{...params,target},rows,tables,model,analysis};
  }
  const sqlType=attr=>attr.startsWith('vigencia_')?'DATE':['pedido_id','fecha_id','cantidad','importe','precio','salario','precio_acordado'].includes(attr)?'NUMBER':'VARCHAR2(100)';
  const literal=(value,attr)=>sqlType(attr)==='DATE'?`DATE '${String(value).replace(/'/g,"''")}'`:typeof value==='number'?String(value):`'${String(value).replace(/'/g,"''")}'`;
  function generateSQL(prepared){
    const {data,tables,params}=prepared;
    if(params.target==='UNF')return '-- UNF: grupos repetitivos; no se genera DDL relacional que afirme estar en 1NF.\n-- Expande los grupos antes de generar SQL.\n'+data.unf.map(r=>'-- '+JSON.stringify(r)).join('\n');
    const ddl=tables.map(t=>`CREATE TABLE ${t.name} (\n${[...t.columns.map(a=>`  ${a} ${sqlType(a)} NOT NULL`),...(t.pk.length?[`  PRIMARY KEY (${t.pk.join(', ')})`]:[]),...(t.unique||[]).map(cols=>`  UNIQUE (${cols.join(', ')})`),...(t.fks||[]).map(f=>`  FOREIGN KEY (${f.columns.join(', ')}) REFERENCES ${f.target} (${f.references.join(', ')})`),...(t.checks||[]).map(check=>`  CHECK (${check})`)].join(',\n')}\n);`).join('\n\n');
    const inserts=tables.flatMap(t=>t.rows.map(r=>`INSERT INTO ${t.name} (${t.columns.join(', ')}) VALUES (${t.columns.map(a=>literal(r[a],a)).join(', ')});`)).join('\n');
    const finalNames=new Set(data.tables.map(t=>t.name)),isFinal=tables.length===finalNames.size&&tables.every(t=>finalNames.has(t.name));
    let select=data.id==='warehouse'&&params.dimension==='star'?'SELECT p.categoria, SUM(f.importe) AS total\nFROM FACT_VENTAS f JOIN DIM_PRODUCTO_STAR p ON p.producto_id = f.producto_id GROUP BY p.categoria;':isFinal?data.select:tables.map(t=>`SELECT ${t.columns.join(', ')} FROM ${t.name};`).join('\n');
    if(data.id==='temporal')select=select.replaceAll("DATE '2026-08-01'","DATE '"+params.date+"'");
    const first=tables.find(t=>t.columns.some(a=>!t.pk.includes(a)))||tables[0],value=first.columns.find(a=>!first.pk.includes(a)),where=first.pk.map(a=>`${a} = ${literal(first.rows[0][a],a)}`).join(' AND ');
    let dml=value?`\n-- DML didáctico protegido por SAVEPOINT; ROLLBACK restaura los datos de ejemplo.\nSAVEPOINT academy_example;\nUPDATE ${first.name} SET ${value} = ${literal(first.rows[0][value],value)} WHERE ${where};\nDELETE FROM ${tables.at(-1).name} WHERE ${tables.at(-1).pk.map(a=>`${a} = ${literal(tables.at(-1).rows[0][a],a)}`).join(' AND ')};\nROLLBACK TO academy_example;`:'';
    if(data.id==='denormalization')dml=`
-- Copia orientada a consultas: datos derivados mantenidos explícitamente.
CREATE TABLE LECTURA_PEDIDOS (
${[...data.attributes.map(a=>`  ${a} ${sqlType(a)} NOT NULL`),'  PRIMARY KEY (pedido_id, producto_id)'].join(',\n')}
);
${prepared.rows.map(r=>`INSERT INTO LECTURA_PEDIDOS VALUES (${data.attributes.map(a=>literal(r[a],a)).join(', ')});`).join('\n')}
COMMIT;
SAVEPOINT academy_denormalization;
UPDATE CLIENTES SET nombre_cliente = 'Pedro Actualizado' WHERE cliente_id = 'C01';
-- Copias obsoletas antes del mantenimiento:
SELECT l.pedido_id, l.nombre_cliente AS copia, c.nombre_cliente AS actual
FROM LECTURA_PEDIDOS l JOIN CLIENTES c ON c.cliente_id = l.cliente_id
WHERE l.nombre_cliente <> c.nombre_cliente;
UPDATE LECTURA_PEDIDOS SET nombre_cliente = 'Pedro Actualizado' WHERE cliente_id = 'C01';
INSERT INTO DETALLE_PEDIDO VALUES (1003, 'P02', 1, 50);
INSERT INTO LECTURA_PEDIDOS VALUES (1003, 'C01', 'Pedro Actualizado', 'México', 'P02', 'Mouse', 1, 50);
DELETE FROM LECTURA_PEDIDOS WHERE pedido_id = 1001 AND producto_id = 'P02';
DELETE FROM DETALLE_PEDIDO WHERE pedido_id = 1001 AND producto_id = 'P02';
SELECT * FROM LECTURA_PEDIDOS ORDER BY pedido_id, producto_id;
-- El precio acordado no se recalcula con el precio actual del catálogo.
ROLLBACK TO academy_denormalization;
`;
    const duality=data.id==='duality'?'\n\n'+data.dualitySql:'';
    const alternate=data.id==='domains'?'\n\n-- Ejemplo independiente: clave alternativa declarada para un SKU comercial.\nCREATE TABLE CODIGOS_PRODUCTO (producto_id VARCHAR2(100) PRIMARY KEY, sku VARCHAR2(100) NOT NULL UNIQUE);\nINSERT INTO CODIGOS_PRODUCTO VALUES (\'P01\', \'SKU-LAPTOP-01\');':'';
    return `-- Oracle AI Database 26ai · escenario sintético ${data.id}\n-- Ejecutar únicamente en un esquema de prácticas vacío y con privilegios adecuados.\n-- La academia no ejecuta este script. DDL hace commit implícito.\n\n${ddl}\n\n${inserts}\nCOMMIT;\n\n${select}${dml}${duality}${alternate}\n`;
  }
  function createTimeline(data,params={}){
    const p=prepare(data,params),{analysis,tables,rows}=p;
    const b=S.builder({id:`normalization-${data.id}`,title:'Normalization Visual Studio',sql:'',rows:rows.map((values,i)=>({id:`${data.id}:source:${i+1}`,values,label:JSON.stringify(values)})),limit:'Modelo de diseño y álgebra relacional; las proyecciones animadas son operaciones educativas, sin migración física ni SQL real.',params:p.params});
    b.emit('SCHEMA_DECLARED','source','source',{label:'Esquema y restricciones declaradas',explanation:data.what+' '+data.rules.join(' '),update:s=>{s.facts.stage='Diseñar';}});
    for(const fd of data.dependencies)b.emit('FD_ANALYSED','source','source',{label:`${fd.left.join(', ')} → ${fd.right.join(', ')}`,explanation:'Regla declarada del escenario; los datos pueden refutarla, pero una muestra no la demuestra universalmente.',detail:{dependency:fd},update:s=>s.facts.stage='Analizar'});
    b.emit('KEYS_DERIVED','source','source',{label:'Cierres y claves candidatas',explanation:`Claves mínimas: ${analysis.classification.keys.map(k=>'{'+k.join(', ')+'}').join(' · ')}. Atributos primos: ${analysis.classification.prime.join(', ')}.`,update:s=>s.facts.stage='Analizar'});
    tables.forEach((table,i)=>{
      const target=`relation-${i}`;
      for(const attr of table.columns)b.emit('ATTRIBUTE_PROJECTED','source',target,{label:`${attr} → ${table.name}`,explanation:`Proyección educativa del atributo ${attr}; ${table.pk.includes(attr)?'forma parte de la clave primaria.':'conserva su dominio.'} Un atributo compartido se referencia en varias tablas; no es movimiento físico.`,moves:[{id:`attribute:${table.name}:${attr}`,type:'schema-attribute',label:attr,rowIds:[],source:'source',target}],detail:{attributeIds:[attr]},update:s=>{s.facts.stage='Normalizar';(s.nodes[target]??=[]).push({id:`attribute:${table.name}:${attr}`,type:'schema-attribute',label:`${table.pk.includes(attr)?'PK · ':table.fks?.some(f=>f.columns.includes(attr))?'FK · ':''}${attr}`,received:true});}});
      b.emit('RELATION_POPULATED',target,target,{rowIds:table.rows.map((_,j)=>`${data.id}:${table.name}:${j+1}`),label:`${table.name}: ${table.rows.length} filas proyectadas`,explanation:'Proyección matemática de conjuntos: cada identidad corresponde a una tupla única. Los duplicados de la proyección se eliminan; los datos completos están en Developer.',update:s=>{s.facts.received??={};s.facts.received[target]=table.rows.length;}});
    });
    b.emit('DECOMPOSITION_CHECKED','source','source',{label:'Validar reconstrucción y dependencias',explanation:analysis.formalStatus==='fd-proof'?`Chase FD: ${analysis.lossless.lossless?'sin pérdida':'no garantiza reconstrucción sin pérdida'}. Preservación de FDs: ${analysis.preservation.preserved?'sí':'no'}.`:`${analysis.rule} Verificación de muestra: ${analysis.reconstruction.equal?'reconstruye':'no reconstruye'}. No certifica automáticamente ${p.params.target}.`,update:s=>{s.facts.stage='Validar';s.facts.validation=analysis.reconstruction;}});
    if(data.id==='denormalization'){
      b.emit('DERIVED_SNAPSHOT','source','source',{label:'Consultar proyección derivada',explanation:'La proyección repite el nombre actual del cliente; el precio acordado conserva su naturaleza histórica.',update:s=>s.facts.derived=clone(rows)});
      b.emit('CUSTOMER_UPDATED','source','source',{label:'UPDATE de cliente; copia desactualizada',explanation:'Pedro se actualiza a Pedro Actualizado. La proyección conserva el nombre anterior hasta su mantenimiento.',update:s=>{s.facts.normalized=rows.map(r=>r.cliente_id==='C01'?{...r,nombre_cliente:'Pedro Actualizado'}:r);s.facts.stale=s.facts.derived.filter(r=>r.cliente_id==='C01').length;}});
      b.emit('DERIVED_MAINTAINED','source','source',{label:'Mantener datos derivados',explanation:'Se actualizan las copias del nombre sin cambiar precio_acordado.',update:s=>{s.facts.derived=clone(s.facts.normalized);s.facts.stale=0;}});
      b.emit('LINE_INSERTED','source','source',{label:'INSERT de una línea nueva',explanation:'Se inserta 1003/P02, cantidad 1 y precio acordado 50; debe mantenerse también la proyección de consulta.',update:s=>{const row={...rows[1],pedido_id:1003,cantidad:1,precio_acordado:50,nombre_cliente:'Pedro Actualizado'};s.facts.normalized.push(row);s.facts.derived.push(clone(row));}});
      b.emit('LINE_DELETED','source','source',{label:'DELETE de una línea y su copia',explanation:'Se elimina únicamente 1001/P02 en ambas representaciones; CLIENTES y PRODUCTOS permanecen.',update:s=>{s.facts.normalized=s.facts.normalized.filter(r=>!(r.pedido_id===1001&&r.producto_id==='P02'));s.facts.derived=s.facts.derived.filter(r=>!(r.pedido_id===1001&&r.producto_id==='P02'));}});
    }
    if(data.id==='duality')b.emit(analysis.duality.allowed?'DOCUMENT_UPDATED':'DOCUMENT_UPDATE_DENIED','source','source',{label:analysis.duality.allowed?'Cantidad actualizada conceptualmente':'Cambio no autorizado',explanation:analysis.duality.reason,absent:!analysis.duality.allowed,update:s=>s.facts.document=analysis.changedDocument});
    if(data.id==='domains')b.emit('DOMAINS_CHECKED','source','source',{label:'Dominios, clave y regla entre atributos',explanation:`Precio ${analysis.domains.domain}: ${analysis.domains.priceValid?'válido':'rechazado'}. ${analysis.domains.category}, descuento ${analysis.domains.discount}: ${analysis.domains.ruleValid?'permitido':'rechazado'}. DKNF general no verificada.`,absent:!analysis.domains.priceValid||!analysis.domains.ruleValid,update:s=>s.facts.domains=analysis.domains});
    b.emit('SQL_GENERATED','source','source',{label:'SQL listo para copiar o descargar',explanation:'DDL, INSERT y consultas del escenario; revisar permisos y versión antes de ejecutarlo fuera de esta academia.',update:s=>{s.facts.stage='Generar SQL';const result=data.id==='temporal'?(analysis.temporal.state?[analysis.temporal.state]:[]):data.id==='denormalization'&&s.facts.normalized?s.facts.normalized:data.id==='duality'?analysis.duality.rows:analysis.reconstruction.joined||rows;s.output=result.map((values,i)=>({id:`${data.id}:result:${i+1}`,values}));}});
    return b.finish({runKey:JSON.stringify([data.id,p.params]),sql:generateSQL(p),analysis,tables,source:clone(data),params:p.params,graph:'normalization'});
  }
  globalThis.OracleNormalizationEngine=freeze({prepare,createTimeline,generateSQL,fragmentKeys,temporalAt,temporalTables,validateIntervals,dualityDocument,dualityUpdate});
})();
