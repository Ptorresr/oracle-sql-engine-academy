(() => {
  'use strict';
  const catalog=globalThis.oracleMasterReleaseCatalog;if(!catalog)return;
  const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  for(const m of catalog.active()){
    const section=document.createElement('section');section.id=m.id;section.className='section master-chapter';section.setAttribute('aria-labelledby',`${m.id}-heading`);
    section.innerHTML=`<span class="kicker">CAPÍTULO ${m.order} · MASTER RELEASE</span><h2 id="${m.id}-heading">${e(m.title)}</h2><div class="master-education"><p><strong>¿Qué es?</strong> ${e(m.what)}</p><p><strong>¿Cómo funciona?</strong> ${e(m.how)}</p><p><strong>¿Para qué / cuándo?</strong> ${e(m.why)}</p><p><strong>Límites y relación con Oracle:</strong> ${e(m.limit)}</p></div><nav class="master-variants" aria-label="Laboratorios de ${e(m.title)}">${m.variants.map(v=>`<a class="btn" href="#${v.route}">${e(v.label)}</a>`).join('')}</nav><div data-master-host="${m.id}"><button type="button" class="btn primary" data-master-open="${m.id}">Abrir laboratorio premium</button><p role="status" data-master-loading>Los componentes y el modelo se cargan al abrir el laboratorio.</p></div><details class="master-reference"><summary>Referencias Oracle verificadas y alcance</summary><ul>${m.sources.map(s=>`<li><a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/${s}" target="_blank" rel="noopener">${e(s)}</a></li>`).join('')}</ul><p>Ejemplos sintéticos de un subconjunto de SQL. No se ejecuta SQL ni se reproducen costes del CBO.</p></details>`;
    document.querySelector('.main').append(section);
  }
  globalThis.OracleMasterBootstrap={reorder:()=>{for(const m of catalog.active()){const n=document.getElementById(m.id);if(n)document.querySelector('.main').append(n);}const nav=document.querySelector('.main>.chapter-nav');if(nav)document.querySelector('.main').append(nav);}};
})();
