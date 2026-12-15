'use strict';
// The opening family is in catalog.js. Keep every other plate in its original local volume.
const fetching=new Map();
function readPlate(q){
 if(ATLAS.embedded[q])return Promise.resolve(ATLAS.embedded[q]);
 const volume=portraitFiles[q];
 if(!volume)return Promise.resolve('');
 if(!fetching.has(volume)){
  fetching.set(volume,new Promise(resolve=>{
   let script=document.createElement('script');
   script.src='gallery/'+volume+'.js';
   script.onload=()=>resolve(true);
   script.onerror=()=>{fetching.delete(volume);script.remove();resolve(false)};
   document.head.append(script);
  }));
 }
 return fetching.get(volume).then(()=>ATLAS.embedded[q]||'');
}
function missingPhoto(img){
 const q=img.dataset.plate;
 if(!q||!img.isConnected)return;
 let box=document.createElement('span');
 box.className='unknown image-unavailable';
 box.setAttribute('role','img');box.setAttribute('aria-label',names(q)+'的图像未载入');
 box.innerHTML=ic('portrait',38);
 img.replaceWith(box);
 if(!el('retryVolume')){
  const btn=document.createElement('button');
  btn.id='retryVolume';btn.textContent='部分肖像未载入 · 重试';
  btn.onclick=()=>{btn.remove();for(const blank of $$('.image-unavailable')){const id=blank.dataset.id;blank.outerHTML=photo(id)}};
  document.body.appendChild(btn);
 }
 box.dataset.id=q;
}
function loadPlate(img){
 if(!img.isConnected||!img.dataset.plate)return;
 readPlate(img.dataset.plate).then(src=>{
  if(!img.isConnected)return;
  if(src){img.src=src;img.removeAttribute('aria-busy')}
  else missingPhoto(img);
 });
}
const visiblePlates=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){visiblePlates.unobserve(target);loadPlate(target)}
},{rootMargin:'160px'}):null;
new MutationObserver(records=>{
 for(const record of records){
  for(const [nodes,added] of [[record.removedNodes,false],[record.addedNodes,true]]){
   for(const node of nodes){
    if(node.nodeType!==1)continue;
    const matches=node.matches('img[data-plate][aria-busy]')?[node]:node.querySelectorAll('img[data-plate][aria-busy]');
    for(const img of matches){
     if(!added)visiblePlates?.unobserve(img);
     else if(visiblePlates)visiblePlates.observe(img);else loadPlate(img);
    }
   }
  }
 }
}).observe(document.body,{childList:true,subtree:true});
function studyImage(q){
 return plates[q]?`<img src="${plates[q]}" alt="${esc(names(q))}，完整画幅" data-large="${q}" draggable="false">`:photo(q);
}
document.addEventListener('error',event=>{
 const img=event.target;
 if(img.tagName!=='IMG')return;
 if(img.dataset.large){img.outerHTML=photo(img.dataset.large);event.stopImmediatePropagation()}
 else if(img.dataset.plate){missingPhoto(img);event.stopImmediatePropagation()}
},true);
