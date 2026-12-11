(() => {
  'use strict';
  const C=globalThis.OraclePremiumConceptGraphics;
  if(!C||globalThis.OraclePremiumVisualUnification)return;
  document.body.classList.add('academy-premium-surfaces');
  const protectedScene='#bufferCacheLab,#nested-loops-join,#hash-join-premium';
  const surfaceSelector='#reto>.panel,#ai>.panel,#simulador .split>div,.workspace-panels>[role=tabpanel],#sqlIntelligenceLab .intelligence-panel,.card,.case,.module-card,.dashboard-guide,.dashboard-progress,.workspace-panel,.hash-view,.hash-inspector,.hash-inspector-grid>div,.hash-context,.comparison-card,.comparison-views>section,.comparison-inspector,.comparison-inspector-grid>div,.comparison-whatif,.intelligence-tabs,.intelligence-topline,.cardinality-list>article,.diagnostic-record,.ai-learning-grid>div,.ai-perspectives>section,.ai-learning-questions>section,.ai-whatif,.ai-tutor,.ai-lab-tabs>button,.architecture-gallery>button,.architecture-flow-step,.architecture-side-panel,.architecture-builder,.architecture-validation,.architecture-security,.architecture-learning,.architecture-what-if,.architecture-guide,.challenge-brief,.challenge-dashboard,.challenge-builder,.challenge-feedback,.performance-chapter-header,.performance-diagnostics-bridge,.premium-tour-card';
  function surfaces(){
    for(const n of document.querySelectorAll(surfaceSelector)){
      if(n.dataset.premiumSurface||n.closest(protectedScene))continue;
      n.classList.add('academy-surface');n.dataset.premiumSurface='true';
      const h=n.querySelector(':scope>h3,:scope>h2');
      if(h&&h.firstChild?.nodeType===3)h.firstChild.nodeValue=h.firstChild.nodeValue.replace(/^[✨🔍🧩🧪💬↻▦≡◈\s]+/u,'');
      if(n.matches('.card,.module-card')&&!n.querySelector('svg,.concept-scene')){
        const kind=/Vector|vecin/i.test(n.textContent)?'vector':/plan|operador/i.test(n.textContent)?'plan':/memoria|PGA|bloque/i.test(n.textContent)?'memory':/comprueba|reto/i.test(n.textContent)?'quiz':/JOIN|relación/i.test(n.textContent)?'join':'sql';
        n.insertAdjacentHTML('afterbegin',C.emblem(kind));
      }
    }
    for(const chapter of globalThis.oracleAcademyRunbook?.chapters||[]){
      const n=document.getElementById(chapter.id);
      if(!n)continue;
      if(!n.classList.contains('academy-chapter'))n.classList.add('academy-chapter');
      if(n.dataset.premiumChapter!==String(chapter.order))n.dataset.premiumChapter=String(chapter.order);
    }
  }
  const conceptFigure=(title,stages,caption)=>`<figure class="concept-figure"><div class="concept-wide-scene" tabindex="0" role="region" aria-label="${C.escape(title)}; flechas para desplazar">${C.diagram(title,stages,caption)}</div><figcaption>${C.escape(caption||'Representación conceptual; no es una secuencia de eventos físicos.')}</figcaption></figure>`;
  const anatomy=document.querySelector('#que .panel');
  if(anatomy){anatomy.classList.add('academy-surface');anatomy.dataset.visualRedesign='join-anatomy';anatomy.querySelector('h3').textContent='La anatomía de una unión · filas y procedencia';anatomy.querySelector('svg')?.replaceWith(document.createRange().createContextualFragment(conceptFigure('CLIENTES + PEDIDOS → RESULTADO',[{label:'CLIENTES',lines:['1 · Ana','2 · Luis']},{label:'ON · CLIENTE_ID',lines:['Ana ↔ 101','Luis ↔ 103'],state:'received'},{label:'RESULTADO',lines:['Ana · 101','Luis · 103'],state:'received'}],'Ejemplo conceptual existente · correspondencia por cliente_id.')));}
  const cases=[...document.querySelectorAll('#cases .case')];
  cases.forEach((n,i)=>{n.dataset.visualRedesign=`business-case-${i+1}`;const titles=['Clientes sin compras','Conciliación de fuentes','Empleado y supervisor'],stages=[
    [{label:'CLIENTES / PEDIDOS',lines:['Cliente a la izquierda','Compra opcional']},{label:'LEFT JOIN + IS NULL',lines:['Conserva clientes','Filtra sin pedido'],state:'transit'},{label:'RESULTADO',lines:['Cliente sin compra','PEDIDO · NULL'],state:'absent'}],
    [{label:'AMBAS FUENTES',lines:['CLIENTES','PEDIDOS']},{label:'FULL OUTER JOIN',lines:['Conserva ambas partes','Comparar diferencias'],state:'transit'},{label:'SIN PAREJA',lines:['Cliente o pedido','Otra parte · NULL'],state:'absent'}],
    [{label:'EMPLEADOS · e',lines:['empleado_id','jefe_id']},{label:'e.JEFE_ID = j.ID',lines:['Dos alias','LEFT JOIN'],state:'transit'},{label:'EMPLEADOS · j',lines:['Supervisor o NULL'],state:'received'}]
  ];n.querySelector('svg.diagram')?.replaceWith(document.createRange().createContextualFragment(conceptFigure(titles[i],stages[i],'Relación lógica de la consulta del caso; resultado esperado conservado.')));});
  const methodCards=[...document.querySelectorAll('#dba .grid>.card')];
  const methodLabels=['Nested Loops · búsqueda por fila externa','Hash Join · Build y Probe','Sort Merge · entradas ordenadas'];
  const methodStages=[
    [{label:'ENTRADA EXTERNA',lines:['Fila externa','Clave de relación']},{label:'ACCESO INTERNO',lines:['Busca coincidencias','Índice si corresponde'],state:'transit'},{label:'RESULTADO',lines:['Pares que cumplen ON'],state:'received'}],
    [{label:'HASH BUILD',lines:['Entrada Build','Estructura por clave']},{label:'HASH PROBE',lines:['Consulta con otra entrada','Comprueba claves'],state:'transit'},{label:'RESULTADO',lines:['Coincidencias'],state:'received'}],
    [{label:'ENTRADAS',lines:['Orden A','Orden B']},{label:'MERGE',lines:['Recorre claves ordenadas','Conserva multiplicidad'],state:'transit'},{label:'RESULTADO',lines:['Pares coincidentes'],state:'received'}]
  ];
  methodCards.forEach((n,i)=>{n.classList.add('premium-method-card');n.dataset.visualRedesign=`method-${i}`;n.querySelector('h3').textContent=methodLabels[i];n.querySelector('svg')?.replaceWith(document.createRange().createContextualFragment(conceptFigure(methodLabels[i],methodStages[i],'Esquema conceptual; rendimiento condicionado a datos, estadísticas y acceso.')));const a=document.createElement('a');a.className='concept-method-link';a.href=['#nested-loops-join','#hash-join-premium','#sort-merge-join'][i];a.textContent='Explorar el método en el laboratorio →';n.append(a);});
  document.querySelector('#dba .grid')?.classList.add('premium-method-grid');
  const vector=document.getElementById('vectorSvg');
  if(vector){vector.classList.add('premium-vector-plane');vector.insertAdjacentHTML('afterbegin','<defs><linearGradient id="academy-vector-panel" x2="1" y2="1"><stop stop-color="#183b55"/><stop offset=".4" stop-color="#071d32"/><stop offset="1" stop-color="#04101f"/></linearGradient><pattern id="academy-vector-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#3a7995" stroke-opacity=".24" stroke-width=".7"/></pattern></defs>');const r=vector.querySelector('rect');r.setAttribute('fill','url(#academy-vector-panel)');r.setAttribute('stroke','#7fa6bb');r.setAttribute('stroke-width','3');r.insertAdjacentHTML('afterend','<rect x="34" y="24" width="542" height="237" rx="7" fill="url(#academy-vector-grid)" pointer-events="none"/><path d="M30 20l10-10h550l-10 10M580 20l10-10v245l-10 10" fill="#284c62" stroke="#93b8cb" pointer-events="none"/>');}
  const guide=document.querySelector('.guide-orbit');if(guide){guide.innerHTML=C.emblem('join');guide.classList.add('premium-guide-emblem');}
  globalThis.OracleArchitectureExplorer?.refresh?.();globalThis.OracleArchitectureChallenges?.refresh?.();
  surfaces();
  let pending=false;
  const observer=new MutationObserver(records=>{if(pending||!records.some(r=>r.addedNodes.length&&r.target instanceof Element&&!r.target.closest('svg,.premium-stage,.nl-stage,.hj-stage,.concept-scene,.premium-tree-stage,.premium-inspector,.performance-inspector,.buffer-state-status')))return;pending=true;queueMicrotask(()=>{pending=false;surfaces();});});
  observer.observe(document.querySelector('.main'),{childList:true,subtree:true});
  const refresh=()=>surfaces();
  for(const type of ['academy:intelligence-ready','academy:architecture-ready','academy:architecture-challenges-ready','academy:performance-ready'])window.addEventListener(type,refresh);
  globalThis.OraclePremiumVisualUnification=Object.freeze({refresh,protectedScene});
})();
