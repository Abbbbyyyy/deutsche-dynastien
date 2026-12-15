'use strict';
const pageTrail=[];
const scrollSections=['timeScroll','indexScroll','mapProfile','dynastyRows'];
const transitions=new Set(['focus','refocus','mapAt','chapterMap','eventYear','officeTable','view','indexTo','toSuccession','dateInAtlas','goEpoch','enterStory','showDynastyFamily','focusAlliance','jumpTerm']);
function rememberPage(action,value){
 if(!transitions.has(action)||action==='view'&&state.view===value&&!currentProfile)return;
 const scroll=Object.fromEntries(scrollSections.filter(id=>el(id)).map(id=>[id,el(id).scrollTop]));
 const bio=currentProfile&&profile.open?currentProfile:'';
 const chapter=panel.open&&panel.classList.contains('chapter-panel')?lastChapter:-1;
 let title=chapter>=0?chapters[chapter].title:bio?compactName(bio)+'的档案':state.view==='map'?state.year+' 年地图':state.view==='tree'?treeModes[state.mode][1]:views[state.view][1];
 const record={state:{...state},scroll,bio,reading:bio&&profile.classList.contains('reading'),bioScroll:profile.scrollTop,profiles:profileHistory.slice(),title,chapter,immersive:document.body.classList.contains('immersive'),trail:treeTrail.slice()};
 pageTrail.push(record);if(pageTrail.length>30)pageTrail.shift()
}
function returnButton(){
 const last=pageTrail.at(-1);if(!last)return '';
 return iconBtn('back','返回'+esc(last.title),'previousPage','','previous-page')
}
actions.previousPage=()=>{
 const item=pageTrail.pop();if(!item)return;
 state={...item.state};treeTrail.splice(0,treeTrail.length,...item.trail);
 document.body.classList.toggle('immersive',item.immersive);render();
 if(item.bio){profileHistory=item.profiles;openPerson(item.bio,true);profileHistory=item.profiles;if(item.reading)setReading(true);refreshBioBack()}
 if(item.chapter>=0)actions.chapter(item.chapter);
 requestAnimationFrame(()=>{
  for(const [id,y] of Object.entries(item.scroll))if(el(id))el(id).scrollTop=y;
  if(item.bio)profile.scrollTop=item.bioScroll;
 });writeHash()
};
function refreshBioBack(){
 const back=$('.profile-top>.roman',profile);
 if(back&&profileHistory.length)back.outerHTML=`<button data-act="personBack" class="back-link">${ic('back',15)} ${esc(compactName(profileHistory.at(-1)[0]))}</button>`
}
const xvSource='https://www.chateauversailles.fr/decouvrir/histoire/grands-personnages/louis-xv';
const frenchPeer={q:'LouisXV',k:'west',a:1715,b:1774,title:'法国与纳瓦拉国王',n:'路易十五',l:'Louis XV',external:true};
function leadingTerm(p){
 const terms=mergedOffice[p.show?.[0]];
 return terms?.find(t=>t.q===p.id&&t.parts.some(sub=>sub.i===p.t.indexOf(p.show)))||null
}
function contemporaries(p){
 const base=leadingTerm(p);
 if(!base)return '';
 const priorities=['Q131706','LouisXV','Q36450','Q33550','Q151075','Q76555','Q130805','Q9439','Q2677'];
 const priority=t=>priorities.includes(t.q)?priorities.indexOf(t.q):15+(P[t.q]?.king?0:50)+(P[t.q]?.main?0:5)+(['hr','pr','ger','aus','uk','rus','west','se'].includes(t.k)?0:4);
 const seen=new Set([p.id]),areas=new Set([base.k]);
 const terms=Object.values(mergedOffice).flat().concat(frenchPeer)
 .filter(t=>t.k!==base.k&&!t.deputy&&t.a<=base.b&&t.b>=base.a&&t.q!==p.id&&!cabinets.includes(t.k))
 .sort((a,b)=>priority(a)-priority(b)||Math.min(base.b,b.b)-Math.max(base.a,b.a)-(Math.min(base.b,a.b)-Math.max(base.a,a.a))||yearSort(a,b));
 const list=[];
 for(const t of terms){
  if(seen.has(t.q)||areas.has(t.k))continue;
  if(t.q==='Q131706'&&t.k!=='aus')continue;
  if(t.q==='Q33550'&&t.k!=='pr')continue;
  seen.add(t.q);areas.add(t.k);list.push(t);if(list.length>=7)break
 }
 if(!list.length)return '';
 const items=[base,...list],start=Math.min(...items.map(t=>t.a)),end=Math.max(...items.map(t=>t.b));
 const x=y=>100*(y-start)/Math.max(1,end-start+1);
 const bars=items.map((t,i)=>{
  const text=t.external?t.n:names(t.q),office=t.parts?.length>1?G.places[t.k][0]:t.title;
  const tag=t.external?'a':'button';
  const attrs=t.external?`href="${xvSource}" target="_blank" rel="noopener noreferrer"`:`data-act="profile" data-v="${t.q}"`;
  return `<${tag} ${attrs} class="peer-row ${i?'':'peer-base'}" aria-label="${esc(text)}，${esc(office)}，${when(t.a,t.b)}${t.external?'，凡尔赛宫资料':''}">
   <span><b>${esc(text)} ${t.external?ic('external',12):''}</b><time>${when(t.a,t.b)}</time></span>
   <small>${esc(office)}${t.external?' · 凡尔赛宫':''}</small>
   <span class="comparison-line"><i style="left:${x(t.a)}%;width:${x(t.b+1)-x(t.a)}%"></i><i class="synchronous" style="left:${x(Math.max(t.a,base.a))}%;width:${x(Math.min(t.b,base.b)+1)-x(Math.max(t.a,base.a))}%"></i></span>
   </${tag}>`
 }).join('');
 return `<section id="peers"><h3>同时代人物</h3><p class="muted">以${esc(p.n)}在${esc(G.places[base.k][0])}的任期为准。深色段标出重合年份，同年交接未细分到月份。</p><div class="peer-axis"><span>${start}</span><span>${end}</span></div>${bars}</section>`
}
function bioChronology(p){
 const points=[];
 if(num(p.b))points.push([num(p.b),'出生',p.b]);
 for(const t of p.events||[]){const match=t.match(/^(\d{3,4})\s+(.+)/);if(match)points.push([+match[1],match[2],match[1]])}
 if(!p.events?.length&&p.t)for(const [k,a,,title] of p.t)points.push([a,title+'任期开始',a]);
 if(num(p.d))points.push([num(p.d),'逝世',p.d]);
 if(!points.length)return '';
 points.sort((a,b)=>a[0]-b[0]);
 return `<section id="events"><h3>生平纪事</h3><div class="events">${points.map(([year,text,caption])=>stepEvent(p.id,year+' '+text).replace('>'+year+'<','>'+esc(caption)+'<')).join('')}</div></section>`
}
function bioMap(p){
 const term=leadingTerm(p);if(!term)return '';
 const options=mapYears.filter(y=>term.a<=y&&y<=term.b&&G.borders[y]?.[term.k]);
 let year=options[0]||Math.floor((term.a+term.b)/2);
 if(year<718||year>1945)return '';
 const snap=options[0]||snapshotFor(year,term.k);
 const k=term.k;const layer=G.borders[snap]||{};
 const [,,cx,cy]=centerOf(k,year);
 const x=Number.isFinite(cx)?cx:55,y=Number.isFinite(cy)?cy:70;
 const vx=x-510,vy=y-240;
 const svg=`<svg aria-hidden="true" viewBox="${vx} ${vy} 1020 480" preserveAspectRatio="xMidYMid slice"><path fill="#e8dec4" stroke="#a69978" d="${G.land}"/>
 ${Object.keys(layer).sort((a,b)=>(a===k)-(b===k)).map(key=>`<path fill-rule="evenodd" d="${layer[key]}" fill="${key===k?'#934634':areaPaint(key)[0]}" fill-opacity="${key===k?.9:.52}" stroke="${areaPaint(key)[1]}" stroke-width="1.6"/>`).join('')}
 <path fill="none" stroke="#688290" stroke-width="1.3" opacity=".78" d="${G.rivers}"/>
 <circle fill="#641f2b" stroke="#fffaf0" stroke-width="5" r="11" cx="${cx}" cy="${cy}"/></svg>`;
 const text=snap?`参考疆界 ${captionYear(snap)} 年`:'仅标政治中心';
 return `<section id="bioAtlas"><h3>任期地图</h3><button class="plate-map" data-act="dateInAtlas" data-v="${year}/${k}/${snap||0}">${svg}<span><strong>${year} 年 · ${esc(country(k,year))}</strong><small>${text} ${ic('arrow',15)}</small></span></button><p class="muted">${esc(boundaryNote(year,snap))}${!layer[k]?'本截面未单独绘出这一政体的疆界。':''}</p></section>`
}
actions.dateInAtlas=v=>{
 const [y,k,sheet]=v.split('/');
 Object.assign(state,{view:'map',q:currentProfile||state.q,ep:mapEpoch(+y,k),year:+y,region:k,snapYear:+y,sheet:+sheet||0,pair:0,cut:50,diff:''});
 document.body.classList.remove('immersive');render()
};
function archiveHeading(p){
 const q=p.id,isFull=!!plates[q],latin=p.l||p.e;
 const herald=heralds[p.h]?`<a class="bio-shield" href="${houseUrl(p.h)}" target="_blank" rel="noopener noreferrer" title="${esc(heralds[p.h][0])}">${familyMark(p.h)}</a>`:'';
 const term=leadingTerm(p);
 const title=term?`<div class="life-office"><strong>${esc(term.parts.length===1?term.title:G.places[term.k][0])}</strong><span>${when(term.a,term.b)}</span></div>`:'';
 const family=esc(p.h?p.h+(/贵族|家族/.test(p.h)?'':'家族'):label(q));
 const card=`<div class="personal">${detailImage(q)}<div><div class="caption">${family}</div><h1>${esc(p.n)}</h1><p lang="de">${esc(latin)}</p><span class="lifespan digits">${life(q)}</span></div></div>`;
 const portrait=`<figure class="biography-plate ${isFull?'':'small-plate'}"><button data-act="artView" data-v="${q}" aria-label="查看图像与出处" ${C[q]?'':'disabled'}>${studyImage(q)}</button>${C[q]?`<figcaption>${esc(C[q][1]||'作者未详')} · ${esc(C[q][2])}</figcaption>`:'<figcaption>暂无可靠肖像</figcaption>'}</figure>`;
 const full=`<div class="biography-lead">${portrait}<div class="biography-copy"><div class="crest-heading">${herald}<span>${family}</span></div><h1>${esc(p.n)}</h1><p class="original-name" lang="de">${esc(latin)}</p><div class="bio-years">${life(q)}</div>${ornament}${title}</div></div>`;
 return {card,full}
}
function readingButton(){
 const reading=profile.classList.contains('reading'),name=reading?'收起传记':'展开传记';
 return `<button type="button" class="read-toggle" aria-label="${name}" title="${name}" data-act="reading">${ic(reading?'shrink':'book',17)}<span>${reading?'快速档案':'完整传记'}</span></button>`
}
function resetArchive(){
 document.body.classList.remove('with-archive','reading-page');profile.classList.remove('reading');
 for(const area of [stage,el('head'),el('era')])area.inert=false;
 for(const n of $$('.examined')){n.classList.remove('examined');n.removeAttribute('aria-current')}
}
function showArchive(q){
 closeTracks();
 if(!profile.open){
  resetArchive();
  if(state.view==='tree')profile.show();else profile.showModal();
 }
 const reading=profile.classList.contains('reading');
 document.body.classList.toggle('with-archive',state.view==='tree'&&!reading);
 document.body.classList.toggle('reading-page',reading);
 for(const area of [stage,el('head'),el('era')])area.inert=reading;
 for(const n of $$('.node-main',stage))n.classList.toggle('examined',n.dataset.hover===q);
 profile.setAttribute('aria-label',(reading?'完整传记 · ':'快速档案 · ')+P[q].n);
 const selected=$('.node-main.examined',stage);
 if(selected)selected.setAttribute('aria-current','true');
 for(const n of $$('.node-main[aria-current]',stage))if(n!==selected)n.removeAttribute('aria-current');
}
function setReading(reading){
 if(!currentProfile||!profile.open)return;
 const existing=profile.classList.contains('reading');
 if(reading===existing)return;
 profile.classList.toggle('reading',reading);
 const q=currentProfile,y=profile.scrollTop;
 if(reading)profile.dataset.quickScroll=y;
 openPerson(q,true);
 if(!reading)profile.scrollTop=Number(profile.dataset.quickScroll||0);
 $('.read-toggle',profile)?.focus({preventScroll:true});
 writeHash();
}
actions.reading=()=>setReading(!profile.classList.contains('reading'));
actions.bioScroll=id=>{
 const section=el(id);if(!section)return;
 const gap=$('.profile-top',profile).offsetHeight+(profile.classList.contains('reading')?$('.inside',profile).offsetHeight:0)+9;
 const target=section.getBoundingClientRect().top-profile.getBoundingClientRect().top+profile.scrollTop-gap;
 profile.scrollTo({top:target,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
};
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||!profile.open||panel.open)return;
 if(profile.classList.contains('reading')){event.preventDefault();setReading(false)}
 else if(!profile.matches(':modal')){event.preventDefault();profile.close()}
});
function sheetGrip(){
 return `<button class="sheet-handle" type="button" title="拖动调整档案高度" aria-label="调整档案高度，向上展开或向下收起" data-act="resizeSheet"><i></i></button>`
}
let gripGesture=null,skipGripClick=false;
function sheetSize(large=false){
 document.body.style.setProperty('--sheet-size',large?'min(64dvh,calc(100dvh - var(--bar) - 255px))':'clamp(245px,43dvh,510px)');
}
actions.resizeSheet=()=>{if(!skipGripClick)sheetSize(profile.offsetHeight<innerHeight*.5)};
profile.addEventListener('pointerdown',e=>{
 const handle=e.target.closest('.sheet-handle');
 if(!handle||e.button!==0)return;
 gripGesture={start:e.clientY,height:profile.getBoundingClientRect().height,id:e.pointerId};
 handle.setPointerCapture(e.pointerId)
});
profile.addEventListener('pointermove',e=>{
 const drag=gripGesture;
 if(!drag||e.pointerId!==drag.id)return;
 const size=clamp(drag.height+drag.start-e.clientY,105,Math.max(innerHeight-200,210));
 profile.style.setProperty('--drag-height',size+'px');
});
function endGrip(e){
 const drag=gripGesture;
 if(!drag||e.pointerId!==drag.id)return;
 const dy=e.clientY-drag.start;
 gripGesture=null;profile.style.removeProperty('--drag-height');
 if(e.type==='pointercancel'||Math.abs(dy)<6)return;
 skipGripClick=true;setTimeout(()=>skipGripClick=false,280);
 if(dy>95&&drag.height<innerHeight*.51||dy>drag.height*.45){profile.close();sheetSize(false);return}
 sheetSize(dy<0)
}
profile.addEventListener('pointerup',endGrip);
profile.addEventListener('pointercancel',endGrip);
