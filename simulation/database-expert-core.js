(() => {
 'use strict';const S=globalThis.OracleSqlSemanticCore;
 function create(data,p,{id,title,sql='',limit=''}) {
  const rows=data.rows.map(r=>({...S.clone(r),label:r.id+' · '+r.value,values:{key:r.key,period:r.period,region:r.region,value:r.value}}));
  const b=S.builder({id:id+'-'+data.id,title,sql,rows,params:p,limit});
  const item=(id,label,values={},originIds=[])=>({id,label,values,originIds,type:'data-reference'});
  const move=(type,source,target,row,explanation,update=()=>{})=>b.emit(type,source,target,{rowIds:row.originIds?.length?row.originIds:[row.id],blockIds:row.blockIds||[],label:row.label,explanation,moves:[{id:row.id,label:row.label,type:row.type||'data-reference',blockIds:row.blockIds||[],rowIds:row.originIds?.length?row.originIds:[row.id],source,target}],update:s=>{s.nodes[target]=[...(s.nodes[target]||[]).filter(x=>x.id!==row.id),S.clone(row)];update(s);}});
  const note=(type,node,label,explanation,update=()=>{},absent=false)=>b.emit(type,node,node,{label,explanation,absent,update});
  const finish=extra=>b.finish({runKey:JSON.stringify([id,data.id,p]),source:S.clone(data),inputTables:[{caption:'Datos sintéticos · '+data.label,rows:data.rows}],...extra});
  return {b,rows,item,move,note,finish};
 }
 globalThis.OracleDatabaseExpertCore=S.freeze({create});
})();
