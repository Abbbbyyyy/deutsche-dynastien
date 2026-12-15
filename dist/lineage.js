"use strict";
const treeModes={
 family:['tree','三代家谱','从父母、配偶和子女进入一家人的故事。'],
 roots:['roots','血缘追溯','沿父系与母系向上追溯，查看三到五代人的亲缘。'],
 succession:['crown','王位继承线','按地区追踪历任统治者，辨认共治与任期交叠。'],
 alliances:['people','政治联姻','浏览家族成员与其他家族之间的婚姻记录。'],
 web:['network','完整家族树','查看所有人物的关联，放大后展开肖像和姓名。']
};
function treeSelector(){
 const [icn,lab]=treeModes[state.mode];
 return `<button type="button" class="btn tree-choose" data-act="treeSelect" title="切换谱系视图" aria-label="谱系视图，当前为${lab}">${ic(icn,17)}<span>${lab}</span>${ic('down',13)}</button>`
}
actions.treeSelect=()=>{
 let choices=Object.entries(treeModes).map(([key,[ico,title,desc]])=>`<button class="mode-row ${state.mode===key?'choice':''}" data-act="treeMode" data-v="${key}" aria-pressed="${state.mode===key}"><i>${ic(ico,24)}</i><span><b>${title}</b><small>${desc}</small></span>${ic(state.mode===key?'check':'right',17)}</button>`).join('');
 showPanel('谱系视图',`<div class="mode-menu">${choices}</div>${state.mode==='roots'?'<p class="source-note">同一位祖先可能经不同支系重复出现。未查明的支系留空。代数包括当前人物。</p>':''}`,'mode-panel');
};
actions.treeMode=v=>{if(!Object.hasOwn(treeModes,v))return;if(v!==state.mode){saveTree();state.office='';state.house=''}state.mode=v;render()};
actions.stepTree=()=>{if(treeTrail.length){Object.assign(state,treeTrail.pop());render()}};
actions.refocus=q=>{if(P[q])setFocus(q,'',null,state.mode==='roots'?'roots':'family')};
actions.depth=v=>{state.depth=clamp(+v,3,5);state.mode='roots';render()};
function trailBtn(){
 const last=treeTrail.at(-1);
 if(!last)return '';
 let label=last.q===state.q?'上一幅家谱':compactName(last.q);
 return `<button type="button" class="trail-back" data-act="stepTree" title="返回${esc(names(last.q))}的谱系" aria-label="返回${esc(names(last.q))}的谱系">${ic('back',16)}<span>${esc(label)}</span></button>`
}
function lineageChart(q,slim,w=el('treeArea')?.clientWidth||960,h=el('treeArea')?.clientHeight||620){
 const layers=state.depth||(slim?3:4);
 let deepest=0,maxX=0,missing=0,numNodes=0,leaves=0;
 const html=[],lines=[],uniqSeen=new Set();
 function layout(v,level){
  let kids=level+1<layers?P[v].p.map(t=>layout(t,level+1)):[];
  if(!kids.length)leaves++;
  if(level+1<layers)missing+=Math.max(2-kids.length,0);
  deepest=Math.max(deepest,level);numNodes++;uniqSeen.add(v);
  return {v,kids,level,x:0}
 }
 const top=layout(q,0);
 // Keep vertical fit independent of the length of the outer generations.
 const rows=deepest+1,compact=h/rows<107,mini=h/rows<80;
 const gap=clamp((w-8)/Math.max(2,leaves),slim?Math.min((w-8)/4,108):116,slim?158:202);
 const d=clamp(Math.floor((h-14)/rows)-(mini?40:compact?52:72),mini?38:compact?41:46,Math.min(90,gap*.82));
 const radius=level=>Math.round((level>1?d:level?Math.min(d+6,96):Math.min(d+(mini?8:compact?14:deepest>=3?21:38),124))/2);
 const topPad=radius(deepest)+(deepest?(mini?17:compact?20:30):67);
 const role=!!P[q].show&&!compact&&h/rows>126;
 const bottomPad=radius(0)+(mini?27:compact?45:role?83:57);
 const labelH=mini?23:compact?38:46;
 const step=clamp(Math.floor((h-topPad-bottomPad-6)/Math.max(1,deepest)),d+labelH+(mini?17:compact?19:32),244);
 const high=topPad+deepest*step+bottomPad+6,cy=high/2;
 // Start at the reader's end of the chart. A prolific branch must never
 // push both parents off a phone. Extend only the crowded upper rows.
 const nearGap=Math.min(Math.max(0,w-8)/4,slim?144:230);
 let row=[top];
 for(let level=1;level<=deepest;level++){
  const next=[],spacing=level===1?Math.max(gap,nearGap*2):level===2?Math.max(gap,nearGap):gap;
  for(const n of row)for(const [i,kid] of n.kids.entries()){
   kid.x=n.x+(i-(n.kids.length-1)/2)*spacing;
   next.push(kid)
  }
  if(level>2){
   const left=[],right=[];
   for(let i=0,j=next.length-1;i<next.length;i++,j--){
    left[i]=i?Math.max(next[i].x,left[i-1]+gap):next[i].x;
    right[j]=j<next.length-1?Math.min(next[j].x,right[j+1]-gap):next[j].x
   }
   next.forEach((n,i)=>n.x=(left[i]+right[i])/2)
  }
  row=next
 }
 function draw(n){
  const {v,kids,level,x}=n,y=(deepest-level)*step+topPad+3,r=radius(level);
  maxX=Math.max(maxX,Math.abs(x));
  const width=level===0?Math.min(280,w-18):level===1?Math.min((w-12)/2,196):Math.min(gap-9,196);
  html.push(nodeHTML(v,x,y,r,level===0?'central selected lineage':'above lineage','',width));
  kids.forEach(draw);
  if(!kids.length)return;
  const parentR=radius(level+1),ay=y-step,sourceBottom=ay+parentR+labelH;
  const crownHeight=isMonarch(P[v])?Math.min(mini?14:compact?16:27,Math.ceil(.25*r*2)+3):3;
  const upper=y-r-crownHeight;
  if(kids.length===2){
   const [l,rp]=kids,xa=l.x,xb=rp.x;
   const joined=P[l.v].m.includes(rp.v);
   lines.push(joined?`<path class="marriage" data-kin="${l.v} ${rp.v}" d="M${xa} ${ay-2}H${xb}M${xa} ${ay+2}H${xb}"/>`:`<path class="blood" data-kin="${l.v} ${rp.v}" d="M${xa} ${ay}H${xb}"/>`);
  }
  const origin=kids.length===2?(kids[0].x+kids[1].x)/2:kids[0].x;
  const start=kids.length===2?ay+4:sourceBottom;
  const ids=[v,...kids.map(n=>n.v)].join(' ');
  const turn=sourceBottom+(upper-sourceBottom)*.48;
  const route=x===origin?'V'+upper:`V${sourceBottom}C${origin} ${turn} ${x} ${turn} ${x} ${upper}`;
  lines.push(`<path class="blood" data-kin="${ids}" d="M${origin} ${start}${route}"/>`);
  if(kids.length===2)lines.push(`<path class="jewel" data-kin="${ids}" d="M${origin} ${ay-5}l5 5-5 5-5-5Z"/>`);
 }
 draw(top);

 const note=deepest?'':'<p class="root-empty" style="top:2px;margin:0">本谱暂未收录其父母</p>';
 return {svg:`<svg class="kin-lines" width="1" height="1" aria-hidden="true">${lines.join('')}</svg>`+html.join('')+note,wide:2*maxX+gap+6,high,cy,sp:'',layers,unique:uniqSeen.size,missing,repeated:numNodes-uniqSeen.size,compact,mini,role,gap}
}
function rootKeys(model){
 return `<div class="depth-bar"><button class="lineage-hint" title="查看祖谱说明" aria-label="查看祖谱说明，收录 ${model.unique} 人" data-act="lineageInfo">${ic('info',15)}<span>${model.unique} 人</span></button>${[3,4,5].map(i=>`<button type="button" class="${i===model.layers?'active':''}" data-act="depth" data-v="${i}" aria-pressed="${i===model.layers}">${i} 代</button>`).join('')}</div>`
}
actions.lineageInfo=()=>{
 let a=lineageChart(state.q,el('treeArea')?.clientWidth<=690);
 showPanel('如何读祖谱',`<article class="about"><p>从下方的${esc(names(state.q))}沿金线上溯。父母并列时，左侧为父系，右侧为母系。双线表示有记录的婚姻，单线只表示亲子关系。</p><p>本图选择 ${a.layers} 代，包含本人，共显示 ${a.unique} 位人物。${a.repeated?'其中有 '+a.repeated+' 个位置是经不同路径出现的同一人。':''}缺少记录的分支会提前结束。</p><p>点开肖像可以阅读档案，或将祖辈设为新的起点，继续向前追溯。祖谱较宽时，可拖动图面或缩小查看。</p></article>`,'mode-panel')
};


