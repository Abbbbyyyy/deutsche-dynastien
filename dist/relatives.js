"use strict";
const relationModes={kin:'亲缘路径',blood:'共同祖先',compare:'人物对照'};
function ancestorsOf(q){
 const dist=new Map([[q,[0,'']]]),walk=[q];
 for(let i=0;i<walk.length;i++){
  const now=walk[i];
  for(const next of P[now].p){
   if(dist.has(next))continue;
   dist.set(next,[dist.get(now)[0]+1,now]);walk.push(next)
  }
 }
 return dist
}
function sameAncestor(a,b){
 const left=ancestorsOf(a),right=ancestorsOf(b);
 const trace=(d,q)=>{let p=[];for(let cur=q;cur;cur=d.get(cur)[1])p.push(cur);return p};
 let hits=[...left].filter(([q])=>right.has(q)).map(([q,[x]])=>[q,x,right.get(q)[0]]);
 hits.sort((a,b)=>a[1]+a[2]-b[1]-b[2]||Math.max(a[1],a[2])-Math.max(b[1],b[2])||byYear(a[0],b[0]));
 if(!hits.length)return null;
 const [q,x,y]=hits[0],chain=trace(left,q).reverse().map((id,i)=>[id,i?'parent':null]).concat(trace(right,q).slice(1).map(id=>[id,'child']));
 const alternatives=hits.filter(t=>t[1]===x&&t[2]===y).map(u=>u[0]);
 return {a,b,q,x,y,chain,alternatives}
}
function siblingRelation(a,b){
 const p=P[a].p,q=P[b].p,shared=p.filter(z=>q.includes(z));
 if(p.length===2&&q.length===2&&shared.length===1)return P[shared[0]].s===1?'同父异母':'同母异父';
 return ''
}
function ancestryShort(a,b){
 const r=sameAncestor(a,b);
 if(!r)return '尚未找到共同祖先';
 let {q,x,y,alternatives}=r;
 if(sibs(a).includes(b))return siblingRelation(a,b)+relation(a,b);
 function older(q,x){return [null,P[q].s===1?'父亲':'母亲',P[q].s===1?'祖父或外祖父':'祖母或外祖母',P[q].s===1?'曾祖父辈':'曾祖母辈'][x]||'相隔 '+x+' 代的直系先祖'}
 if(!x)return compactName(a)+'是'+compactName(b)+'的'+older(a,y);
 if(!y)return compactName(b)+'是'+compactName(a)+'的'+older(b,x);
 return '按现有记录，最近的共同祖先为'+alternatives.slice(0,2).map(n=>compactName(n)).join('、')+'，分别上溯 '+x+' 代和 '+y+' 代'
}
function relationSummary(a,b){
 if(P[a].m.includes(b))return '两人有婚姻记录';
 if(P[a].near.includes(b))return names(b)+'是'+names(a)+'的'+siblingRelation(a,b)+relation(a,b);
 const family=sameAncestor(a,b);
 if(family&&(!family.x||!family.y)){
  const [anc,desc,dist]=family.x?[b,a,family.x]:[a,b,family.y];
  if(dist===2){
   const parent=family.chain[1][0],maternal=P[parent].s!==1;
   return compactName(anc)+'是'+compactName(desc)+'的'+(maternal?'外':'')+(P[anc].s===1?'祖父':'祖母')
  }
  return compactName(anc)+'是'+compactName(desc)+'的直系先祖，相隔 '+dist+' 代'
 }
 if(family&&family.x===1&&family.y===2){
  let q=family.chain.at(-2)[0],term=relation(q,a);
  return compactName(a)+'是'+compactName(b)+(P[q].s===1?'父亲':'母亲')+'的'+siblingRelation(q,a)+term
 }
 if(family)return ancestryShort(a,b);
 return path(a,b).length?'两人可由亲属和婚姻记录相连':'现有记录未显示亲属关系'
}
function sharedYears(a,b){
 const left=P[a],right=P[b];
 let from=Math.max(num(left.b),num(right.b)),until=Math.min(num(left.d),num(right.d));
 const both=[left.b,right.b,left.d,right.d].every(x=>num(x));
 const shared=[];
 for(const [k,x,y]of left.t||[])for(const [h,m,n]of right.t||[]){
  if(k==='cons'||h==='cons')continue;
  let a=Math.max(m,x),b=Math.min(y,n);if(a<=b)shared.push([a,b])
 }
 const lines=[];
 for(const [s,e] of shared.sort(([x],[y])=>x-y)){
  if(!lines.length||lines.at(-1)[1]+1<s)lines.push([s,e]);
  else lines.at(-1)[1]=Math.max(lines.at(-1)[1],e)
 }
 return {alive:both?until>=from?when(from,until)+' 年':'生活年代没有交集':'生卒年不全',shared:lines.map(([a,b])=>when(a,b)).join('、')}
}
function comparePeople(a,b){
 const metrics=sharedYears(a,b);
 const portrait=q=>`<div class="pair-person"><button data-act="found" data-v="${q}">${med(q)}<strong>${esc(names(q))}</strong><span class="digits">${life(q)}</span></button><div>${esc(P[q].h||label(q))}</div></div>`;
 const bar=q=>{let p=P[q];return `<div class="pair-measure">${(p.t||[]).map(([k,x,y,t],i)=>`<div><strong>${esc(t)}</strong><span class="digits">${when(x,y)}</span>${k!=='cons'?iconBtn('pin','打开对应任期的地图','mapAt',q+'/'+i):''}</div>`).join('')||'<p class="muted">未录任期</p>'}</div>`};
 const detail=q=>`<div><p>${esc(P[q].bio||shortNote(q))}</p>${P[q].events?.length?`<details><summary>生平纪事 · ${P[q].events.length} 条</summary>${P[q].events.map(t=>`<p>${esc(t)}</p>`).join('')}</details>`:''}<button class="text-link" data-act="found" data-v="${q}">查看档案 ${ic('right',14)}</button></div>`;
 return `<div class="compare-results"><div class="pair-cells faces-pair">${portrait(a)}${portrait(b)}</div>
 <div class="compare-bridge"><b>${esc(relationSummary(a,b))}</b>
 <div>${metrics.alive.endsWith('年')?'生命年表交集　':''}${esc(metrics.alive)}${metrics.shared?`<br>任期涉及的相同年份　${metrics.shared} 年`:''}</div>
 ${metrics.shared?'<small>按整年比对，同年交接无法据此认定为共治。</small>':''}</div>
 <h3>任期与头衔</h3><div class="pair-cells">${bar(a)}${bar(b)}</div>
 <h3>人物经历</h3><div class="pair-cells pair-text">${detail(a)}${detail(b)}</div></div>`
}
function routePanel(from=state.q,to='',mode='kin'){
 if(!Object.hasOwn(relationModes,mode))mode='kin';
 const inputBox=(i,q)=>`<div class="route-field"><label for="path${i}">${i===0?'第一位':'第二位'}</label><div class="inputbox">${ic('search')}<input autocomplete="off" id="path${i}" data-q="${q}" placeholder="查找人物" value="${q?esc(P[q].n):''}"></div><div id="pathChoice${i}" class="choice"></div></div>`;
 showPanel("亲缘与对照",`<div class="pair-search">${inputBox(0,from)}${iconBtn('flip','交换两人','switchRoute')}${inputBox(1,to)}</div>
 <div id="matches"></div><div id="examples" class="suggestions examples"><span>试一试</span><button data-act="case" data-v="Q33550/Q152229">腓特烈大帝与继任者</button><button data-act="case" data-v="Q9439/Q2677">维多利亚与威廉二世</button><button data-act="case" data-v="Q3044/Q2677">查理曼与末代德皇</button></div>
 <div class="pair-modes">${Object.entries(relationModes).map(([k,n])=>`<button data-act="pairMode" data-v="${k}">${n}</button>`).join('')}</div><div id="routeBox" aria-live="polite"></div>`,'path-panel');
 let view=mode;
 function selected(i,q){
  const input=el('path'+i);input.dataset.q=q;input.value=q?P[q].n:'';
  el('pathChoice'+i).innerHTML=q?`<span>${esc(P[q].h||label(q))} · ${life(q)}</span>`:'';
  el('matches').innerHTML=''
 }
 let chosenAncestor='';
 function result(){
  let a=el('path0').dataset.q,b=el('path1').dataset.q;
  const box=el('routeBox');
  for(const tab of $$('.pair-modes button',panel))tab.setAttribute('aria-pressed',String(tab.dataset.v===view));
  el('examples').hidden=!!(a&&b);
  if(!a||!b){
   const prompt={kin:'选择两位人物，追踪由亲子、手足和婚姻相连的最短路径。',blood:'沿两人的父母逐代上溯，寻找记录中最近的共同祖先。',compare:'并排查看两人的家族、头衔、在位年代与事迹。'};
   box.innerHTML=`<p class="muted explain">${prompt[view]}</p>`;
   return
  }
  if(a===b){box.innerHTML='<p class="empty">两个名字对应同一人。请改选其中一位。</p>';return}
  if(view==='compare'){box.innerHTML=comparePeople(a,b);return}
  let steps=path(a,b,false,true),political=false;
  let desc='',head='',meta='';
  if(view==='blood'){
   const shared=sameAncestor(a,b);
   if(!shared){
    box.innerHTML=`<p class="empty">当前资料未能由两人的父母向上追溯到同一位祖先。<br>这不排除尚未收录的血缘关系。</p><button class="btn wide" data-act="pairMode" data-v="kin">查看亲缘与婚姻路径</button>`;
    return
   }
   steps=shared.chain;head='共同祖先';desc=relationSummary(a,b);
   if(!shared.x||!shared.y)head='直系传承';
   if(shared.alternatives.length>1){
    if(shared.alternatives.includes(chosenAncestor)){
     let x=ancestorsOf(a),y=ancestorsOf(b);
     const trace=(m,n)=>{let a=[];for(let q=n;q;q=m.get(q)[1])a.push(q);return a};
     steps=trace(x,chosenAncestor).reverse().map((id,i)=>[id,i?'parent':null]).concat(trace(y,chosenAncestor).slice(1).map(id=>[id,'child']))
    }
    meta=`<div class="common-list">${shared.alternatives.map(q=>`<button class="token" aria-pressed="${q===(chosenAncestor||shared.q)}" data-act="viaAncestor" data-v="${q}">经${esc(names(q))}</button>`).join('')}</div>`
   }
   desc+='。仅按本站已收录的亲子关系推算。'
  }else{
   if(!steps.length){steps=path(a,b,true,true);political=true}
   if(!steps.length){box.innerHTML='<p class="empty">现有收录范围内未发现可连接的记录。</p>';return}
   head=political?'政职关联路径':'亲缘路径';
   desc=political?'未找到亲缘路径。虚线表示先后任职或其他政职关联，不能据此推断血缘。':steps.some(v=>v[1]==='mate')?'路径包含婚姻，不能由此推断直系血缘。可切换到“共同祖先”单独核对亲子记录。':relationSummary(a,b)+'。'
  }
  if(steps.length>=12)desc+=' 早期谱系多有缺失与争议，长路径仅供追索。';
  const pathCard=([q,k],i)=>`${i?`<div class="path-edge ${k}">${k==='post'?'政职关联':(k==='sib'?siblingRelation(steps[i-1][0],q):'')+relation(steps[i-1][0],q)}</div>`:''}<button class="step-card" data-act="found" data-v="${q}">${med(q)}<b>${esc(P[q].n)}</b><small>${life(q)}</small>${ic('right',16)}</button>`;
  box.innerHTML=`<div class="path-summary">${head}<span>${steps.length-1} 段关系</span></div><p class="muted">${esc(desc)}</p>${meta}
   <div class="path-flow">${steps.length>9?steps.slice(0,3).map(pathCard).join('')+`<details class="long-path"><summary>展开中间的 ${steps.length-6} 位人物</summary>${steps.slice(3,-3).map((s,i)=>pathCard(s,i+3)).join('')}</details>`+steps.slice(-3).map((s,i)=>pathCard(s,i+steps.length-3)).join(''):steps.map(pathCard).join('')}</div>`;
 }
 actions.choosePath=v=>{let [i,q]=v.split('/');chosenAncestor='';selected(i,q);result()};
 actions.switchRoute=()=>routePanel(el('path1').dataset.q,el('path0').dataset.q,view);
 actions.case=v=>routePanel(...v.split('/'),view);
 actions.pairMode=v=>{view=v;result()};
 actions.viaAncestor=v=>{chosenAncestor=v;result()};
 for(let i=0;i<2;i++){
  selected(i,i?to:from);
  const input=el('path'+i);
  input.onfocus=()=>input.select();
  input.oninput=()=>{
   input.dataset.q='';el('pathChoice'+i).innerHTML='';result();
   const arr=searchSet(input.value,9);
   el('matches').innerHTML=arr.map(q=>personLine(q,label(q),'choosePath').replace('data-v="'+q+'"','data-v="'+i+'/'+q+'"')).join('')||'<p class="muted">未找到这个名字。</p>'
  };
  input.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter'){e.preventDefault();$('#matches button')?.click()}if(e.key==='ArrowDown'){e.preventDefault();$('#matches button')?.focus()}}
 }
 result();if(!to)el("path1").focus()
}

