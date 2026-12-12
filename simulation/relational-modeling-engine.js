(() => {
  'use strict';
  const C=globalThis.OracleSqlSemanticCore;
  function design({domain='commercial',relationship='1:N',optional=false,names=true}={}){
    const allowed=['1:1','1:N','N:M'];if(!allowed.includes(relationship))throw new TypeError('Cardinalidad no soportada.');
    const [left,right]=domain==='academic'?['ESTUDIANTE','PROYECTO']:domain==='assets'?['RESPONSABLE','ACTIVO']:['CLIENTE','PEDIDO'];
    const base=name=>({name,columns:[{name:'id',type:'NUMBER',notNull:true},...(names?[{name:'nombre',type:'VARCHAR2(100)',notNull:true}]:[])],pk:['id'],fks:[],unique:[]});
    const a=base(left),b=base(right),tables=[a,b];
    if(relationship==='N:M')tables.push({name:`${left}_${right}`,columns:[{name:'origen_id',type:'NUMBER',notNull:true},{name:'destino_id',type:'NUMBER',notNull:true}],pk:['origen_id','destino_id'],fks:[{columns:['origen_id'],target:left,references:['id']},{columns:['destino_id'],target:right,references:['id']}],unique:[]});
    else {b.columns.push({name:'origen_id',type:'NUMBER',notNull:!optional});b.fks.push({columns:['origen_id'],target:left,references:['id']});if(relationship==='1:1')b.unique.push(['origen_id']);}
    const sql=tables.map(t=>`CREATE TABLE ${t.name} (\n${[...t.columns.map(col=>`  ${col.name} ${col.type}${col.notNull?' NOT NULL':''}`),`  PRIMARY KEY (${t.pk.join(', ')})`,...t.unique.map(key=>`  UNIQUE (${key.join(', ')})`),...t.fks.map(f=>`  FOREIGN KEY (${f.columns.join(', ')}) REFERENCES ${f.target} (${f.references.join(', ')})`)].join(',\n')}\n);`).join('\n\n');
    return C.freeze({domain,relationship,optional,names,entities:[left,right],tables,sql,
      conceptual:`${left} ${relationship} ${right}; participación del lado dependiente ${optional?'opcional':'obligatoria'}${relationship==='N:M'?' en cada vínculo; las entidades pueden existir sin vínculos':''}.`,
      logical:relationship==='N:M'?'La relación N:M se transforma en una tabla asociativa con clave compuesta y dos FKs.':`La FK se coloca en ${right}${relationship==='1:1'?' y UNIQUE impide más de una referencia al mismo origen':''}.`,
      limitations:'Una FK no obliga a que cada fila padre tenga una fila hija. La participación obligatoria del padre exige otra regla. Este diseño hipotético declara reglas; no infiere restricciones de los nueve datasets.'});
  }
  globalThis.OracleRelationalModelingEngine=Object.freeze({design});
})();
