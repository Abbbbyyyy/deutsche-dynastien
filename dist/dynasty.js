'use strict';
// Combine continuous tenures of the same office, but keep regencies distinct.
const isDeputy=title=>/摄政|代行|代理|临时执政/.test(title.split('（')[0]);
const mergedOffice=Object.fromEntries(jurisdictions.map(k=>{
 const rows=[];
 for(const t of byRegion[k]){
  const deputy=isDeputy(t.title),prev=rows.findLast(x=>x.q===t.q&&x.deputy===deputy&&x.b>=t.a);
  if(prev){prev.b=Math.max(prev.b,t.b);prev.parts.push(t)}
  else rows.push({...t,deputy,parts:[t]});
 }
 return [k,rows]
}));
const offices=jurisdictions.map(k=>[k,G.places[k][0]]);
const officesWithoutCrown=new Set(['wei','naz','rhe','north','bund','reg','cab','ncab','rcab','wcab','gcab','mzn','trr','cln','united']);
function officeHeading(k){return officesWithoutCrown.has(k)?'历任公职':'王位继承线'}
function attachToOffice(k,q){
 const t=mergedOffice[k]?.find(t=>t.q===q)||mergedOffice[k]?.[0];if(!t)return;
 document.body.classList.remove('immersive');saveTree();
 Object.assign(state,{view:'tree',q:t.q,office:k,mode:'succession',ep:epFor(t.q),spouse:'',childStart:0,full:false,seek:t.q});render();
}
actions.toSuccession=v=>attachToOffice(...v.split('/'));
function kinBridge(a,b){
 const q=a.q,v=b.q;if(q===v)return '同一人';
 if(P[q].ch.includes(v))return P[v].s===2?'女儿':'儿子';
 if(P[q].p.includes(v))return P[v].s===2?'母亲':'父亲';
 if(sibs(q).includes(v))return siblingRelation(q,v)+relation(q,v);
 if(P[q].m.includes(v))return '配偶';
 const parent=P[v].p.find(k=>sibs(q).includes(k));
 if(parent)return (P[parent].s===1?'兄弟':'姐妹')+'之'+(P[v].s===1?'子':'女');
 const through=P[v].p.find(k=>P[q].ch.includes(k));
 if(through)return (P[through].s===2?'外':'')+(P[v].s===1?'孙':'孙女');
 if(P[q].p.some(t=>P[v].p.some(u=>sibs(t).includes(u))))return '堂表亲';
 return P[q].h&&P[v].h&&P[q].h!==P[v].h?'家族变更':'核对亲缘';
}
function linkTenure(prev,t,maxEnd){
 if(!prev)return '';
 let text='',style='regular';
 if(t.deputy||prev.deputy){text='摄政或代理记录';style='parallel'}
 else if(t.a<maxEnd||t.a===prev.a&&t.b===prev.b){text='任期交叠';style='parallel'}
 else if(t.a>prev.b+1){text='收录有间隔';style='gap'}
 else if(prev.q===t.q){text='同人异职';style='parallel'}
 else text=kinBridge(prev,t);
 const phrase=t.q===prev.q?'span':'button',close=phrase==='button';
 return `<div class="tenure-tie ${style}"><${phrase} ${close?`data-act="kinBridge" data-v="${prev.q}/${t.q}" title="核对${esc(names(prev.q))}与${esc(names(t.q))}的关系"`:''}>${ic(style==='regular'?'arrowdown':'layers',14)} ${text} ${close?ic('route',14):''}</${phrase}></div>`;
}
actions.kinBridge=v=>routePanel(...v.split('/'),'kin');
actions.focusAlliance=v=>{const [a,b]=v.split('/');setFocus(a,b)};
actions.jumpTerm=v=>{
 const [q,k,a]=v.split('/');
 Object.assign(state,{view:'map',q,year:+a,region:k,sheet:0,ep:mapEpoch(+a,k),pair:0,diff:'',cut:50});render()
};
function successionRows(k){
 const rows=mergedOffice[k],deputies=rows.filter(t=>t.deputy);
 const main=rows.filter(t=>!t.deputy),divided=main.length&&deputies.length;
 const items=divided?main:rows;
 let prev=null,end=-Infinity;
 const rowHTML=(t,i)=>{
  const person=P[t.q],label=esc(person.n),year=when(t.a,t.b);
  const tie=i!==null?linkTenure(prev,t,end):'';
  const part=t.parts.map(u=>`<span>${t.parts.length>1?when(u.a,u.b)+' · ':''}${esc(u.title)}</span>`).join('');
  prev=t;end=Math.max(end,t.b);
  return tie+`<article class="tenure ${t.q===state.q?'tenure-selection':''}" data-ruler="${t.q}">
   <div class="term-stamp"><time>${year}</time><small>${esc(person.h||'家族未录')}</small></div>
   <button class="sovereign" data-act="profile" data-hover="${t.q}" data-v="${t.q}">${med(t.q)}<span><strong>${label}</strong><em lang="de">${esc(person.l)}</em></span></button>
   <div class="term-caption">${part}</div>
   <div class="tenure-tools">${iconBtn('tree','查看'+label+'的家谱','focus',t.q)}${iconBtn('map','查看'+t.a+'年地图','jumpTerm',t.q+'/'+k+'/'+t.a)}</div>
  </article>`
 };
 return `<div class="tenure-list">${items.map(rowHTML).join('')}</div>${divided?`<details class="other-offices"><summary>摄政与代理 · ${deputies.length} 段</summary>${deputies.map(t=>rowHTML(t,null)).join('')}</details>`:''}`
}
const marriageGroups=new Map();
for(const q of byDate)for(const mate of P[q].m){
 const h=P[q].h,n=P[mate].h;
 if(!h||!n||h===n)continue;
 if(!marriageGroups.has(h))marriageGroups.set(h,[]);
 marriageGroups.get(h).push([q,mate]);
}
const houses=[...marriageGroups.keys()].sort((a,b)=>marriageGroups.get(b).length-marriageGroups.get(a).length||a.localeCompare(b,'zh'));
function renderDynasty(){
 const succession=state.mode==='succession',p=P[state.q];
 const fallback=defaultOffice(p),defaultKey=jurisdictions.includes(fallback)?fallback:'pr';
 let key=succession?(jurisdictions.includes(state.office)?state.office:defaultKey):(marriageGroups.has(state.house)?state.house:marriageGroups.has(p.h)?p.h:'霍亨索伦');
 const choices=succession?offices:houses.map(h=>[h,h+' · '+marriageGroups.get(h).length+' 桩']);
 stage.innerHTML=`<div class="tree-bg"><div class="engrave en-left"></div><div class="engrave en-right"></div></div>${treeHeading(treeModes[state.mode][1],succession?'Thronfolge':'Heiratsverbindungen',familyMark(p.h))}
 <div class="dynasty-reader"><div class="dynasty-filters">${selectBox('dynastyChoice',choices,key,succession?'选择地区或职衔':'选择家族')}<span id="otherHouse"></span>
 <div id="dynastyCount"></div></div>
 <p class="dynasty-note">${succession?'按任期起年排序。交接处标出后任与前任的亲缘，点击可核对。共治、争位和资料缺期单列提示。':'按左侧人物生年排列。只显示双方家族均有记录的婚配，婚姻动机须另查史料。'}</p>
 <div id="dynastyRows" tabindex="0" aria-label="${treeModes[state.mode][1]}"></div></div>`;
 const selector=el('dynastyChoice'),rows=el('dynastyRows');
 function fill(){
  key=selector.value;
  if(succession){
   state.office=key;
   const count=uniq(mergedOffice[key].map(t=>t.q)).length;
   el('dynastyCount').innerHTML=`<span>${count} 人 · ${byRegion[key].length} 段头衔</span><button data-act="tracks" class="text-link">${ic('layers',15)} 多轨年表</button>`;
   rows.innerHTML=successionRows(key);
   const target=state.seek;state.seek='';
   if(target)requestAnimationFrame(()=>{
    const node=$$('.tenure',rows).find(el=>el.dataset.ruler===target);if(node)rows.scrollTop=Math.max(0,node.offsetTop-rows.clientHeight*.34);
   })
  }else{
   state.house=key;
   const pairs=marriageGroups.get(key)||[],counts=new Map();
   for(const [,v] of pairs){const n=P[v].h;counts.set(n,(counts.get(n)||0)+1)}
   const options=[['','全部联姻家族'],...[...counts].sort((a,b)=>b[1]-a[1]).map(([n,c])=>[n,n+' · '+c])];
   el('otherHouse').innerHTML=selectBox('marriedWith',options,counts.has(state.partner)?state.partner:'','联姻对象的家族');
   const filter=el('marriedWith');
   const paint=()=>{
    state.partner=filter.value;
    const selected=pairs.filter(([,v])=>!filter.value||P[v].h===filter.value);
    el('dynastyCount').innerHTML=`<span>${selected.length} 桩婚配</span>`;
    const person=q=>`<button class="alliance-person" data-v="${q}" data-act="profile" data-hover="${q}">${med(q)}<span><small>${esc(P[q].h)}</small><b>${esc(P[q].n)}</b><time>${life(q)}</time></span></button>`;
    rows.innerHTML=selected.map(([q,v])=>`<article class="alliance">${person(q)}<button class="marriage-jump" data-act="focusAlliance" data-v="${q}/${v}" title="查看这对夫妇的家谱"><svg width="41" height="20" viewBox="0 0 41 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M0 10H9M32 10H41"/><circle cx="16" cy="10" r="7"/><circle cx="25" cy="10" r="7"/></svg><small>看家谱</small></button>${person(v)}</article>`).join('')||'<p class="empty">未收录可核对的跨家族婚姻。</p>';
    rows.scrollTop=0;writeHash()
   };
   filter.onchange=paint;paint();
  }
  const family=succession?P[mergedOffice[key].find(t=>t.q===state.q)?.q||mergedOffice[key][0].q].h:key;
  $('.family-title .arms',stage)?.remove();
  $('.family-title',stage).insertAdjacentHTML('afterbegin',familyMark(family));
  $('.family-title strong span',stage).textContent=succession?officeHeading(key):'政治联姻';
  rows.scrollTop=0;writeHash()
 }
 selector.onchange=()=>{closeTracks();state.partner='';fill()};fill()
}
