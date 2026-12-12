(() => {
  'use strict';
  const forms=['unf','1nf','2nf','3nf','bcnf','4nf','5nf','6nf','dknf'];
  const cases=['commercial','university','human-resources','supply','temporal','domains','denormalization','warehouse','duality'];
  const modules=[{id:'data-modeling',context:'expert-normalization',order:23,title:'Data Modeling & Normalization',enabled:true,area:'Data Modeling & Normalization',
    what:'Diseño relacional, dependencias, anomalías y normalización con un núcleo formal acotado.',how:'Diseña, analiza, descompone, valida y genera SQL sobre los nueve casos aprobados.',why:'Elegir estructuras con reglas explícitas y comprender sus compromisos antes de implementar una base de datos.',
    limit:'Las pruebas FD son generales bajo sus premisas; MVD/JD declaradas y verificaciones de datos se identifican por separado. Sin SQL real ni certificación general 5NF/6NF/DKNF.',
    variants:[{id:'studio',route:'normalization-studio',label:'Normalization Visual Studio'},...forms.map(form=>({id:`form:${form}`,route:`normalization-${form}`,label:form==='unf'?'UNF / 0NF':form.toUpperCase(),form})),...cases.map((caseId,i)=>({id:`case:${caseId}`,route:`normalization-case-${i+1}`,label:`Caso ${i+1}`,caseId})),{id:'er',route:'relational-modeling',label:'ER → Relacional',stage:'design'}],
    sources:[['Oracle 26ai · restricciones','https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html'],['Oracle 26ai · JSON Relational Duality','https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/creating-duality-views.html'],['Oracle 26ai · permisos de actualización','https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/annotations-no-update-no-insert-no-delete-allow-disallow-updating-operations.html'],['Cierre, claves, proyección y chase · RPI','https://www.cs.rpi.edu/academics/courses/fall24/csci4380/fall2024/course_notes/normalization.html'],['DKNF · Fagin, 1981','https://s3.us.cloud-object-storage.appdomain.cloud/res-files/500-tods81.pdf']]}];
  const active=()=>modules.filter(m=>m.enabled),find=route=>active().find(m=>m.id===route||m.variants.some(v=>v.route===route));
  globalThis.oracleExpertReleaseCatalog={modules,active,find,version:'expert-1'};
})();
