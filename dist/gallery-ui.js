'use strict';
const rootPage = document.documentElement;
try {
 if (localStorage.getItem('dynasties.theme') === 'night') rootPage.dataset.theme = 'night';
} catch {}
icons.moon = '<path d="M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z"/>';
icons.sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
function themeButton(){
 return rootPage.dataset.theme==='night'
  ? iconBtn('sun','切换日间模式','theme')
  : iconBtn('moon','切换夜间模式','theme');
}
actions.theme=(_,button)=>{
 rootPage.dataset.theme=rootPage.dataset.theme==='night'?'day':'night';
 try {localStorage.setItem('dynasties.theme',rootPage.dataset.theme)} catch {}
 button.outerHTML=themeButton();
 document.querySelector('meta[name=theme-color]').content=rootPage.dataset.theme==='night'?'#142623':'#f6f1e6';
 document.dispatchEvent(new CustomEvent('themechange'));el('head').querySelector('[data-act=theme]').focus({preventScroll:true});
};
function bindKinHighlight(host){
 let current;
 function highlight(button){
  if(button===current&&button)return;
  current=button;
  const id=button?.dataset.hover;
  const relatives=id?new Set([id,...P[id].p,...P[id].m,...P[id].ch]):new Set();
  const world=el('world');
  world.classList.toggle('tracing',!!id);
  for(const node of $$('.tree-node',host)){
   node.classList.toggle('kin-lit',relatives.has($('.node-main',node)?.dataset.hover));
  }
  for(const edge of $$('[data-kin]',world)){
   edge.classList.toggle('kin-lit',edge.dataset.kin.split(' ').includes(id));
  }
 }
 host.addEventListener('pointerover',event=>{
  if(event.pointerType!=='touch'&&!event.buttons&&!ignoreUntilMove)highlight(event.target.closest('.node-main'));
 });
 host.addEventListener('pointerleave',()=>highlight(null));
 host.addEventListener('pointerout',event=>{if(!host.contains(event.relatedTarget)||!event.relatedTarget?.closest?.('.node-main'))highlight(null)});
 host.addEventListener('keydown',ev=>{if(ev.key==='Escape')highlight(null)});
 host.addEventListener('pointerdown',()=>highlight(null));
 host.addEventListener('focusin',event=>{if(event.target.matches(':focus-visible'))highlight(event.target.closest('.node-main'))});
 host.addEventListener('focusout',()=>highlight(null));
}

const jurisdictions=Object.keys(byRegion).filter(k=>k!=='cons');
function defaultOffice(p){
 return p.show?.[0]&&p.show[0]!=='cons'?p.show[0]:(p.relative?.show?.[0]!=='cons'&&p.relative?.show?.[0])||epochs[state.ep][4];
}
