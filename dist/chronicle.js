
const polities=[
 [768,843,'法兰克与加洛林帝国','fr'],[843,962,'东法兰克王国','east'],[962,1806,'神圣罗马帝国','hr'],
 [1525,1701,'普鲁士公国','du'],[1618,1701,'勃兰登堡－普鲁士共主','br'],
 [1701,1918,'普鲁士王国','pr'],[1806,1813,'莱茵邦联','rhe'],[1815,1866,'德意志邦联','bund'],
 [1867,1870,'北德意志邦联','north'],[1871,1918,'德意志帝国','ger'],[1918,1933,'魏玛共和国','wei'],[1933,1945,'纳粹德国','naz']
];
const milestones=[[911,'东法兰克王统中断'],[1517,'宗教改革'],[1618,'三十年战争爆发'],[1648,'威斯特伐利亚和约'],[1740,'奥地利王位继承战争'],[1756,'七年战争'],[1763,'胡贝图斯堡和约'],[1772,'第一次瓜分波兰'],[1815,'维也纳会议'],[1866,'普奥战争'],[1870,'普法战争'],[1914,'第一次世界大战'],[1939,'德国入侵波兰']];
const eraEvents=[...chapters.map(({y,title},i)=>({a:y,b:y,name:title,act:'chapter',id:i})),...milestones.filter(([a])=>!chapters.some(c=>c.y===a)).map(([a,name])=>({a,b:a,name,act:'dateInAtlas',id:a+'//0'}))].sort((a,b)=>a.a-b.a);
function featuredOffice(year){
 const keys=termsForYear(year).map(t=>t.k);
 const k=featuredRegion(year,keys);
 return jurisdictions.includes(k)?k:'pr'
}
function trackContext(){
 const area=state.view==='map'?({austerr:'aus',hab:'aus',upperhe:'he'})[state.region]||state.region:state.mode==='succession'?state.office:defaultOffice(P[state.q]);
 return jurisdictions.includes(area)?area:state.view==='map'?featuredOffice(state.year):'pr'
}
function closeTracks(focus=false){
 el('timeTracks')?.remove();document.body.classList.remove('tracking-time');
 const toggle=$('#era [data-act=tracks]');toggle?.setAttribute('aria-expanded','false');
 if(focus)toggle?.focus({preventScroll:true})
}
function setTrackPivot(stateYear,k){
 const terms=mergedOffice[k];
 return terms.some(t=>t.a<=stateYear&&stateYear<=t.b)?stateYear:terms[0].a
}
actions.tracks=()=>{
 if(el('timeTracks')){closeTracks(true);return}
 if(profile.open){profile.close();resetArchive();currentProfile='';profileHistory=[]}

 const k=trackContext(),t=leadingTerm(P[state.q]);
 const center=state.view==='map'?state.year:t?Math.trunc((t.a+t.b)/2):epochs[state.ep][3];
 const pivot=state.view==='map'?center:setTrackPivot(center,k);
 const host=document.createElement('section');
 host.id='timeTracks';host.setAttribute('aria-label','多轨年表');host.tabIndex=-1;
 host.innerHTML=`<div class="track-head"><h2>${ic('layers',19)} 多轨年表</h2>
 ${selectBox('trackOffice',offices,k,'年表地区与职衔')}
 <div class="period-controls">${iconBtn('left','前移半个时间窗','trackStep','-1')}<label>中心年份 <input type="number" min="718" max="1945" id="trackCenter" value="${pivot}"></label>${iconBtn('right','后移半个时间窗','trackStep','1')}</div>
 ${selectBox('trackSpan',[[50,'50 年'],[160,'160 年'],[400,'400 年'],[1228,'全时段']],160,'年表时间范围')}
 ${iconBtn('close','收起多轨年表','tracks')}</div>
 <div class="track-window" tabindex="0" aria-label="可左右滚动的多轨年表"><div id="tracks"></div></div>
 <div class="track-foot"><span>政体可并存。王朝及任职者按所选地区绘制，空白表示缺录。短任期以短线标示。</span><button class="text-link" id="pivotGo" data-act="dateInAtlas"></button></div>`;
 document.body.insertBefore(host,el('era'));document.body.classList.add('tracking-time');
 $('#era [data-act=tracks]')?.setAttribute('aria-expanded','true');
 const pick=el('trackOffice'),input=el('trackCenter'),span=el('trackSpan'),plot=el('tracks'),scroller=plot.parentElement;
 function draw(){
  const terms=mergedOffice[pick.value],years=+span.value;
  const point=clamp(Math.round(+input.value)||center,718,1945);input.value=point;
  const start=clamp(point-Math.floor(years/2),718,1946-years),end=start+years-1,spanPx=years===1228?3560:years===400?1720:years===160?970:810;
  const width=Math.max(scroller.clientWidth-82,spanPx);
  const x=y=>clamp((y-start)/years,0,1)*width;
  const rulerNames=[];
  for(const t of terms){
   const name=P[t.q].h;
   if(!name||t.deputy||officesWithoutCrown.has(pick.value))continue;
   const prev=rulerNames.at(-1);
   if(prev?.name===name&&t.a<=prev.b+1)prev.b=Math.max(prev.b,t.b);
   else rulerNames.push({name,a:t.a,b:t.b,id:t.q,act:'focus'})
  }
  function track(label,group,type){
   const lanes=[];
   const content=group.filter(t=>t.b>=start&&t.a<=end).map(t=>{
    const left=x(t.a),len=Math.max(3,x(t.b+1)-left);
    const heading=type==='milestone'?t.a+' · '+t.name:t.name+' '+when(t.a,t.b);
    const part=clamp([...heading].reduce((w,v)=>w+(v.charCodeAt(0)>255?13:7.4),18),74,280);
    const offset=Math.min(width-part,left),size=Math.max(part,left+len-offset);
    let lane=lanes.findIndex(end=>end+9<offset);if(lane<0)lane=lanes.length;
    lanes[lane]=offset+size;
    return `<button type="button" data-act="${t.act}" data-v="${esc(t.id)}" title="${esc(heading)}" class="track-entry ${type}" style="top:${lane*37+4}px;left:${offset}px;width:${size}px"><span>${esc(heading)}</span><i style="left:${left-offset}px;width:${len}px"></i></button>`
   }).join('');
   return `<div class="track-group"><h3>${label}</h3><div style="height:${Math.max(1,lanes.length)*37+9}px">${content||'<small>该时段暂无相应记录</small>'}</div></div>`
  }
  const tick=years>400?100:years>160?40:years>50?20:5;
  const ticks=[];for(let y=Math.ceil(start/tick)*tick;y<=end;y+=tick)if(x(y)>60&&x(y)<width-62)ticks.push(y);
  const bar=`<div class="time-scale"><strong>年代</strong><div><span>${start}</span>${ticks.map(y=>`<span style="left:${x(y)}px">${y}</span>`).join('')}<span>${end}</span></div></div>`;
  const states=polities.map(([a,b,name,key])=>({a,b,name,act:'dateInAtlas',id:clamp(point,a,b)+'/'+key+'/0'}));
  plot.style.width=width+80+'px';
  plot.innerHTML=bar+track('政体',states,'polity')+track('王朝',rulerNames,'house')+track('任职者',terms.map(t=>({...t,name:P[t.q].n+(t.deputy?'（摄政）':''),id:t.q,act:'profile'})),'reign-bar')+track('事件',eraEvents,'milestone')+`<div class="track-marker" style="left:${80+x(point)}px" aria-hidden="true"></div>`;
  el('pivotGo').dataset.v=point+'/'+pick.value+'/0';el('pivotGo').textContent='看 '+point+' 年地图 →';
  scroller.scrollLeft=40+x(point)-scroller.clientWidth/2;scroller.scrollTop=0;
  $$('[data-act=trackStep]',host).forEach(b=>b.disabled=b.dataset.v==='1'?end>=1945:start<=718);
  host.dataset.year=point;
 }
 pick.onchange=()=>{input.value=setTrackPivot(+input.value,pick.value);draw()};input.onchange=span.onchange=draw;
 input.onkeydown=e=>{if(e.key==='Enter'){draw();input.select()}};
 actions.trackStep=v=>{input.value=+input.value+(+v)*Math.floor(+span.value/2);draw()};
 draw();host.focus({preventScroll:true})
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!panel.open&&!profile.open&&el('timeTracks')){e.preventDefault();e.stopImmediatePropagation();closeTracks(true)}
},true);
actions.goEpoch=v=>{panel.close();chooseEpoch(+v)};

