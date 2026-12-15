'use strict';
// Query years are independent of the dated reference sheets.
function dateControls(){
 return `<div class="date-block"><div class="year-line">
 ${iconBtn('left','上一年','mapStep','-1')}
 <label><span>查询年份</span><input id="yearEntry" type="number" inputmode="numeric" aria-label="查询年份" min="718" max="1945" step="1" value="${state.year}"></label>
 ${iconBtn('right','下一年','mapStep','1')}</div>
 <button id="baseYear" data-act="mapDates" title="选择历史截面"></button></div>
 <div class="year-slider"><button data-act="yearPick" data-v="718">718</button>
 <input aria-label="拖动选择年份" type="range" min="718" max="1945" value="${state.year}" id="yearRange">
 <button data-act="yearPick" data-v="1945">1945</button></div>
 <div class="sheet-picker">${iconBtn('left','上一个疆界截面','sheetStep','-1')}
 <div id="sheetRail" role="group" aria-label="${mapYears.length} 个历史截面，选择年份可切换地图">${mapYears.map(y=>`<button data-act="sheetPick" data-v="${y}" aria-label="${captionYear(y)} 年 · ${validMaps[y]}" title="${validMaps[y]}">${y}</button>`).join('')}</div>
 ${iconBtn('right','下一个疆界截面','sheetStep','1')}</div>
 <div id="mapForm"></div>
 <div id="sheetNote"></div>`
}
function syncDates(y,snap,area,requested){
 const date=el('baseYear'),rail=el('sheetRail'),pick=mapYears.indexOf(snap);
 const preferred=snapshotFor(y,area),other=mapYears.includes(y)&&preferred!==y?(snap===y?preferred:y):0;
 date.innerHTML=`<span>参考疆界 ${ic('down',13)}</span><b>${snap?captionYear(snap):'无底图'}</b>`;
 date.classList.toggle('differs',snap!==y);
 el('cmpToggle').disabled=!snap;
 const previous=el('sheetRail').dataset.sheet;
 if(previous!==String(snap)){
  rail.dataset.sheet=snap;
  const opts=$$('button',rail);
  opts.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===pick));b.tabIndex=i===Math.max(0,pick)?0:-1});
  const active=opts[Math.max(0,pick)];
  rail.scrollLeft=active.offsetLeft+(active.offsetWidth-rail.clientWidth)/2;
  for(const b of $$('[data-act=sheetStep]'))b.disabled=b.dataset.v==='1'?pick>=opts.length-1:pick<=0;
 }
 const count=k=>Object.keys(G.borders[k]||{}).length;
 const note=other?`<button data-act="alternateSheet" data-v="${other}" title="仅切换参考疆界，保留查询年份">${ic('flip',13)} ${snap} 图含 ${count(snap)} 区 · 切换至 ${other} 图（${count(other)} 区）</button>`:'';
 const fallback=requested&&requested!==area&&requested!=='all'?`<span>${esc(country(requested,y))} 在 ${y} 年缺录，已切至${area==='all'?'全部地区':esc(country(area,y))}。</span>`:'';
 el('sheetNote').innerHTML=note+fallback;
}
function mapHistory(area,y,heads){
 const k=({austerr:'aus',hab:'aus',upperhe:'he'})[area]||area;
 const terms=mergedOffice[k];if(!terms?.length)return '';
 const tag=officesWithoutCrown.has(k)?'历任公职':'历代统治者';
 const q=heads.find(([,ts])=>ts.some(t=>t.k===k))?.[0]||terms.find(t=>t.a>=y)?.q||terms.at(-1).q;
 const row=t=>`<button data-act="profile" data-v="${t.q}" class="map-tenure ${t.a<=y&&t.b>=y?'term-now':''}"><time>${when(t.a,t.b)}</time><span>${esc(names(t.q))}${t.deputy?' · 摄政':''}<small>${esc(P[t.q].h||t.title)}</small></span>${ic('right',13)}</button>`;
 return `<details class="map-history"><summary>${tag} · ${uniq(terms.map(t=>t.q)).length} 人</summary><div>${terms.map(row).join('')}</div>
 <button class="text-link" data-act="toSuccession" data-v="${k}/${q}">${ic('layers',15)} 查看${officeHeading(k)} ${ic('right',14)}</button></details>`
}
function yearReading(y){
 const dated=historicalNotes[y]||yearDetails[y],milestone=milestones.find(([a])=>a===y);
 const heading=dated||milestone?'当年纪事':'时代背景';
 const paragraph=dated||milestone?.[1]||commentaryFor(y);
 const concurrent=polities.filter(([a,b])=>y>=a&&y<=b);
 return `<h3>${y} 年 · ${heading}</h3><p>${esc(paragraph)}</p>
 ${y===1786?`<div class="sources succession-refs">${urlLink('https://www.deutsche-biographie.de/pnd118535749.html','《德意志传记》· 腓特烈二世')}${urlLink('https://www.deutsche-biographie.de/pnd11869362X.html','《德意志传记》· 腓特烈·威廉二世')}</div>`:''}
 ${concurrent.length?`<div class="political-key"><span>同年政体</span>${concurrent.map(([, ,n,k])=>`<button data-act="mapPick" data-v="${k}">${esc(n)}</button>`).join('')}</div>`:''}${mapStoryLink(y)}`;
}
function commonUnits(snap,pair){
 if(!snap||!pair||snap===pair)return [];
 return Object.keys(G.borders[snap]||{}).filter(k=>G.borders[pair]?.[k]&&G.places[k])
}
function paintChanges(zone,old,focus,snap,pair,paint){
 const frame=el('mapFrame');
 el('changes')?.remove();
 el('differenceLegend')?.remove();
 for(const overlay of $$('.border-difference'))overlay.remove();
 frame.classList.remove('show-diff');
 if(!pair||!snap)return;
 const common=commonUnits(snap,pair);
 if(!common.includes(state.diff))state.diff='';
 const box=document.createElement('div');box.id='changes';
 const list=common.slice().sort((a,b)=>Number(b===focus)-Number(a===focus));
 box.innerHTML=`<div class="compare-actions">
 ${list.length?selectBox('compareUnit',[['','分屏对照'],...list.map(k=>[k,'差异 · '+country(k,snap)])],state.diff,'切换分屏与同一地区的疆界差异'):'<small>两图无共同分区</small>'}
 ${iconBtn('flip','交换两幅图，查询左图年份','swapSheets')}${iconBtn('focus','分界线居中','recenterCut')}</div>`;
 el('mapForm').after(box);
 const select=el('compareUnit');
 if(!select)return;
 const early=Math.min(snap,pair),late=Math.max(snap,pair);
 const legend=document.createElement('div');legend.id='differenceLegend';
 legend.innerHTML=`<strong>${early} → ${late} · 图面差异</strong>
 <div><span>丧失</span><span>保留</span><span>新增</span></div>
 <small>含制图差异，不能据此确定领土转让。</small>`;
 frame.append(legend);
 function compare(){
  const k=state.diff=select.value;
  for(const overlay of $$('.border-difference'))overlay.remove();
  frame.classList.toggle('show-diff',!!k);legend.hidden=!k;
  $('[data-act=recenterCut]',box).disabled=!!k;el('cutInput').disabled=!!k;
  if(!k)return;
  const before=G.borders[early][k],after=G.borders[late][k];
  // A single full-width overlay, on the query side only. Clip the later
  // boundary with the earlier path so that islands and holes survive.
  zone.insertAdjacentHTML('beforeend',`<g class="border-difference" pointer-events="none" fill-rule="evenodd" opacity=".94">
   <defs><clipPath id="retained"><path d="${before}" clip-rule="evenodd"/></clipPath></defs>
   <path fill="#b95f46" d="${before}"/><path fill="#197574" d="${after}"/>
   <path clip-path="url(#retained)" fill="#e4bf75" d="${after}"/>
   <path fill="none" stroke="#753c2d" stroke-width=".85" stroke-dasharray="3 2" d="${before}"/>
   <path fill="none" stroke="#214949" stroke-width=".85" d="${after}"/></g>`);
 }
 select.onchange=()=>{compare();paint();writeHash()};
 compare()
}

