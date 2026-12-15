'use strict';
try {
 if(localStorage.getItem('dynasties.theme')==='night'){
  document.documentElement.dataset.theme='night';
  document.querySelector('meta[name=theme-color]').content='#142623';
 }
}catch{}
window.addEventListener('DOMContentLoaded',()=>{
 const cover=document.getElementById('opening');
 if(!cover)return;
 cover.querySelector('small').textContent='图谱未能完整载入。请检查网络或解压后的文件。';
 const retry=cover.querySelector('button'); retry.hidden=false;retry.onclick=()=>location.reload();
});
