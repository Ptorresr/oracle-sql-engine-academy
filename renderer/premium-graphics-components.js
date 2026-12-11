(() => {
  "use strict";
  const base=globalThis.OraclePremiumGraphics;
  if(!base||base.metalModule)return;
  const escape=value=>String(value??"NULL").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const colors=Object.freeze({available:'#67e8f9',transit:'#ffc857',received:'#3ee6a0',absent:'#ff7a90',idle:'#8298aa'});
  function metalModule(id,{x=0,y=0,w=220,h=160}={}){
    return `<g class="premium-metal-module" filter="url(#${id}-shadow)"><ellipse cx="${x+w/2}" cy="${y+h+13}" rx="${w*.62}" ry="16" fill="#010613" opacity=".85"/><path d="M${x} ${y}l28-28h${w}l-28 28Z" fill="url(#${id}-top)" stroke="#a3c4d8"/><path d="M${x+w} ${y}l28-28v${h}l-28 28Z" fill="url(#${id}-metal)" stroke="#507894"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#${id}-metal)" stroke="#a3c4d8"/><rect x="${x+8}" y="${y+9}" width="${w-16}" height="${h-18}" rx="4" fill="url(#${id}-panel)" stroke="#061122" stroke-width="3"/><rect x="${x+14}" y="${y+16}" width="${w-28}" height="${h-32}" fill="url(#${id}-pcb)"/><path class="premium-module-rim" d="M${x+9} ${y+25}V${y+h-10}H${x+w-10}" fill="none" stroke="#65ddf1" stroke-opacity=".5"/><path d="M${x+8} ${y+5}H${x+w-8}" stroke="#efffff" stroke-opacity=".75"/>${Array.from({length:Math.floor((h-18)/18)},(_,i)=>`<path d="M${x+w+6} ${y+14+i*18}l16-16" stroke="#2d6382" stroke-width="3"/>`).join('')}${[[x+5,y+5],[x+w-5,y+5],[x+5,y+h-5],[x+w-5,y+h-5]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.5" fill="#c5dae7"/><path d="M${a-1.5} ${b}h3" stroke="#19344a"/>`).join('')}</g>`;
  }
  function card(object,color=colors.transit,className='premium-packet'){
    const received=color===colors.received,absent=color===colors.absent;
    const full=String(object.label||object.id),parts=full.split(/[+/|]/).map(s=>s.trim()).filter(Boolean),lines=(parts.length>1?parts.slice(0,3):[full]).map(s=>s.length>12?s.slice(0,2)+'…'+s.slice(-7):s);
    const text=lines.map((line,i)=>`<text x="-3" y="${lines.length===1?6:lines.length===2?2+i*6:0+i*4.6}" fill="#fff" text-anchor="middle" font-size="${lines.length===1?6.5:4.5}" font-weight="800" ${line.length>6?'textLength="24" lengthAdjust="spacingAndGlyphs"':''}>${escape(line)}</text>`).join('');
    return `<g class="${escape(className)}" data-object-id="${escape(object.id)}" data-object-type="${escape(object.type||'data-row')}" data-row-ids="${escape((object.rowIds||[]).join(','))}" data-block-ids="${escape((object.blockIds||[]).join(','))}" style="--packet-color:${color}" role="img" aria-label="${escape(object.label||object.id)}"><title>${escape(object.label||object.id)}</title><path d="M-18-5L-12-12H18L12-5Z" fill="${received?'#b8ffdc':absent?'#ffb2c2':'#ffe7a6'}" stroke="${color}"/><path d="M12-5L18-12V6L12 13Z" fill="${received?'#034f45':absent?'#4f2134':'#63400f'}" stroke="${color}"/><rect x="-18" y="-5" width="30" height="18" rx="2" fill="${received?'#08795b':absent?'#843747':'#a76913'}" stroke="${color}" stroke-width="1.3"/><path d="M-14-1H7M-14 9H7" stroke="${color}" stroke-opacity=".4"/>${text}</g>`;
  }
  function premiumTable(id,n){
    const {x,y,w=280,h=210}=n;
    return `<g transform="translate(${x} ${y}) scale(${w/340} ${h/255})"><image href="assets/illustrations/nested-table-premium-v1.png" width="340" height="255"/><rect x="33" y="105" width="214" height="82" rx="5" fill="#020c19" stroke="#557991"/><text x="43" y="117" class="premium-micro">${escape(n.column||'ID · CLAVE')}</text></g>`;
  }
  const memoryCell=(id,x,y,w=190)=>`<use href="#${id}-memory-slot" x="${x}" y="${y}" width="${w}" height="44"/>`;
  const premiumDatafile=(id,n)=>`<use href="#${id}-datafile" x="${n.x}" y="${n.y}" width="${n.w||200}" height="${n.h||300}"/>`;
  // Calibrated from the approved asset placement (12,190,260,390) and port (240,340).
  // Letterboxing follows the SVG symbol's 280×420 viewBox exactly.
  function datafilePort({x,y,w=200,h=300}){const scale=Math.min(w/280,h/420),width=280*scale,height=420*scale;return Object.freeze({x:x+(w-width)/2+width*57/65,y:y+(h-height)/2+height*5/13});}
  // Additive extension: every previously approved primitive remains the same function.
  globalThis.OraclePremiumGraphics=Object.freeze({...base,escape,colors,metalModule,premiumTable,dataCard:card,memoryCell,premiumDatafile,datafilePort,
    memoryModule:metalModule,sqlEngine:metalModule,nestedLoopsEngine:metalModule,hashEngine:metalModule,
    hashTable:metalModule,hashBucket:memoryCell,sortEngine:metalModule,mergeEngine:metalModule,
    comparisonUnit:metalModule,bTreeNode:metalModule,tempStorage:premiumDatafile,resultsRack:metalModule});
})();
