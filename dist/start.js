'use strict';
// Old links remain valid. Only public catalogue keys and view options go into
// the fragment. Saved items, recent history and free text stay on this device.
let hashTimer=0,restoring=false,lastWrite=0;
function fragment(){
 const args=[state.view];
 if(state.view==='tree'){
  args.push(state.q,state.mode,state.spouse||'-',state.full?'1':'0',state.depth||0,state.full?state.childStart||0:0);
  if(state.mode==='succession')args.push('office',state.office);
  if(state.mode==='alliances')args.push('house',state.house,state.partner||'-');
  if(state.mode==='web'&&state.cluster)args.push('branch',state.cluster)
 }
 if(state.view==='map'){
  args.push(state.year,state.region,state.sheet||0,state.pair||0,state.cut||50);
  if(state.pair&&state.diff)args.push('diff',state.diff)
 }
 if(state.view==='time')args.push(state.group,state.scope);
 if(currentProfile&&profile.open){
  args.push('bio',currentProfile);
  if(profile.classList.contains('reading'))args.push('read')
 }
 return '#'+args.map(x=>encodeURIComponent(x??'')).join('/')
}
function writeHash(){
 if(restoring)return;
 clearTimeout(hashTimer);
 const hash=fragment(),prior=location.hash;
 if(location.hash===hash)return;
 const commit=()=>{
  if(restoring||hash!==fragment()||location.hash!==prior)return;
  try{history.replaceState(history.state,'',hash);lastWrite=performance.now()}catch{}
 };
 const remaining=230-(performance.now()-lastWrite);
 if(remaining<=0||!lastWrite)commit();else hashTimer=setTimeout(commit,remaining)
}
function readLink(){
 clearTimeout(hashTimer);
 const bits=location.hash.slice(1,2500).split('/').map(v=>{try{return decodeURIComponent(v)}catch{return ''}});
 let [view,a,b,c,d]=bits;
 const person=bits.indexOf('bio'),detail=person!==-1?bits[person+1]:'';
 if(!Object.hasOwn(views,view))view='tree';
 restoring=true;
 try{
  treeTrail.length=0;pageTrail.length=0;
  document.body.classList.remove('immersive');
  state.view=view;
  Object.assign(state,{seek:'',diff:'',pair:0,office:'',house:'',partner:'',cluster:'',sheet:0});
  if(view==='tree'){
   state.q=Object.hasOwn(P,a)?a:K.p1_1;
   state.mode=Object.hasOwn(treeModes,b)?b:'family';
   state.depth=[3,4,5].includes(+bits[5])?+bits[5]:0;
   state.ep=epFor(state.q);state.spouse=P[state.q].m.includes(c)?c:'';
   state.full=d==='1'&&P[state.q].ch.length>0;
   state.childStart=state.full?clamp(Math.floor(+bits[6])||0,0,P[state.q].ch.length-1):0;
   if(bits[7]==='office'&&jurisdictions.includes(bits[8]))state.office=bits[8];
   if(bits[7]==='house'&&marriageGroups.has(bits[8])){
    state.house=bits[8];state.partner=houses.includes(bits[9])?bits[9]:''
   }
   if(bits[7]==='branch'&&['kin','house'].includes(bits[8]))state.cluster=bits[8]
  }
  if(view==='map'){
   state.year=clamp(Math.round(Number(a))||1715,718,1945);
   state.region=b==='all'||Object.hasOwn(G.places,b)?b:'';
   state.ep=mapEpoch(state.year,state.region);
   const fallback=snapshotFor(state.year,state.region);
   state.sheet=mapYears.includes(+c)&&(+c===state.year||+c===fallback)?+c:fallback;
   state.snapYear=state.year;
   state.pair=state.sheet&&mapYears.includes(+d)&&+d!==state.sheet?+d:0;
   state.cut=clamp(Math.round(+bits[5])||50,8,92);
   if(bits[6]==='diff'&&commonUnits(state.sheet,state.pair).includes(bits[7]))state.diff=bits[7]
  }
  if(view==='time'){
   const grp=bookGroups.find(k=>k[0]===a)||bookGroups[0];
   state.group=grp[0];state.scope=grp[2].includes(b)?b:'all';state.filter=''
  }
  render();
  if(Object.hasOwn(P,detail)){openPerson(detail);if(bits[person+2]==='read')setReading(true)}
 }finally{restoring=false}
}
window.addEventListener('hashchange',readLink);
document.addEventListener('error',ev=>{
 const img=ev.target;if(img.tagName==='IMG'&&img.closest('.face,.mini,.bio-face,.biography-plate')){
  const el=document.createElement('span');el.setAttribute('role','img');el.setAttribute('aria-label','图像加载失败');el.className='unknown';el.innerHTML=ic('portrait',38);img.replaceWith(el)
 }
},true);
document.addEventListener('scroll',hideTip,true);
window.addEventListener('resize',hideTip);
readLink();
el('opening')?.remove();

