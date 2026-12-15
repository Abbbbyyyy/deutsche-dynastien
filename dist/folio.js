"use strict";
// User-owned bookmarks stay on this device. Reading history lives only in the open tab.
const shelfKey="deutsche-dynastien:favourites:v1";
let shelf=[],recent=[],saveAvailable=true;
try{
 const saved=JSON.parse(window.localStorage.getItem(shelfKey)||'[]');
 if(Array.isArray(saved))shelf=uniq(saved.filter(q=>typeof q==='string'&&Object.hasOwn(P,q)))
}catch{saveAvailable=false}
function noteRead(q){recent=[q,...recent.filter(v=>v!==q)].slice(0,60)}
function bookmarkBtn(q){
 const active=shelf.includes(q),label=active?'取消收藏':'收藏人物';
 return `<button type="button" class="square bookmark ${active?'on':''}" data-act="bookmark" data-v="${q}" aria-pressed="${active}" aria-label="${label}" title="${label}">${ic(active?'saved':'save',19)}</button>`
}
actions.bookmark=(q,b)=>{
 if(!P[q])return;
 const saved=shelf.includes(q);
 shelf=saved?shelf.filter(v=>v!==q):[q,...shelf];
 if(saveAvailable){try{window.localStorage.setItem(shelfKey,JSON.stringify(shelf))}catch{saveAvailable=false}}
 b.outerHTML=bookmarkBtn(q);
 const n=$('.profile-top .bookmark');
 if(n)n.focus({preventScroll:true});
 const note=el('shelfNotice');
 if(note){note.textContent=saved?'已取消收藏':saveAvailable?'已收入本机收藏':'暂存于当前页面';note.classList.add('show');setTimeout(()=>note.classList.remove('show'),1850)}
 if(state.view==='people'&&['shelf','recent'].includes(state.category))showIndex()
};
function detailImage(q){
 if(!C[q])return `<span class="bio-face">${photo(q)}</span>`;
 return `<button type="button" class="bio-face bio-photo" data-act="artView" data-v="${q}" title="放大图像并查看出处" aria-label="放大${esc(names(q))}的图像，查看出处">${photo(q)}<i>${ic('expand',15)}</i></button>`
}
actions.artView=q=>{
 if(!C[q])return;
 let p=P[q];
 showPanel('图像档案',`<figure class="art-study"><div class="${plates[q]?'full-plate':''}">${studyImage(q)}</div><figcaption><b>${esc(names(q))}</b><span>${life(q)}</span></figcaption></figure><p class="art-description">${esc(artInfo(q))}</p><div class="art-source"><div class="caption">原始图像与授权</div>${creditLink(C[q])}</div>`,'art-panel')
};
function stepEvent(q,event){
 const m=event.match(/^(\d{3,4})\s+(.+)/);if(!m)return '';
 const y=+m[1],link=y>=718&&y<=1945;
 const year=link?`<button type="button" class="digits event-year" data-act="eventYear" data-v="${q}/${y}" title="查看 ${y} 年地图" aria-label="切换到 ${y} 年的历史地图">${y}${ic('pin',12)}</button>`:`<span class="digits">${y}</span>`;
 return `<div class="event">${year}<p>${num(P[q].d)&&y>num(P[q].d)?'<span class="posthumous">身后</span>':''}${esc(m[2])}</p></div>`
}
actions.eventYear=v=>{
 const [q,ds]=v.split('/'),y=+ds;if(!P[q]||!(718<=y&&y<=1945))return;
 const active=termsForYear(y),keys=uniq(active.map(t=>t.k)),p=P[q];
 let role=p.t?.find(t=>t[0]!=='cons'&&t===p.show&&t[1]<=y&&t[2]>=y)||p.t?.find(t=>t[0]!=='cons'&&t[1]<=y&&t[2]>=y);
 let k=role?.[0];
 if(!k){
  const relative=active.find(t=>p.m.includes(t.q)&&mainkeys.includes(t.k))||active.find(t=>p.p.includes(t.q)&&mainkeys.includes(t.k));
  k=relative?.k||featuredRegion(y,keys)
 }
 if(y===1945&&[K.w4,K.pol7].includes(q))k='fl';
 Object.assign(state,{view:'map',q,ep:mapEpoch(y,k),year:y,region:k,sheet:0,pair:0,cut:48});
 render();
 if(!role)toast(`${y} 年 · 显示当时的政局与在任者`)
};
function shelfSummary(category){
 if(category==='recent')return '最近查看的 60 人仅保留在当前页面。';
 if(category==='shelf')return saveAvailable?'收藏仅保存在本机当前浏览器。':'浏览器未允许持久保存，收藏暂存于当前页面。';
 return ''
}
function shelfEmpty(category){
 if(state.search||state.portrait)return '当前条件下没有匹配的人物，请更换搜索词或关闭图像筛选。';
 if(category==='shelf')return '在人物档案右上方点选书签，便可在这里重新找到他或她。';
 if(category==='recent')return '还没有阅读记录。打开人物档案后，最近查看的人物会出现在这里。';
 return '请更换姓名、译名或筛选范围。'
}
actions.indexTo=v=>{Object.assign(state,{category:v,portrait:false,search:'',page:1});runView('people')};


function adjacentOffices(q){
 const p=P[q],offices=uniq((p.t||[]).map(t=>t[0]).filter(k=>k!=='cons'&&byRegion[k]?.some(t=>t.q!==q)));
 if(!offices.length)return '';
 const items=offices.map(k=>{
  const set=byRegion[k],first=set.findIndex(x=>x.q===q),last=set.findLastIndex(x=>x.q===q);
  const before=set.slice(0,first).reverse().find(t=>t.q!==q),after=set.slice(last+1).find(t=>t.q!==q);
  const link=(t,pre)=>t?`<button type="button" class="nearby" data-act="profile" data-v="${t.q}"><small>${pre?'较早':'较晚'} · <span class="digits">${when(t.a,t.b)}</span></small><b>${esc(names(t.q))}</b></button>`:'';
  return `<div class="nearby-row"><button class="text-link" data-act="officeTable" data-v="${k}">${esc(G.places[k][0])}年表 ${ic('right',13)}</button><div>${link(before,true)}${link(after,false)}</div></div>`
 }).join('');
 return `<details class="nearby-list"><summary>查阅同一地区或职衔的其他任期 ${ic('down',15)}</summary><p>按任期起年排列，可能出现共治、摄政、争位或长期间隔。</p>${items}</details>`
}
actions.officeTable=k=>{
 if(!byRegion[k])return;
 Object.assign(state,{view:'time',group:'all',scope:k,filter:''});document.body.classList.remove('immersive');render()
};

function objectFootnote(q){
 const records={Q571375:[['Albrecht III. (Brandenburg).jpg','印章图样'],['Brandenburgischer Pfeennig Albrecht III.png','任内铸造的银币']],Q1782077:[['Konrád Braniborský a choť.jpg','纪念康拉德与妻子的石刻']]};
 if(!records[q])return '';
 return `<p>其他留存物证</p><div class="sources">${records[q].map(([t,label])=>urlLink('https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(t.replace(/ /g,'_')),label)).join('')}</div>`
}