function childControls(info){
 const {start,end,total,perPage}=info;
 const turn=(next)=>`<button aria-label="${next?'下一组子女':'上一组子女'}" data-act="childPage" data-v="${next?end:Math.max(0,start-perPage)}" ${next?end>=total?'disabled':'':start===0?'disabled':''}>${ic(next?'right':'left',15)}</button>`;
 return `<div class="depth-bar child-controls">${total>perPage?turn(false):''}<button type="button" class="child-count" data-act="childList" title="打开子女名册" aria-label="子女名册，共 ${total} 人，当前第 ${start+1} 至 ${end} 人">${ic('index',16)}<span>子女</span><b class="digits">${start+1}–${end} / ${total}</b></button>${total>perPage?turn(true):''}<button type="button" data-act="moreChildren" title="收起子女" aria-label="收起子女">${ic('close',15)}</button></div>`
}
function listChildren(p,info){
 if(!info)return;
 const body=p.ch.map((v,i)=>{
  const r=P[v],other=r.p.find(v=>v!==p.id);
  const desc=other?relation(v,other)+' · '+P[other].n:'另一方未录';
  return `<div class="roll-entry ${info.shown.includes(v)?'viewed':''}"><span class="digits">${i+1}</span>${personLine(v,desc)}</div>`
 }).join('');
 showPanel('子女名册',`<div class="roll-intro">${esc(p.n)}的子女 · 共 ${info.total} 人</div><p class="muted">依出生先后排列，生年不详者排在末尾。浅金色标出图中正在显示的子女。点选姓名可查看档案。</p><div class="roll">${body}</div>`,'roll-panel')
}
