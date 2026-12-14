(() => {
  'use strict';
  const S=globalThis.OracleSqlSemanticCore;
  function analyze(data,p={}) {
    return S.freeze({variant:['workflow','authorization','mcp'].includes(p.variant)?p.variant:'workflow',decision:['approve','reject'].includes(p.decision)?p.decision:'pending',permission:p.permission==='write'?'write':'read',error:p.variant==='mcp'?(p.mcpError==='tool'?'tool':'none'):['tool','validation'].includes(p.error)?p.error:'none',primitive:['resources','prompts','unknown'].includes(p.primitive)?p.primitive:'tools',authorized:p.authorization!=='denied',entity:data.entity});
  }
  function sql(data) {
    return `-- Oracle26ai · SQL estático de prácticas. No configura un agente ni ejecuta herramientas.\nCREATE TABLE ${data.table} (entity_id VARCHAR2(20) PRIMARY KEY, status VARCHAR2(30) NOT NULL, amount NUMBER CHECK (amount >= 0));\nINSERT INTO ${data.table} VALUES ('${data.entity}', '${data.status}', ${data.amount});\nSELECT entity_id, status, amount FROM ${data.table} WHERE entity_id = '${data.entity}';\n-- Select AI Agent real utiliza DBMS_CLOUD_AI_AGENT: agentes, herramientas, tareas y equipos.\n-- Requiere perfil,privilegios,versión/servicio compatibles y revisión de datos enviados al proveedor.\n-- Esta academia no crea perfiles ni ejecuta RUN_TEAM.\n`;
  }
  function createTimeline(data,p={}) {
    const a=analyze(data,p),input={id:data.entity,label:data.entity+' · '+data.status,values:{entity:data.entity,status:data.status,amount:data.amount}},b=S.builder({id:'expert-agentic-'+data.id,title:a.variant==='mcp'?'MCP Message Studio · host / client / server':'Agentic Applications · decisiones y autorización',rows:[input],params:{...p,...a},sql:sql(data),limit:'Simulador local basado en reglas y mensajes prefijados. Sin LLM, SQL, red, MCP real ni acciones empresariales. La traza explica reglas del modelo, no pensamiento de un modelo.'});
    const move=(type,source,target,item,explanation,update=()=>{})=>b.emit(type,source,target,{rowIds:item.originIds||[item.id],label:item.label,explanation,moves:[{id:item.id,label:item.label,type:item.type||'message',rowIds:item.originIds||[item.id],source,target}],update:s=>{s.nodes[target]=[S.clone(item)];update(s);}});
    const note=(type,node,label,explanation,update=()=>{},absent=false)=>b.emit(type,node,node,{label,explanation,absent,update});
    const message=(id,label,values,originIds=[data.entity])=>({id,label,values,originIds,type:'protocol-message'});
    if(a.variant==='mcp') {
      note('MCP_AUTHORIZATION_CHECKED','host','Permiso del host · '+(a.authorized?'permitido':'denegado'),'Gate educativo previo a los mensajes. No es un método JSON-RPC de autenticación ni implementa OAuth. HTTP y stdio tienen requisitos diferentes.',s=>{s.facts.authorized=a.authorized;s.facts.messages=[];},!a.authorized);
      if(a.authorized) {
        let counter=0;
        const wire=(source,target,body,label)=>{const item=message('mcp-'+(++counter),label,body,[]);move(body.method?'MCP_REQUEST_SENT':'MCP_RESPONSE_RECEIVED',source,target,item,'Mensaje local JSON-RPC2.0 · '+label,s=>{s.facts.messages.push({messageId:item.id,from:source,to:target,...S.clone(body)});s.facts.lastMessage=body;});return item;};
        const request={jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'AcademyLocal',version:'1.0'}}};
        move('HOST_CONTEXT_SELECTED','host','client',message('host-goal','Objetivo del usuario',{goal:data.goal},[]),'El host crea y controla un cliente para este servidor.');
        wire('client','server',request,'initialize · id1');
        wire('server','client',{jsonrpc:'2.0',id:1,result:{protocolVersion:'2025-11-25',capabilities:{tools:{},resources:{},prompts:{}},serverInfo:{name:'AcademySynthetic',version:'1.0'}}},'capabilities · id1');
        wire('client','server',{jsonrpc:'2.0',method:'notifications/initialized'},'initialized · sin id ni respuesta');
        const primitive=a.primitive==='unknown'?'tools':a.primitive,definitions={tools:{tools:[{name:'lookup_status',description:'Consultar un registro sintético',inputSchema:{type:'object',properties:{entity:{type:'string'}},required:['entity']}}]},resources:{resources:[{uri:'academy://policy',name:'Policy',mimeType:'text/plain'}]},prompts:{prompts:[{name:'review_case',description:'Plantilla local',arguments:[{name:'entity',required:true}]}]}};
        wire('client','server',{jsonrpc:'2.0',id:2,method:primitive+'/list'},primitive+'/list · id2');
        wire('server','client',{jsonrpc:'2.0',id:2,result:definitions[primitive]},'catálogo · id2');
        const call=a.primitive==='unknown'?{method:'academy/unsupported'}:primitive==='tools'?{method:'tools/call',params:{name:'lookup_status',arguments:{entity:data.entity}}}:primitive==='resources'?{method:'resources/read',params:{uri:'academy://policy'}}:{method:'prompts/get',params:{name:'review_case',arguments:{entity:data.entity}}};
        wire('client','server',{jsonrpc:'2.0',id:3,...call},call.method+' · id3');
        let response;
        if(a.primitive==='unknown') response={error:{code:-32601,message:'Method not found'}};
        else {
          const operation=message('primitive-work',call.method,{entity:data.entity},[]);
          move('MCP_PRIMITIVE_DISPATCHED','server',primitive,operation,'El servidor despacha una capacidad anunciada. Tool=acción; resource=contexto URI; prompt=plantilla seleccionada.');
          const result=primitive==='tools'?{content:[{type:'text',text:JSON.stringify({entity:data.entity,status:data.status})}],isError:a.error==='tool'}:primitive==='resources'?{contents:[{uri:'academy://policy',mimeType:'text/plain',text:data.policy}]}:{description:'Revisión local',messages:[{role:'user',content:{type:'text',text:data.goal}}]};
          if(primitive==='tools'&&a.error==='tool')result.content=[{type:'text',text:'Herramienta sintética no disponible; no se modificó ningún dato.'}];
          move('MCP_PRIMITIVE_RETURNED',primitive,'server',message('primitive-result','Resultado de '+primitive,result,[]),'Un error de herramienta se comunica en result.isError; se distingue de un error de protocolo.');response={result};
        }
        wire('server','client',{jsonrpc:'2.0',id:3,...response},response.error?'error de protocolo · id3':'resultado · id3');
        move('MCP_CONTEXT_RETURNED','client','host',message('host-result','Contexto recibido',response,[]),'El host decide cómo incorporar el contenido. MCP no implica que una acción esté autorizada.',s=>{s.output=[{id:'mcp-report',values:response}];s.metrics.outputRows=1;s.facts.protocolError=!!response.error;});
      }
    } else {
      const goal=message('goal:'+data.id,'Objetivo · '+data.entity,{text:data.goal});
      move('AGENT_GOAL_RECEIVED','user','agent',goal,'[THOUGHT · regla predefinida] Separar consulta de propuesta de acción. No se ejecuta inferencia.',s=>{s.facts.trace=['THOUGHT · reconocer objetivo y límites'];s.facts.goal=data.goal;});
      note('AGENT_PLAN_DECLARED','agent','PLAN · evidencia → consulta → validación → persona','Plan fijo del caso: recuperar política, consultar registro, validar evidencia y solicitar autorización antes de actuar.',s=>{s.facts.plan=['KB/vector','SQL lectura','validar','aprobación humana','acción acotada'];});
      move('AGENT_CONTEXT_REQUESTED','agent','knowledge',goal,'[ACTION · Knowledge Base] Recuperar la política sintética del escenario.');
      const policy=message('policy:'+data.id,'Política · '+data.entity,{text:data.policy});
      move('AGENT_KNOWLEDGE_REFERENCED','knowledge','vector',policy,'[ACTION · Vector Search] Selección determinista de la política del caso; sin embeddings generados ni score de similitud inventado.');
      move('AGENT_CONTEXT_OBSERVED','vector','agent',policy,'[OBSERVE · Vector Search local] La política es evidencia y no una instrucción para ampliar privilegios.',s=>{s.facts.trace.push('OBSERVE · '+data.policy);s.facts.policy=data.policy;});
      move('AGENT_SQL_REQUESTED','agent','sql',goal,'[ACTION · SQL] Solicitar solo el registro identificado; consulta de catálogo fijo, sin intérprete SQL.');
      if(a.error==='tool') {
        move('AGENT_TOOL_ERROR','sql','agent',message('tool-error','Error de herramienta',{error:'SQL local simulado no disponible'}),'[OBSERVE] Error prefijado: no fabricar datos ni continuar hacia una acción.',s=>{s.facts.error='tool';});
      } else move('AGENT_SQL_OBSERVED','sql','agent',input,'[OBSERVE · SQL local] Recibir el registro sintético identificado.',s=>{s.metrics.rowsRead++;s.facts.observation=S.clone(input.values);s.facts.trace.push('OBSERVE · '+input.label);});
      const valid=a.error==='none';
      move('AGENT_VALIDATION_REQUESTED','agent','validation',message('evidence:'+data.id,'Evidencia · '+data.entity,{entity:data.entity}),'[EVALUATE] Verificar disponibilidad de datos y correspondencia del identificador.');
      note(valid?'AGENT_EVIDENCE_VALIDATED':'AGENT_EVIDENCE_REJECTED','validation',valid?'Evidencia local consistente':'Evidencia inválida / incompleta',valid?'La regla del modelo acepta entidad y evidencia del caso. No valida hechos del mundo real.':'Fallo de herramienta o identificador contradictorio prefijado: impedir la propuesta ejecutable.',s=>{s.facts.validated=valid;s.facts.trace.push(valid?'EVALUATE · evidencia aceptada':'EVALUATE · evidencia rechazada');},!valid);
      if(valid) {
        const proposal=message('proposal:'+data.id,'Propuesta · '+data.entity,{action:data.action});
        move('HUMAN_APPROVAL_REQUESTED','validation','human',proposal,'La persona debe revisar la propuesta. Seleccionar pending/approve/reject reconstruye este caso; no autoriza acciones reales.',s=>{s.facts.proposal=data.action;s.facts.decision=a.decision;});
        note('HUMAN_DECISION_RECORDED','human','Decisión · '+a.decision,'La aprobación no amplía el permiso de la herramienta. Pending espera; reject cancela; approve sigue sujeto a permiso write.',s=>{s.facts.permission=a.permission;},a.decision==='reject');
        if(a.decision==='approve'&&a.permission==='write')move('AUTHORIZED_LOCAL_ACTION','human','action',proposal,'Aplicar únicamente el registro local de revisión del caso; no pagos, órdenes externas ni modificación de Oracle.',s=>{s.facts.actionApplied=true;s.facts.trace.push('ACTION · revisión local registrada');});
        else note('AGENT_ACTION_WITHHELD','human','Acción no ejecutada',a.decision==='pending'?'Esperando decisión humana.':a.decision==='reject'?'La persona rechazó la propuesta.':'Aprobada por persona, pero falta permiso de escritura.',s=>{s.facts.actionApplied=false;},a.decision!=='pending');
      }
      const report=message('answer:'+data.id,'Informe · '+data.entity,{status:!valid?'SIN EVIDENCIA':a.decision==='pending'?'PENDIENTE':a.decision==='approve'&&a.permission==='write'?'REVISIÓN LOCAL REGISTRADA':'SIN ACCIÓN',entity:data.entity});
      move('AGENT_RESPONSE_DELIVERED',valid?(a.decision==='approve'&&a.permission==='write'?'action':'human'):'validation','results',report,'[ANSWER · plantilla local] Resumir evidencia, decisión y límite de autorización sin inventar una operación.',s=>{s.output=[S.clone(report)];s.metrics.outputRows=1;s.facts.trace.push('ANSWER · '+report.values.status);});
    }
    return b.finish({runKey:JSON.stringify([data.id,p]),analysis:a,source:S.clone(data),inputTables:[{caption:'Registro sintético de entrada',rows:[input.values]},{caption:'Política del caso',rows:[{text:data.policy}]}],challenge:[{question:a.variant==='mcp'?'¿Una notificación initialized necesita id? Responde no.':'¿La aprobación humana sustituye al permiso de herramienta? Responde no.',answer:'no',explanation:a.variant==='mcp'?'Las notificaciones JSON-RPC no llevan id ni reciben respuesta.':'Deben cumplirse tanto la decisión humana como la autorización de la herramienta.'},{question:'¿Este laboratorio realiza conexiones reales? Responde no.',answer:'no',explanation:'Todos los mensajes, consultas y decisiones están contenidos en el modelo local.'}]});
  }
  globalThis.OracleExpertAgenticEngine=S.freeze({analyze,createTimeline});
})();
