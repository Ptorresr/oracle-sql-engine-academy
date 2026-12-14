(() => {
  'use strict';const S=globalThis.OracleSqlSemanticCore;
  globalThis.oracleExpertSpatialDatasets=S.freeze([
    ['spatial-logistics','Logística · rutas locales',[5,5],'Consultar entregas próximas e intersecciones con una zona de servicio sintética.'],
    ['spatial-branches','Sucursales · proximidad',[4,4],'Encontrar sucursales cercanas y distinguir proximidad de pertenencia a una cobertura.'],
    ['spatial-coverage','Cobertura · áreas de servicio',[6,5],'Revisar puntos dentro de áreas y líneas que tocan o atraviesan límites.']
  ].map(([id,label,query,purpose])=>({id,label,query,purpose,coordinateSystem:'Cartesiano local2D,SRIDNULL,unidades sintéticas; no longitud/latitud ni mapa geográfico real.',points:[[1,1],[4,5],[7,7],[3,5],[8,2],[5,8],[6,4]].map(([x,y],i)=>({id:'P'+(i+1),label:'Punto '+(i+1),kind:'point',coordinates:[x,y]})),lines:[{id:'L1',label:'Ruta de servicio',kind:'line',coordinates:[[0,0],[4,4],[10,7]]},{id:'L2',label:'Ruta exterior',kind:'line',coordinates:[[0,9],[1,10]]},{id:'L3',label:'Contacto con borde',kind:'line',coordinates:[[0,2],[2,2]]}],polygons:[{id:'Z1',label:'Zona principal',kind:'rectangle',bounds:[2,2,7,7]},{id:'Z2',label:'Zona secundaria',kind:'rectangle',bounds:[6,1,9,4]}]})));
})();
