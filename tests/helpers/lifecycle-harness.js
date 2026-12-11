const fs = require('node:fs');
const vm = require('node:vm');

module.exports = function harness(hash = '#buffer-cache-io') {
  const listeners = new Map(), elements = new Map(), frames = new Map(), timers = new Map();
  let sequence = 0, time = 0;
  const listen = (target, type, fn) => { const k = target + ':' + type; if (!listeners.has(k)) listeners.set(k, new Set()); listeners.get(k).add(fn); };
  const emit = (target, event) => { for (const fn of [...(listeners.get(target + ':' + event.type) || [])]) fn(event); };
  class Element {
    constructor(id = '', parent = null) { this.id = id; this.parent = parent; this.dataset = {}; this.attrs = {}; this.value = ''; this.textContent = ''; this.innerHTML = ''; this.disabled = false; this.nodes = new Map(); this.classList = {add(){},remove(){},toggle(){}}; }
    querySelector(s) {
      if (s.startsWith('#')) return element(s.slice(1));
      if (!this.nodes.has(s)) {
        const e = new Element('', this), m = s.match(/\[data-([\w-]+)=["']?([^\]"']+)/);
        if (m) e.dataset[m[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = m[2];
        this.nodes.set(s, e);
      }
      return this.nodes.get(s);
    }
    querySelectorAll() { return []; }
    setAttribute(k,v) { this.attrs[k] = String(v); }
    getAttribute(k) { return this.attrs[k] ?? null; }
    hasAttribute(k) { return k in this.attrs; }
    addEventListener(type,fn) { listen('element:' + this.id,type,fn); }
    dispatchEvent(event) { emit('element:' + this.id,event); }
    append(e) { if (e.id) elements.set(e.id,e); e.parent = this; }
    insertAdjacentHTML() {}
    after() {}
    focus() {}
    scrollIntoView() {}
    contains(e) { return e === this || e.parent && this.contains(e.parent); }
    matches(s) { return s === '#' + this.id || (s.includes('data-action') && this.dataset.action === 'play') || (s.includes('data-architecture-action') && this.dataset.architectureAction === 'play'); }
    closest(s) { if (s === 'button') return this; const m = s.match(/\[data-([\w-]+)/); return m && m[1].replace(/-([a-z])/g,(_,c)=>c.toUpperCase()) in this.dataset ? this : null; }
    click() { const event = {type:'click',target:this}; emit('document',event); for (let n=this;n;n=n.parent) emit('element:'+n.id,event); }
  }
  const element = id => { if (!elements.has(id)) elements.set(id,new Element(id)); return elements.get(id); };
  const reduced = {matches:false,addEventListener:(t,f)=>listen('reduced',t,f)};
  const document = {hidden:false,getElementById:element,querySelector:s=>element(s==='main'?'main':s),querySelectorAll:()=>[],createElement:()=>new Element(),addEventListener:(t,f)=>listen('document',t,f)};
  const c = { document,location:{hash},history:{pushState(_s,_t,h){c.location.hash=h;}},performance:{now:()=>time},matchMedia:()=>reduced,CustomEvent:class{constructor(type,init={}){this.type=type;Object.assign(this,init);}},requestAnimationFrame:fn=>{const id=++sequence;frames.set(id,fn);return id;},cancelAnimationFrame:id=>frames.delete(id),setTimeout:fn=>{const id=++sequence;timers.set(id,fn);return id;},clearTimeout:id=>timers.delete(id),addEventListener:(t,f)=>listen('window',t,f),dispatchEvent:e=>emit('window',e)};
  c.window = c; c.globalThis = c;
  vm.createContext(c);
  const load = path => vm.runInContext(fs.readFileSync(path,'utf8'),c,{filename:path});
  load('ui/playback-lifecycle.js');load('renderer/animated-data-flow-renderer.js');load('ui/premium-timeline-playback.js');
  // Preserve the real scheduler/controller. Only native SVG DOM painting is replaced.
  c.OracleAnimatedDataFlow = {...c.OracleAnimatedDataFlow,mount:()=>({setProgress(){}})};
  c.OraclePresentationMode = {register(config){c.OraclePlaybackLifecycle.register({id:config.id,root:config.root,getState:config.getState,pause:config.actions.pause});},refresh(){},close(){c.OraclePlaybackLifecycle.exitPresentation();}};
  return {c,element,load,frames,timers,listeners,
    navigate(h,type='hashchange'){c.location.hash=h;emit('window',{type});},
    hidden(value){document.hidden=value;emit('document',{type:'visibilitychange'});},
    reduce(value){reduced.matches=value;emit('reduced',{type:'change',matches:value});},
    tick(t){time=t;const batch=[...frames];frames.clear();for(const [,fn]of batch)fn(t);},
    runTimer(){const next=timers.entries().next().value;if(next){timers.delete(next[0]);next[1]();}},
    emit:(type)=>emit('window',{type})
  };
};
