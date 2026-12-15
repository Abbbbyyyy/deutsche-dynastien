'use strict';
// Public catalogue lookup. Search by event and place as well as by person.
const publicEvents=Object.entries({...yearDetails,...historicalNotes}).map(([year,description])=>({year:+year,description}));
function eventResults(query){
 const v=clean(query),year=/^\d{3,4}年?$/.test(v)?parseInt(v):0;
 if(!v)return `<div class="study-openers">
  <button data-act="stories">${ic('book',17)} ${chapters.length} 篇历史专题</button>
  <button data-act="atlasLibrary">${ic('map',17)} ${mapYears.length} 幅地图</button>
  <button data-act="relation" data-v="${state.q}">${ic('route',17)} 人物对照</button></div>`;
 const chapterLinks=chapters.map((c,i)=>({...c,i})).filter(c=>c.y===year||!year&&clean(c.title).includes(v)).slice(0,3);
 const dates=year?(year>=718&&year<=1945?[year]:[]):publicEvents.filter(e=>clean(e.description).includes(v)).map(e=>e.year).slice(0,3);
 const officesFound=year?[]:offices.filter(([k,t])=>clean(t).includes(v)||clean(mapSubtitle(k,state.year)).includes(v)).slice(0,3);
 const item=(icon,text,subtitle,act,val)=>`<button class="resource-row" type="button" data-act="${act}" data-v="${esc(val)}">${ic(icon,18)}<span><b>${esc(text)}</b><small>${esc(subtitle)}</small></span>${ic('right',14)}</button>`;
 return dates.map(y=>{
  const exact=mapYears.includes(y)?y:snapshotFor(y,''),synopsis=historicalNotes[y]||yearDetails[y]||'';
  const field=exact?'参考疆界 '+captionYear(exact)+' 年':'仅示政治中心';
  return item('map',y+' 年地图 · '+field,synopsis||'查阅这一年在位的君主与公职','dateInAtlas',y+'//'+exact)
 }).join('')+chapterLinks.map(c=>item('book',c.title,c.y+' 年 · 历史专题','chapter',c.i)).join('')+
 officesFound.map(([k,t])=>item('crown',t+' · '+officeHeading(k),byRegion[k].length+' 段任期 · 点击查看','toSuccession',k+'/')).join('')
}
function updateSearch(v){
 const normalized=v.replace(/^(\d{3,4})年$/,'$1');
 const rows=normalized?searchSet(normalized,65):[K.e0_0,K.g3_0,K.g6_2,K.g9_3,K.p1_2,K.p1_6,K.p1_8,K.w1];
 const group=el('searchResults'),extras=eventResults(v);
 group.innerHTML=extras+(rows.length?`<div class="caption">${v?'人物 · '+rows.length+(rows.length===65?'+':''):'常查人物'}</div>`:'')+rows.map(q=>personLine(q,label(q)+' · '+(P[q].h||P[q].l),'found')).join('')+(rows.length||extras?'':'<p class="empty">未找到相应记录。试试德文原名、家族、事件或年份。</p>');
 el('searchCount').textContent=group.querySelectorAll('button').length+' 条可用结果'
}
function searchOpen(){
 showPanel('检索馆藏',`<div class="inputbox">${ic('search')}<input id="finder" autocomplete="off" placeholder="姓名、王朝、事件或年份" aria-label="检索全部馆藏" aria-controls="searchResults"></div>
 <div class="suggestions">${['腓特烈二世','霍亨索伦','普鲁士','七年战争','1888'].map(t=>`<button data-act="suggest" data-v="${t}">${t}</button>`).join('')}</div><span id="searchCount" class="reader-only" role="status"></span><div id="searchResults"></div>`,'find-panel');
 if(shelf.length||recent.length)$('#searchResults').insertAdjacentHTML('beforebegin',`<div class="find-recents">${shelf.length?actionBtn('saved','我的收藏','indexTo','shelf'):''}${recent.length?actionBtn('clock','最近查看','indexTo','recent'):''}</div>`);
 updateSearch('');const input=el('finder');input.focus();input.oninput=()=>updateSearch(input.value.trim());
 input.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==='Enter'&&input.value.trim()){e.preventDefault();$('#searchResults button')?.click()}
  if(e.key==='ArrowDown'){e.preventDefault();$('#searchResults button')?.focus()}
 };
 el('searchResults').onkeydown=e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();const rows=$$('#searchResults button'),i=rows.indexOf(e.target)+(e.key==='ArrowDown'?1:-1);
  if(i<0)input.focus();else rows[i]?.focus()
 }
}
actions.atlasLibrary=()=>{
 showPanel('历史地图集',`<p class="map-picker-lead">选择存档截面，查询年份与参考疆界将同时切换。</p><div class="map-choice">${mapYears.map(y=>`<button data-act="dateInAtlas" data-v="${y}//${y}"><span>${captionYear(y)}</span><b>${validMaps[y]}</b></button>`).join('')}</div>`,'map-catalog')
};
// A focused branch uses the same records as the atlas. Relationships are
// never added just because two people share a house name.
function graphCollection(q){
 const person=P[q],scope=state.cluster;
 if(scope==='house'&&!person.h)state.cluster='';
 if(!state.cluster)return {ids:all,at:id=>P[id].xy,bounds:ATLAS.bounds};
 const positions=new Map(),levels=new Map();
 if(scope==='kin'){
  const put=(id,level)=>{if(!positions.has(id)){positions.set(id,null);if(!levels.has(level))levels.set(level,[]);levels.get(level).push(id)}};
  put(q,0);
  for(const id of person.p){put(id,-1);for(const gp of P[id].p)put(gp,-2)}
  for(const id of [...person.m,...sibs(q)])put(id,0);
  for(const id of person.ch){put(id,1);for(const gc of P[id].ch)put(gc,2)}
  for(const [level,row] of levels){
   row.sort(byYear);
   if(!level){
    const center=[q,...person.m],others=row.filter(id=>!center.includes(id));
    others.splice(Math.floor(others.length/2),0,...center);row.splice(0,row.length,...others)
   }
   row.forEach((id,i)=>positions.set(id,[(i-(row.length-1)/2)*97,level*132]));
  }
 }else{
  const ids=byDate.filter(k=>P[k].h===person.h).sort((a,b)=>P[a].xy[1]-P[b].xy[1]);
  let last=-Infinity,n=0;
  for(const id of ids){
   const y=P[id].xy[1];if(y-last>37){last=y;levels.set(++n,[])}
   levels.get(n).push(id)
  }
  for(const [level,row] of levels){
   row.sort((a,b)=>P[a].xy[0]-P[b].xy[0]);
   row.forEach((id,i)=>positions.set(id,[(i-(row.length-1)/2)*60,level*76]))
  }
 }
 const xs=[...positions.values()].map(c=>c[0]),ys=[...positions.values()].map(c=>c[1]);
 const axis=a=>[(Math.min(...a)+Math.max(...a))/2,Math.max(...a)-Math.min(...a)+120];
 const [x,w]=axis(xs),[y,h]=axis(ys);
 return {ids:[...positions.keys()],at:id=>positions.get(id),bounds:[x,y,w,h+70]}
}
actions.graphScope=v=>{
 if(!['','kin','house'].includes(v))return;
 state.cluster=v;render();
 $('#treeArea .scope-switch [aria-pressed=true]')?.focus({preventScroll:true})
};
actions.graphPeople=()=>{
 const {ids}=graphCollection(state.q);
 showPanel('图中人物',`<div class="inputbox">${ic('search')}<input id="graphFind" type="search" placeholder=" 在 ${ids.length} 人中查找" aria-label="在图中查找人物"></div><div id="graphMatches"></div>`,'find-panel');
 const field=el('graphFind');
 function filter(){
  const result=searchSet(field.value,60,ids);
  el('graphMatches').innerHTML=result.map(q=>personLine(q,life(q)+' · '+(P[q].h||label(q)),'graphTarget')).join('')||'<p class="empty">当前范围没有匹配人物。</p>'
 }
 field.oninput=filter;field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#graphMatches button')?.click()}};
 filter();field.focus()
};

