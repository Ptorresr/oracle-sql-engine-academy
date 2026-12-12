(() => {
  'use strict';const S=globalThis.OracleSqlSemanticCore;
  const graph=(id,label,purpose,start,target,vertices,edges)=>({id,label,purpose,start,target,vertices:vertices.map(([id,name,kind])=>({id,label:name,kind})),edges:edges.map(([source,target,relation,weight],i)=>({id:'E'+(i+1),source,target,relation,weight}))});
  globalThis.oracleExpertGraphDatasets=S.freeze([
    graph('graph-fraud','Fraude · conexiones circulares','Revisar rutas declaradas y relaciones entre cuentas sintéticas; una coincidencia no prueba fraude.','A1','A4',[
      ['A1','Cuenta inicial','account'],['A2','Intermediaria','account'],['A3','Comercio','merchant'],['A4','Destino','account'],['A5','Cuenta lateral','account'],['A6','Dispositivo','device']
    ],[['A1','A2','TRANSFER',1200],['A2','A4','TRANSFER',1100],['A4','A1','TRANSFER',900],['A1','A3','TRANSFER',200],['A3','A4','TRANSFER',150],['A2','A5','TRANSFER',80],['A6','A1','USES',1],['A6','A4','USES',1]]),
    graph('graph-aml','AML · trazabilidad educativa','Explorar cadenas de transferencias sintéticas con umbral visible; no clasificar lavado real.','A1','A6',[
      ['A1','Origen','account'],['A2','Pasarela','account'],['A3','Sucursal','account'],['A4','Intermediario','account'],['A5','Destino local','account'],['A6','Destino final','account']
    ],[['A1','A2','TRANSFER',2000],['A1','A3','TRANSFER',1400],['A2','A4','TRANSFER',1900],['A3','A4','TRANSFER',1200],['A4','A6','TRANSFER',1800],['A2','A5','TRANSFER',100],['A5','A6','TRANSFER',100]]),
    graph('graph-customers','Clientes · relaciones empresariales','Recorrer relaciones de clientes, responsables y organizaciones con dirección explícita.','A1','A5',[
      ['A1','Cliente Norte','customer'],['A2','Contacto comercial','person'],['A3','Organización','company'],['A4','Responsable','person'],['A5','Cliente Sur','customer'],['A6','Proveedor','company']
    ],[['A1','A2','RELATED',1],['A2','A3','RELATED',1],['A3','A5','RELATED',1],['A1','A4','RELATED',1],['A4','A5','RELATED',1],['A6','A3','RELATED',1]]),
    graph('graph-recommendations','Recomendaciones · relaciones compartidas','Relacionar personas y productos mediante aristas sintéticas sin inferir gustos con un modelo real.','A1','A6',[
      ['A1','Cliente','customer'],['A2','Calzado','product'],['A3','Corredor B','customer'],['A4','Mochila','product'],['A5','Marca','brand'],['A6','Calcetines','product']
    ],[['A1','A2','RELATED',1],['A2','A3','RELATED',1],['A3','A6','RELATED',1],['A1','A4','RELATED',1],['A4','A5','RELATED',1],['A5','A6','RELATED',1],['A2','A5','RELATED',1]])
  ]);
})();
