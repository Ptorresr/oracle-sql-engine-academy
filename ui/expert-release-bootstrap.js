(() => {
  'use strict';
  const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  for(const m of globalThis.oracleExpertReleaseCatalog?.active()||[]){
    const section=document.createElement('section');section.id=m.id;section.className='section master-chapter expert-chapter';section.setAttribute('aria-labelledby',`${m.id}-heading`);
    section.innerHTML=`<span class="kicker">CAPÍTULO ${m.order} · EXPERT RELEASE</span><h2 id="${m.id}-heading">${e(m.title)}</h2><div class="master-education"><p><strong>¿Qué es?</strong> ${e(m.what)}</p><p><strong>¿Cómo funciona?</strong> ${e(m.how)}</p><p><strong>¿Para qué / cuándo?</strong> ${e(m.why)}</p><p><strong>Límites:</strong> ${e(m.limit)}</p></div><nav class="master-variants" aria-label="Laboratorios de ${e(m.title)}">${m.variants.map(v=>`<a class="btn" href="#${v.route}">${e(v.label)}</a>`).join('')}</nav><div data-expert-host="${m.id}"><button type="button" class="btn primary" data-expert-open="${m.id}">Abrir laboratorio premium</button><p role="status" data-expert-loading>El modelo se carga al abrir este capítulo.</p></div><details class="master-reference"><summary>Referencias técnicas y versión</summary><ul>${m.sources.map(([name,url])=>`<li><a href="${e(url)}" target="_blank" rel="noopener">${e(name)}</a></li>`).join('')}</ul><p>Oracle AI Database 26ai cuando corresponde. Ejemplos revisados contra documentación; sin ejecución real. Comprobar edición, servicio, privilegios y requisitos aplicables antes de usar funciones en una instalación real.</p></details>`;
    document.querySelector('.main').append(section);
  }
  globalThis.OracleExpertBootstrap=Object.freeze({reorder:()=>{for(const m of globalThis.oracleExpertReleaseCatalog.active()){const section=document.getElementById(m.id);if(section)document.querySelector('.main').append(section);}const nav=document.querySelector('.main>.chapter-nav');if(nav)document.querySelector('.main').append(nav);}});
})();
