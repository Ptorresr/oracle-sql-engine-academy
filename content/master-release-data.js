(() => {
  'use strict';
  const make=(id,label,purpose,values,refs)=>({id,label,purpose,rows:values.map((v,i)=>({id:`${id}-r${i+1}`,staff_id:i+1,name:['Ana','Luis','María','Omar','Eva','Paz','Leo','Sol'][i],dept:v[0],salary:v[1],parent:v[2]??null,label:`r${i+1} · ${v[0]??'NULL'} · ${v[1]??'NULL'}`})),reference:refs.map((v,i)=>({id:`${id}-d${i+1}`,dept:v[0],threshold:v[1],label:`D${v[0]??'NULL'} · ${v[1]??'NULL'}`}))});
  globalThis.oracleMasterDatasets=[
    make('retail','Retail · equipos y ventas','Segmentar equipos comerciales, detectar ausencia y estudiar acumulados.',[[10,100],[10,100,1],[10,200,1],[20,150,2],[20,250,2],[20,null,3],[30,300,3],[null,120,4]],[[10,100],[20,180],[30,250]]),
    make('finance','Finanzas · importes y NULL','Conciliar importes desconocidos y empates; comprobar duplicados y lógica ternaria.',[[10,100],[10,null,1],[20,100,1],[20,300,2],[20,300,2],[30,null,3],[null,200,3],[null,null,4]],[[10,100],[20,null],[null,200]]),
    make('warehouse','Warehouse · duplicados y jerarquía','Consolidar lotes con multiplicidad, memoria limitada e iteración educativa.',[[10,80],[10,80,1],[10,80,1],[10,160,2],[20,160,2],[20,240,3],[30,320,3],[30,400,4]],[[10,80],[20,160],[20,240],[30,320]])
  ];
})();
