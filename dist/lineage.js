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
function lineageChart(q,slim){
 const layers=state.depth||(slim?3:4),gap=slim?141:179,step=slim?207:199;
 let deepest=0,maxX=0,missing=0,numNodes=0,leaves=0;
 const html=[],lines=[],uniqSeen=new Set();
 function layout(v,level){
  let kids=level+1<layers?P[v].p.map(t=>layout(t,level+1)):[];
  let index=kids.length?kids.reduce((a,b)=>a+b.index,0)/kids.length:leaves++;
  if(level+1<layers)missing+=Math.max(2-kids.length,0);
  deepest=Math.max(deepest,level);numNodes++;uniqSeen.add(v);
  return {v,kids,index,level}
 }
 const top=layout(q,0),center=top.index;
 function draw(n){
  const {v,kids,index,level}=n,x=(index-center)*gap,y=(deepest-level)*step+85,r=level===0?56:level===1?48:44;
  maxX=Math.max(maxX,Math.abs(x));
  html.push(nodeHTML(v,x,y,r,level===0?'central selected lineage':'above lineage'));
  kids.forEach(draw);
  if(!kids.length)return;
  const parentR=level===0?48:44,ay=y-step,sourceBottom=ay+parentR+65,upper=y-r-3;
  if(kids.length===2){
   const [l,rp]=kids,xa=(l.index-center)*gap,xb=(rp.index-center)*gap;
   const joined=P[l.v].m.includes(rp.v);
   lines.push(joined?`<path class="marriage" data-kin="${l.v} ${rp.v}" d="M${xa} ${ay-2}H${xb}M${xa} ${ay+2}H${xb}"/>`:`<path class="blood" data-kin="${l.v} ${rp.v}" d="M${xa} ${ay}H${xb}"/>`);
   lines.push(`<path class="blood" data-kin="${[v,...kids.map(n=>n.v)].join(' ')}" d="M${x} ${ay+4}V${upper}"/><path class="jewel" data-kin="${[v,...kids.map(n=>n.v)].join(' ')}" d="M${x} ${ay-6}l6 6-6 6-6-6Z"/>`)
  }else lines.push(`<path class="blood" data-kin="${[v,...kids.map(n=>n.v)].join(' ')}" d="M${x} ${sourceBottom}V${upper}"/>`)
 }
 draw(top);
 const cy=deepest*step*.5+125;
 const note=deepest?'':'<p class="root-empty">本谱暂未收录其父母</p>';
 return {svg:`<svg class="kin-lines" width="1" height="1" aria-hidden="true">${lines.join('')}</svg>`+html.join('')+note,wide:Math.max(slim?470:690,2*maxX+gap+18),high:deepest*step+252,cy,sp:'',layers,unique:uniqSeen.size,missing,repeated:numNodes-uniqSeen.size}
}
function rootKeys(model){
 return `<div class="depth-bar"><button class="lineage-hint" title="查看祖谱说明" data-act="lineageInfo">${ic('info',15)}<span>${model.unique} 人</span></button>${[3,4,5].map(i=>`<button type="button" class="${i===model.layers?'active':''}" data-act="depth" data-v="${i}" aria-pressed="${i===model.layers}">${i} 代</button>`).join('')}</div>`
}
actions.lineageInfo=()=>{
 let a=lineageChart(state.q,el('treeArea')?.clientWidth<690);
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
