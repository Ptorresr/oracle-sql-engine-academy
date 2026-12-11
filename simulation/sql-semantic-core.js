(() => {
  'use strict';
  const freeze=x=>{if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.values(x).forEach(freeze);Object.freeze(x);}return x;};
  const clone=x=>JSON.parse(JSON.stringify(x));
  const nil=x=>x===null||x===undefined||x==='';
  const eq=(a,b)=>nil(a)||nil(b)?null:a===b;
  const compare=(a,b,op='=')=>nil(a)||nil(b)?null:({'=':()=>a===b,'>':()=>a>b,'>=':()=>a>=b,'<':()=>a<b,'<=':()=>a<=b,'!=':()=>a!==b}[op]());
  const not=x=>x===null?null:!x;
  const any=(value,values,op='=')=>{const a=values.map(v=>compare(value,v,op));return a.includes(true)?true:a.includes(null)?null:false;};
  const all=(value,values,op='=')=>{const a=values.map(v=>compare(value,v,op));return a.includes(false)?false:a.includes(null)?null:true;};
  const order=(a,b)=>nil(a)?nil(b)?0:1:nil(b)?-1:typeof a==='number'&&typeof b==='number'?a-b:String(a).localeCompare(String(b),'en');
  const key=v=>JSON.stringify(v),truth=v=>v===null?'UNKNOWN':v?'TRUE':'FALSE';
  const aggregate=(values,kind,distinct=false)=>{let v=values.filter(x=>!nil(x));if(distinct)v=[...new Set(v)];if(kind==='COUNT')return v.length;if(!v.length)return null;const sum=v.reduce((a,b)=>a+b,0);return {SUM:()=>sum,AVG:()=>sum/v.length,MIN:()=>Math.min(...v),MAX:()=>Math.max(...v)}[kind]();};
  const bounded=(v,d,min,max)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Math.trunc(Number(v)))):d;
  function builder({id,title,sql,rows=[],reference=[],graph='pipeline',limit='',params={}}){
    const events=[],state={nodes:{},output:[],metrics:{rowsRead:0,comparisons:0,outputRows:0},facts:{}};
    function emit(type,source,target,{rowIds=[],blockIds=[],label=type,explanation=label,moves=[],active=[],absent=false,update=()=>{},detail={}}={}){
      update(state);const ev={step:events.length+1,type,source,target,rowIds:[...rowIds],blockIds:[...blockIds],label,explanation,illustrativeMetrics:{...state.metrics},moves:clone(moves),active:[...new Set([source,target,...active])],absent,...detail,snapshot:clone(state)};events.push(freeze(ev));return ev;
    }
    const read=(row,source='input',target='engine')=>emit('ROW_READ',source,target,{rowIds:[row.id],label:`Leer ${row.id}`,moves:[{id:row.id,rowIds:[row.id],source,target,label:row.label||row.id}],update:s=>{s.metrics.rowsRead++;s.nodes[target]=[{...clone(row),received:true}];}});
    const result=(row,source='engine')=>emit('EMIT_ROW',source,'results',{rowIds:row.originIds||[row.id],label:`Recibir ${row.id}`,moves:[{id:row.id,rowIds:row.originIds||[row.id],source,target:'results',label:row.label||row.id}],update:s=>{s.output.push(clone(row));s.metrics.outputRows=s.output.length;}});
    function finish(extra={}){return freeze({id,title,sql,rows:clone(rows),reference:clone(reference),graph,limit,params:clone(params),initial:{nodes:{},output:[],metrics:{rowsRead:0,comparisons:0,outputRows:0},facts:{}},events,results:clone(state.output),...extra});}
    return {emit,read,result,finish,state};
  }
  const stateAt=(timeline,index,progress=1)=>index===0&&progress<1?timeline.initial:timeline.events[Math.max(0,Math.min(timeline.events.length-1,index-(progress<1?1:0)))]?.snapshot||timeline.initial;
  globalThis.OracleSqlSemanticCore=freeze({freeze,clone,nil,eq,compare,not,any,all,order,key,truth,aggregate,bounded,builder,stateAt});
})();
