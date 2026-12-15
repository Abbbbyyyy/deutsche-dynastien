const linkedTitles={Q3044:'Q234410',Q43974:'Q231827',Q43915:'Q76802',Q150726:'Q157073',Q151826:'Q57674',Q37134:'Q156723',Q2677:'Q161247',Q152229:'Q235663',Q150512:'Q464081',Q151457:'Q166418',Q51056:'Q150782',Q60094:'Q237709',Q57124:'Q157972',Q130221:'Q233809',Q352:'Q76433'};
const primaryChild={Q105013:['Q237740','Q33550','Q234251','Q213658','Q237754','Q50993'],Q131706:['Q170186','Q76555','Q167439','Q151321','Q158229','Q47365'],Q151075:['Q170186','Q76555','Q167439','Q151321','Q158229','Q47365'],Q3044:['Q283107','Q269691','Q299645','Q827676','Q43974','Q946829']};
const pathTypes={post:'政职关联',parent:'父母',mate:'婚配',child:'子女',sib:'手足'};
function getSpouse(q){
 const p=P[q];if(p.m.includes(state.spouse))return state.spouse;
 if(p.m.includes(linkedTitles[q]))return linkedTitles[q];
 const weight=s=>P[s].ch.filter(c=>p.ch.includes(c)).length*4+(C[s]?1:0)+P[s].p.length*0.2;
 return [...p.m].sort((a,b)=>weight(b)-weight(a))[0]||''
}
function familyPanel(){
 showPanel('选择家族',`<div class="family-way"><div class="caption">从代表人物进入家族</div>${storiesButton()}</div><div class="family-grid">${families.map(([n,l,k,z,y])=>`<button data-act="focus" data-v="${K[k]}" class="family-opt ${P[state.q].h===n?'picked':''}">${familyMark(n)||med(K[k])}<span><b>${n}</b><small>${z} · ${y}</small></span>${ic('right',15)}</button>`).join('')}</div>${actionBtn('index','在人物索引查找其他家族','view','people','wide')}`,'family-panel')
}
function plotWidget(){
 return `<div class="zoom-strip">${iconBtn('minus','缩小','zoom','-1')}<button class="percent digits" id="pct" data-act="zoom" data-v="fit" title="还原比例">100%</button>${iconBtn('plus','放大','zoom','1')}<i></i>${iconBtn('focus','视图复位','zoom','fit')}</div>`
}
function connectPan(host,callback,bounds,options={}){
 let z=1,dx=0,dy=0,fit=1,active=new Map(),moving=false,span=null,suppress=false,frame=0,oldw=0,oldh=0;
 const set=()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;callback(z,dx,dy);if(el('pct'))el('pct').textContent=Math.round(z/fit*100)+'%'})};
 const reset=()=>{
  const w=host.clientWidth,h=host.clientHeight,b=typeof bounds==='function'?bounds(w,h):bounds;
  fit=Math.min(w/b.w,h/b.h,b.max||1.3);
  if(b.min)fit=Math.max(b.min,fit);
  dx=-(b.x||0)*fit;dy=-(b.y||0)*fit;z=fit;
  oldw=w;oldh=h;set()
 };
 const scale=(s,x=0,y=0)=>{
  let n=clamp(z*s,options.minScale||fit*.34,options.maxScale||fit*3.6);
  dx=x-(x-dx)*n/z;dy=y-(y-dy)*n/z;z=n;set();hideTip()
 };
 const pointer=(x,y)=>{let r=host.getBoundingClientRect();return[x-r.left-r.width/2,y-r.top-r.height/2]};
 const onwheel=e=>{if(e.ctrlKey||!options.scroll||e.target.closest('.plot')){e.preventDefault();scale(Math.exp(-clamp(e.deltaY,-160,160)*.00165),...pointer(e.clientX,e.clientY))}};
 const down=e=>{
  if(e.button!==0||e.target.closest('.web-hint,.pan-hint,.graph-toolbar'))return;
  active.set(e.pointerId,{x:e.clientX,y:e.clientY});span=null;suppress=false;
 };
 const move=e=>{
  if(!active.has(e.pointerId))return;
  let pt=active.get(e.pointerId);if(!moving&&Math.hypot(e.clientX-pt.x,e.clientY-pt.y)<5)return;
  if(!moving){moving=true;hideTip();host.classList.add('panning');try{host.setPointerCapture(e.pointerId)}catch{}}
  if(active.size===1){dx+=e.clientX-pt.x;dy+=e.clientY-pt.y}
  pt.x=e.clientX;pt.y=e.clientY;
  if(active.size===2){
   let [a,b]=[...active.values()],r=Math.hypot(a.x-b.x,a.y-b.y);
   if(span&&span>3)scale(r/span,...pointer((a.x+b.x)/2,(a.y+b.y)/2));
   span=r
  }
  set()
 };
 const up=e=>{
  if(!active.has(e.pointerId))return;
  active.delete(e.pointerId);span=null;
  if(moving){suppress=true;setTimeout(()=>{suppress=false},260)}
  if(!active.size){moving=false;host.classList.remove('panning')}
 };
 host.addEventListener('wheel',onwheel,{passive:false});
 host.addEventListener('pointerdown',down);window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
 host.addEventListener('click',e=>{if(suppress){e.stopImmediatePropagation();e.preventDefault();suppress=false}},true);
 host.addEventListener('dblclick',e=>{if(!e.target.closest('button,[data-act]'))scale(1.38,...pointer(e.clientX,e.clientY))});
 let obs=new ResizeObserver(()=>{if(oldw!==host.clientWidth||oldh!==host.clientHeight)reset()});obs.observe(host);reset();
 actions.translate=v=>{const [x,y]=v;dx+=x;dy+=y;set();hideTip()};
 actions.zoom=v=>{if(v==='fit')reset();else scale(+v>0?1.23:1/1.23)};
 const stop=teardown;
 teardown=()=>{stop();if(frame)cancelAnimationFrame(frame);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);obs.disconnect();delete actions.zoom;delete actions.translate};
 return{scale,reset,at:(x,y,sz)=>{z=sz||fit;dx=-x*z;dy=-y*z;set()},fit:()=>fit,isMoving:()=>moving}
}
const compactName=q=>{
 const p=P[q],n=p.n,keys={Q40433:'阿尔布雷希特',Q40647:'阿尔布雷希特·腓特烈',Q152727:'腓特烈·威廉',Q130221:'腓特烈二世',Q164498:'路德维希四世',Q58600:'腓特烈三世',Q233203:'路易丝公主',Q186549:'亚历山德琳',Q150652:'威廉一世',Q195710:'卡尔',Q43974:'虔诚者路易',Q152463:'日耳曼人路易',Q775589:"伊丽莎白",Q151826:'腓特烈一世',Q234251:'路易丝·乌尔丽卡'};
 return keys[q]||n.split(/[，,(（]/)[0].replace(/^.{2,12}的(?=.{2,9}$)/,'')
};
function nodeHTML(q,x,y,r,cls='',id='',width=0){
 const p=P[q],nn=compactName(q),main=cls.includes('central'),isC=isMonarch(p),imperial=isC&&isEmperor(p);
 let extra=main&&p.show?p.show[3].split('（')[0].replace('在普鲁士的国王','普鲁士国王'):'';
 if(q===K.p1_1)extra='普鲁士国王';
 if(extra.length>15)extra=extra.slice(0,15)+'…';
 const base=width?clamp((width-3)/Math.max(1,[...nn].length),main?14:12,main?22:17.5):0;
 const style=width?`;--label-max:${Math.round(width)}px;--fit-font:${base.toFixed(1)}px`:'';
 return `<div class="tree-node ${cls} ${nn.length>10?'small-name':''}" style="left:${x}px;top:${y}px;--d:${r*2}px${style}" ${id?`id="${id}"`:''}>
  <button class="node-main ${profile.open&&currentProfile===q?'examined':''}" data-hover="${q}" aria-label="${esc(p.n)}，${life(q)}，${esc(label(q))}，打开人物档案" data-act="profile" data-v="${q}">
  <span class="face${imperial?' imperial':''}${isC?' crowned':''}">${photo(q)}${isC?(imperial?imperialCrown:crown):''}</span>
  <span class="node-label">${esc(nn)}</span><span class="node-years">${life(q)}</span>
  ${extra?`<span class="node-role">${esc(extra)}</span>`:''}</button>
  ${!cls.includes('selected')?`<button class="quick-focus" data-act="refocus" data-v="${q}" aria-label="以${esc(p.n)}为中心" title="以此人为中心">${ic("target",17)}</button>`:''}</div>`
}
function chartContent(q,w,h){
 const p=P[q],sp=getSpouse(q),s=P[sp],html=[],strokes=[],children=sp?p.ch.filter(v=>P[v].p.includes(sp)):p.ch.slice();
 const perPage=w>=920?6:w>=755?5:w>=516?4:3,full=state.full&&p.ch.length>0,scope=full?p.ch:children;
 const start=full?Math.floor(clamp(state.childStart||0,0,scope.length-1)/perPage)*perPage:0;
 const priority=primaryChild[q]||primaryChild[sp]||[];
 const importance=v=>(priority.includes(v)?950:0)+(P[v].main?100:0)+(P[v].t?35:0)+(C[v]?20:0)+Math.min(P[v].ch.length,10);
 let shown=full?scope.slice(start,start+perPage):scope.slice().sort((a,b)=>importance(b)-importance(a)||byYear(a,b)).slice(0,perPage).sort(byYear);
 const other=p.ch.length-shown.length;
 const childInfo=p.ch.length?{start,end:start+shown.length,total:p.ch.length,perPage,full,other,shown,mixed:!!sp&&shown.some(v=>!P[v].p.includes(sp))}:null;
 const sideSibs=!shown.length&&!sp&&!p.p.length?p.sib.slice(0,perPage):[];
 const lower=sideSibs.length?sideSibs:shown;
 const above=!!(p.p.length||s?.p.length),below=lower.length>0;
 const rows=1+Number(above)+Number(below),narrow=w<600;
 const height=Math.max(310,h),short=height<429&&rows===3,small=height<532&&rows===3;
 const edgePad=narrow?6:Math.min(36,w*.03),spread=Math.min(w-2*edgePad,1260);
 const parentGap=Math.min(sp?spread/4:spread/2,sp?230:259),dx=sp?parentGap:0;
 const gap=Math.min(spread/Math.max(1,lower.length),lower.length>4?210:239);
 const barHeight=short?24:small?39:narrow?41:49;
 const mainHeight=short?26:small?47:narrow?65:76;
 const upperHat=short?17:small?20:26;
 const upperRoom=above?barHeight+upperHat+(short?19:small?16:35):0;
 const lowerRoom=below?barHeight+(short?24:small?22:39):0;
 const maximum=clamp((height-upperRoom-lowerRoom-mainHeight-8)/(1+.695*(rows-1)),68,130);
 const maxSize=rows===3&&short?Math.min(102,maximum):maximum;
 const mainD=Math.round(Math.min(maxSize,narrow?Math.min(118,w*.304):130));
 const spouseD=Math.round(mainD*.844);
 const parentD=Math.round(Math.min(parentGap*(narrow?.823:.79),clamp(mainD*.712,44,90)));
 const childD=Math.round(Math.min(gap*.75,clamp(mainD*.685,44,89)));
 const font=narrow?clamp(parentGap/6.7,12,15):clamp(w/59,15,17.5);
 const shortLabels=short||h<305;
 const topSize=above?parentD+barHeight+upperHat:0,midSize=mainD+mainHeight,lowSize=below?childD+barHeight:0;
 const fixed=topSize+midSize+lowSize;
 const free=Math.max(0,height-fixed-6),maxGap=rows===3?138:122;
 const space=rows===1?0:Math.min(maxGap,free/Math.max(1,rows-1));
 const origin=(height-fixed-(rows-1)*space)/2;
 const top=Math.round(origin+upperHat+parentD/2);
 const mid=Math.round(origin+topSize+(above?space-(below?Math.min(9,space*.23):0):Math.min(15,origin))+mainD/2);
 const low=Math.round(origin+topSize+midSize+(rows-1)*space+childD/2);
 const nod=(v,x,y,d,cls,width)=>html.push(nodeHTML(v,Math.round(x),y,d/2,cls,'',width));
 const line=(d,ids,cls='blood')=>strokes.push(`<path data-kin="${uniq(ids).join(' ')}" class="${cls}" d="${d}"/>`);
 const diamond=(x,y,ids)=>line(`M${x} ${y-4}l4 4-4 4-4-4Z`,ids,'jewel');
 function join(a,b,y,ids,married=true){
  const x=(a+b)/2;
  if(married){
   line(`M${a} ${y-1.8}H${b}M${a} ${y+1.8}H${b}`,ids,'marriage');
   strokes.push(`<g class="interlock" data-kin="${ids.join(' ')}"><circle cx="${x-3.2}" cy="${y}" r="5.2"/><circle cx="${x+3.2}" cy="${y}" r="5.2" fill="none"/></g>`)
  }else{line(`M${a} ${y}H${b}`,ids);diamond(x,y,ids)}
 }
 function parentBlock(v,x,d){
  const pp=P[v].p;if(!pp.length)return;
  const pair=pp.length===2,half=pair?parentGap/2:0;
  pp.forEach((z,i)=>nod(z,x+(i?half:-half),top,parentD,'above',parentGap-(narrow?4:14)));
  if(pair)join(x-half,x+half,top,pp,P[pp[0]].m.includes(pp[1]));
  const from=pair?top+6:top+parentD/2+barHeight,until=mid-d/2-(isMonarch(P[v])?(short?17:small?21:26):4);
  if(from<until)line(`M${x} ${from}V${until}`,[v,...pp]);
  if(until-from>35)diamond(x,until-16,[v,...pp]);
 }
 parentBlock(q,-dx,mainD);
 if(sp){parentBlock(sp,dx,spouseD);join(-dx,dx,mid,[q,sp])}
 const mainWidth=sp?dx*2-(narrow?12:34):Math.min(w-28,320);
 nod(q,-dx,mid,mainD,'central selected',mainWidth);
 if(sp)nod(sp,dx,mid,spouseD,'central spouse',mainWidth);
 if(lower.length){
  const xs=lower.map((v,i)=>Math.round((i-(lower.length-1)/2)*gap));
  const mixed=childInfo?.mixed,parents=sp&&!mixed?[q,sp]:[q];
  const from=parents.length===2?0:-dx;
  const through=parents.length===2?mid+6:mid+mainD/2+mainHeight-1;
  const level=Math.round(low-childD/2-Math.max(short?17:small?21:28,Math.min(47,space*.63)));
  const cls=sideSibs.length?'sibling':'blood',ids=[...parents,...lower];
  if(level>=through)line(`M${from} ${through}V${level}`,ids,cls);
  const stops=uniq([...xs,from]).sort((a,b)=>a-b);
  const left=stops[0],right=stops.at(-1),rad=Math.min(8,(right-left)/4);
  // Split every horizontal branch at its junction, so tracing one child never lights siblings.
  for(let i=1;i<stops.length;i++){
   const a=stops[i-1],b=stops[i];
   const routes=lower.filter((_,j)=>b<=from?xs[j]<=a:xs[j]>=b);
   line(`M${a===left&&a!==from?a+rad:a} ${level}H${b===right&&b!==from?b-rad:b}`,[...parents,...routes],cls)
  }
  lower.forEach((v,i)=>{
   const x=xs[i],family=[...parents,v],y=low-childD/2-(isMonarch(P[v])?short?14:small?16:21:2);
   nod(v,x,low,childD,'below',gap-(narrow?5:15));
   const arc=x===left&&x!==from?`M${x+rad} ${level}q-${rad} 0 -${rad} ${rad}`:x===right&&x!==from?`M${x-rad} ${level}q${rad} 0 ${rad} ${rad}`:`M${x} ${level}`;
   line(arc+`V${y}`,family,cls);
   if(x!==left&&x!==right&&x!==from)diamond(x,level,family)
  });
  if(stops.length>1)diamond(from,level,ids);
  if(sideSibs.length)html.push(`<button class="kin-more" style="left:0;top:${level}px" data-act="kin" data-v="${q}">兄弟姐妹</button>`)
 }
 if(p.m.length>1)html.push(`<button class="kin-more mates" data-act="changeSpouse" style="left:0;top:${mid-(short?21:29)}px">${p.m.length} 位配偶 ${ic('down',12)}</button>`);
 if(rows===1&&!sp)html.push(`<p class="isolated" style="top:${Math.min(height-60,mid+mainD/2+mainHeight+24)}px">未收录可确认的家庭关系<br><button class="text-link" data-act="profile" data-v="${q}">查看公职与生平</button></p>`);
 return {svg:`<svg class="kin-lines" width="1" height="1" aria-hidden="true">${strokes.join('')}</svg>`+html.join(''),wide:w,high:height,cy:height/2,sp,childInfo,short:shortLabels,small,font,narrow}
}
function treeReadingMenu(){
 return `<div class="tree-tabs" role="group" aria-label="谱系视图">${['family','succession','roots','alliances','web'].map(k=>{
  const [icon,text]=treeModes[k];return `<button data-act="treeMode" data-v="${k}" aria-pressed="${state.mode===k}">${ic(icon,17)}${text}</button>`
 }).join('')}</div>`
}
function treeHeading(title,sub,mark=''){
 const immersive=document.body.classList.contains('immersive');
 return `<div class="tree-top"><div class="tree-context">${trailBtn()}<button class="family-title" data-act="family" title="切换王朝或家族">
 ${mark}<span class="title-group"><strong><span>${esc(title)}</span> ${ic('down',15)}</strong><small>${esc(sub)}</small></span></button></div>
 ${treeReadingMenu()}<div class="tree-options">
 ${treeSelector()}${actionBtn('route','查找亲缘','relation',state.q,'claret')}
 ${iconBtn(immersive?'shrink':'full',immersive?'退出全屏':'全屏浏览','fullscreen','','outlined')}</div></div>`;
}
function renderTree(){
 if(['succession','alliances'].includes(state.mode))return renderDynasty();
 const p=P[state.q],network=state.mode==='web',roots=state.mode==='roots',family=families.find(f=>f[0]===p.h);
 const title=network?'完整家族树':roots?compactName(p.id)+'的祖先':p.h&&p.h.length<10?p.h+(p.h.endsWith('家族')?'':'家族'):compactName(p.id)+'的亲属';
 const sub=network?fmt(all.length)+' 位人物':family?'Haus '+family[1]:p.l;
 stage.innerHTML=`<div class="tree-bg" aria-hidden="true"><div class="engrave en-left"></div><div class="engrave en-right"></div></div>
 ${treeHeading(title,sub,network?'':familyMark(p.h))}
 <div class="plot" id="treeArea" aria-label="家族关系图，拖动平移，滚轮缩放"><div id="world"></div></div>
 <div class="canvas-bottom">${plotWidget()}${roots?'<div id="rootKeys"></div>':!network?'<div id="childKeys"></div>':''}
 <div class="legend"><span><i class="line"></i>亲子</span><span><i class="double"></i>婚姻</span>${network?'<span><i class="dashed"></i>政职关联</span>':`<span>${crown}王冠</span><span>${imperialCrown}帝冠</span>`}${iconBtn('guide','图例及操作说明','about')}</div></div>`;
 const host=el('treeArea'),world=el('world');
 if(network){renderWeb(host);return}
 bindKinHighlight(host);
 let model,previous='';
 host.classList.toggle('ancestry',roots);stage.classList.toggle('roots',roots);
 function layout(w,h){
  const key=[w,h,state.full,state.childStart,state.spouse,profile.open].join('/');
  const slim=w<=690;
  if(key!==previous){
   previous=key;
   model=roots?lineageChart(p.id,slim,w,h):chartContent(p.id,w,h);
   const focused=document.activeElement?.dataset?.hover;
   world.innerHTML=model.svg;
   world.classList.remove('tracing');
   if(roots){
    el('rootKeys').innerHTML=rootKeys(model);
    world.classList.toggle('root-compact',model.compact);
    world.classList.toggle('root-mini',model.mini);
    world.classList.toggle('root-title',model.role);
    world.style.setProperty('--root-label',clamp(model.gap/7.1,12,16)+'px');
    world.style.setProperty('--root-dates',clamp(model.gap/7.9,11,14)+'px');
    const overflow=model.wide*Math.min(1,h/model.high)>w+5;
    const subtitle=$('.title-group small',stage);
    if(subtitle){subtitle.textContent=overflow?'左右拖动查看祖辈':sub;subtitle.classList.toggle('overflow-tip',overflow)}
   }
   else{
    world.classList.toggle('short',model.short);world.classList.toggle('tight',model.small);world.classList.toggle('miniature',model.narrow);
    world.style.setProperty('--node-font',model.font+'px');
    const info=model.childInfo;
    el('childKeys').innerHTML=!info?'':info.full?childControls(info):`<button class="children-more" data-act="${info.other?'moreChildren':'childList'}" title="${info.other?'按出生先后显示全部子女':'查看子女名册'}">${ic(info.other?'plus':'index',15)}${info.other?'另有 '+info.other+' 位子女':'子女名册 · '+info.total}</button>`;
    stage.classList.toggle('has-children',!!info)
   }
   if(focused&&!profile.open)$$('.node-main',world).find(b=>b.dataset.hover===focused)?.focus({preventScroll:true});
  }
  if(!roots)return {w,h:model.high,y:model.cy,max:1,min:.76};
  return {w:Math.min(model.wide,w),h:model.high,y:model.cy,max:1};
 }
 const view=connectPan(host,(z,x,y)=>{world.style.transform=`translate(${x}px,${y}px) scale(${z})`},layout);
 if(roots){
  // A tab stop outside a panned chart should bring the selected record back into view.
  host.addEventListener('focusin',e=>{
   const node=e.target.closest('.tree-node');
   if(!node||!e.target.matches(':focus-visible'))return;
   const bounds=host.getBoundingClientRect(),rect=$('.node-main',node).getBoundingClientRect();
   const offset=(start,end,lo,hi)=>start<lo?lo-start:end>hi?hi-end:0;
   const dx=offset(rect.left,rect.right,bounds.left+10,bounds.right-10);
   const dy=offset(rect.top,rect.bottom,bounds.top+10,bounds.bottom-10);
   if(dx||dy)actions.translate([dx,dy])
  });
 }
 const turn=(next)=>{
  state.childStart=next;view.reset();writeHash();
 };
 actions.moreChildren=()=>{state.full=!state.full;turn(0)};
 actions.childPage=v=>turn(+v);
 actions.childList=()=>listChildren(p,model.childInfo);
 actions.changeSpouse=()=>showPanel('切换配偶',`<p class="muted">下排显示两人的共同子女。展开全部子女可按出生先后翻页。</p>`+p.m.map(q=>personLine(q,`${p.ch.filter(c=>P[c].p.includes(q)).length} 位共同子女${model.sp===q?' · 当前显示':''}`,'spouse')).join(''));
 actions.spouse=v=>setFocus(p.id,v,state.ep)
}
actions.network=()=>{state.mode=state.mode==='family'?'web':'family';render()};
actions.kin=q=>openPerson(q);
function renderWeb(host){
 const {ids,at,bounds}=graphCollection(state.q),subset=new Set(ids),nearby=state.cluster==='kin',filtered=!!state.cluster;
 const switches=[['','全部'],...(P[state.q].h?[['house','本家族']]:[]),['kin','近亲']];
 const toolbar=document.createElement('div');toolbar.className='graph-toolbar';
 toolbar.innerHTML=`<div class="scope-switch" role="group" aria-label="家族树阅读范围">${switches.map(([k,title])=>`<button data-act="graphScope" data-v="${k}" aria-pressed="${(state.cluster||'')===k}">${title}</button>`).join('')}</div>
 <button data-act="graphPeople" title="在图中定位人物">${ic('search',15)} ${fmt(ids.length)} 人</button>`;
 host.appendChild(toolbar);
 const canvas=document.createElement('canvas');canvas.id='web';canvas.setAttribute('aria-label','按出生年代排列的家族关系总览');host.appendChild(canvas);
 const pad=document.createElement('div');pad.className="web-hint";pad.innerHTML=`<span>${nearby?'上下两代直系、配偶和手足':filtered?esc(P[state.q].h)+' · 依年代分组':'依出生年代排列 · 放大看肖像'}</span>${actionBtn('target','定位','here')}`;host.appendChild(pad);
 pad.insertAdjacentHTML('beforeend',actionBtn('expand','全图','zoom','fit'));
 let pinned=state.q;let ctx=canvas.getContext('2d'),last=[1,0,0],focus='',loaded={},pending=false;
 const schedule=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;draw(...last)})};
 const [x0,y0,w0,h0]=bounds;
 function draw(z,dx,dy){
  last=[z,dx,dy];
  let W=host.clientWidth,H=host.clientHeight,device=Math.min(2,window.devicePixelRatio||1);
  if(!W||!H||!canvas.isConnected)return;
  const dark=document.documentElement.dataset.theme==='night';
  if(canvas.width!==Math.round(W*device)||canvas.height!==Math.round(H*device)){canvas.width=Math.round(W*device);canvas.height=Math.round(H*device)}
  ctx.setTransform(device,0,0,device,0,0);ctx.clearRect(0,0,W,H);ctx.translate(W/2+dx,H/2+dy);ctx.scale(z,z);
  const ok=(x,y)=>Math.abs(x*z+dx)<W/2+100&&Math.abs(y*z+dy)<H/2+75;
  const here=focus||pinned,special=new Set([here,...P[here].near]);
  for(let pass of [0,1]){
   for(let q of ids){
    let [x,y]=at(q);
    for(let [a,h] of links[q]){
     if(!subset.has(a)||nearby&&h==='post'||h==='parent'||h!=='child'&&q>a)continue;
     const [xx,yy]=at(a),glow=q===here||a===here;if(Number(glow)!==pass||(!ok(x,y)&&!ok(xx,yy)&&z>1.6))continue;
     ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x,(y+yy)/2,xx,(y+yy)/2,xx,yy);
     ctx.lineWidth=(glow?1.8:.65)/z;ctx.strokeStyle=glow?(dark?'#ffd284':'#762d25'):h==='post'?(dark?'#91bfe877':'#4d64756b'):h==='mate'?(dark?'#d2938277':'#902f2d64'):(dark?'#e1d7b743':'#7a64442e');
     ctx.setLineDash(h==='post'?[4/z,4/z]:[]);ctx.stroke()
    }
   }
  }
  ctx.setLineDash([]);
  for(let q of ids){
   let p=P[q],[x,y]=at(q);if(!ok(x,y))continue;
   const r=clamp((nearby?30:filtered?17:p.main?10:p.t?7:5)*z, q===here?5:p.main?3.2:1.7,nearby?40:32)/z;
   if(q===here){ctx.beginPath();ctx.arc(x,y,r+5/z,0,Math.PI*2);ctx.lineWidth=2/z;ctx.strokeStyle=dark?'#f5cb84':'#7c1722';ctx.stroke()}
   ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=dark?(q===here?'#ffe3a1':p.main?'#ee9e85':p.t?'#e3bd6a':'#9aab99'):(q===here?'#7e1920':p.main?'#963832':p.t?'#ac7731':'#766954');ctx.fill();
   if(!C[q]&&r*z>=12){
    ctx.save();ctx.clip();ctx.fillStyle=dark?'#283831':'#eadfc9';
    ctx.fillRect(x-r,y-r,r*2,r*2);
    ctx.fillStyle=dark?'#b9a582':'#908069';
    ctx.beginPath();ctx.arc(x,y-.28*r,.32*r,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.ellipse(x,y+.77*r,.71*r,.65*r,0,0,Math.PI*2);ctx.fill();
    ctx.restore();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
    ctx.lineWidth=1.4/z;ctx.strokeStyle=dark?'#d5b374':'#967343';ctx.stroke()
   }
   if((z>.87||filtered&&z>.31)&&C[q]){
    let im=loaded[q];if(!im){im=new Image();loaded[q]=im;im.onload=schedule;readPlate(q).then(src=>{if(src&&canvas.isConnected)im.src=src})}
    if(im.complete&&im.naturalWidth){ctx.save();ctx.clip();ctx.drawImage(im,x-r,y-r,r*2,r*2);ctx.restore()}
    ctx.lineWidth=1.4/z;ctx.strokeStyle=dark?'#d5b374':'#967343';ctx.stroke()
   }
   if(z>.36&&special.has(q)){ctx.lineWidth=1.6/z;ctx.strokeStyle=dark?'#e7bf74':'#832b28';ctx.stroke()}
   if(q===here&&z>.25||nearby&&z>.45||filtered&&z>1.08||(special.has(q)&&z>1.45||z>3.1||p.main&&z>1.4)&&r*z>8){
    let txt=compactName(q);if(q!==here||z<1.48){const amt=Math.max(2,Math.floor((nearby?86:filtered?53:23)*z/12));if(txt.length>amt)txt=txt.slice(0,amt-1)+'…'}ctx.font=`600 ${12/z}px Chronicle,"Microsoft YaHei",sans-serif`;ctx.textAlign='center';ctx.lineWidth=3.7/z;ctx.strokeStyle=dark?'#142623':'#fbf4e1';ctx.strokeText(txt,x,y+r+14/z);ctx.fillStyle=dark?'#f4e6c8':'#442d1c';ctx.fillText(txt,x,y+r+14/z)
   }
  }
 }
 const pan=connectPan(host,draw,{w:w0,h:h0,x:x0,y:y0,max:nearby?1.4:.9},{maxScale:7});
 const pick=e=>{
  let r=canvas.getBoundingClientRect(),[z,dx,dy]=last,px=e.clientX-r.left-r.width/2-dx,py=e.clientY-r.top-r.height/2-dy;
  let result='',delta=clamp((nearby?28:filtered?16:11)*z,9,41);
  for(let q of ids){let [x,y]=at(q),d=Math.hypot(x*z-px,y*z-py);if(d<delta){delta=d;result=q}}
  return result
 };
 canvas.onpointermove=e=>{
  if(pan.isMoving()||e.buttons||e.pointerType==='touch')return;
  let q=pick(e);if(q===focus)return;focus=q;hideTip();schedule();canvas.style.cursor=q?'pointer':'grab';
  if(q){let{x,y}=e;delayHover=setTimeout(()=>showTip(q,{left:x-5,right:x+5,top:y,height:1}),200)}
 };
 canvas.onpointerleave=()=>{focus='';hideTip();schedule()};
 canvas.onclick=e=>{let q=pick(e);if(q)openPerson(q)};
 actions.here=()=>{pinned=state.q;pan.at(...at(state.q),nearby?1.6:filtered?2.2:2.9)};
 actions.graphTarget=q=>{if(!subset.has(q))return;panel.close();pinned=q;pan.at(...at(q),nearby?1.6:filtered?2.2:3.2);toast(names(q)+' · 点击节点查看档案')};

 if(filtered){
  const usefulZoom=nearby?Math.min(1.18,host.clientWidth/400):1.26;
  if(pan.fit()<usefulZoom)pan.at(...at(pinned),usefulZoom);
 }
 const stop=teardown;
 document.addEventListener('themechange',schedule);
 teardown=()=>{stop();document.removeEventListener('themechange',schedule);delete actions.graphTarget;delete actions.here}
}
