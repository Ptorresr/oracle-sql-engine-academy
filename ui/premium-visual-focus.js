(() => {
  'use strict';
  function remember(root){
    const active=document.activeElement,attributes=['id','data-architecture-node','data-architecture-edge','data-architecture-action','data-architecture-scenario'];
    const identity=active&&root.contains(active)?attributes.map(k=>[k,active.getAttribute(k)]).find(([,v])=>v):null;
    const scrolls=[...root.querySelectorAll('.architecture-canvas')].map(n=>[n.scrollLeft,n.scrollTop]);
    return ()=>{root.querySelectorAll('.architecture-canvas').forEach((n,i)=>{if(scrolls[i]){n.scrollLeft=scrolls[i][0];n.scrollTop=scrolls[i][1];}});if(identity){const target=[...root.querySelectorAll('button,select,input,[tabindex]')].find(n=>n.getAttribute(identity[0])===identity[1]);target?.focus({preventScroll:true});}};
  }
  globalThis.OraclePremiumVisualFocus=Object.freeze({remember});
})();
