'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
const site=path.resolve(process.argv[2]||path.join(__dirname,'../dist'));
const base=pathToFileURL(path.join(site,'index.html')).href;
const output=process.env.CAPTURE_DIR;if(output)fs.mkdirSync(output,{recursive:true});
(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST||undefined});
const errors=[];
const server=require('node:http').createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 const name=path.resolve(site,'.'+url.pathname);
 if(!name.startsWith(site+path.sep)||!fs.existsSync(name)||!fs.statSync(name).isFile()){res.writeHead(404);res.end();return}
 const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2'};
 res.setHeader('Content-Type',(types[path.extname(name)]||'text/plain'));
 fs.createReadStream(name).pipe(res)
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const local='http://127.0.0.1:'+server.address().port+'/index.html';
try{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,locale:'zh-CN',reducedMotion:'reduce'});
 page.setDefaultTimeout(5500);
 page.on('pageerror',e=>errors.push(e.stack?.slice(0,260)));
 const status=k=>output?page.screenshot({path:path.join(output,k+'.png')}):Promise.resolve();
 const wait=()=>page.waitForTimeout(135),$=s=>page.locator(s).first();
 let release;
 const gate=new Promise(resolve=>release=resolve);
 await page.route('**/atlas.js',async r=>{await gate;await r.continue()},{times:1});
 const first=page.goto(base);await page.waitForSelector('#opening strong');await status('loading');release();await first;await wait();
 const dev=await page.context().newCDPSession(page);
 const touch=(type,points)=>dev.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],id)=>({x,y,id}))});
 const swipe=async(x,y,dx,dy)=>{
  await touch('touchStart',[[x,y]]);
  for(let i=1;i<=9;i++)await touch('touchMove',[[x+dx*i/9,y+dy*i/9]]);
  await touch('touchEnd',[]);await wait()
 };
 const pinch=async (host)=>{
  const r=await $(host).boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2;
  let start=parseInt(await $('#pct').innerText());
  await touch('touchStart',[[x-38,y],[x+38,y]]);
  for(let i=1;i<7;i++)await touch('touchMove',[[x-38-i*11,y],[x+38+i*11,y]]);
  await touch('touchEnd',[]);await wait();let now=parseInt(await $('#pct').innerText());
  assert.ok(now>start*1.2,host+' pinch '+start+'→'+now)
 };
 await pinch('#treeArea');
 await $('.zoom-strip [data-v="fit"]').tap();await wait();
 await $('.selected .node-main').tap();await wait();
 const old=await $('#profile').boundingBox(),bar=await $('.sheet-handle').boundingBox();
 await swipe(193,bar.y+6,0,-107);const high=await $('#profile').boundingBox();
 assert.ok(high.height>old.height+40,'sheet expansion');await status('expanded');
 await swipe(193,high.y+6,0,126);await wait();
 await swipe(193,(await $('#profile').boundingBox()).y+6,0,122);
 assert.equal(await $('#profile').isVisible(),false);console.log('Touch actions OK · tree zoom, panel expand/collapse/dismiss');
 await page.goto(base+'#map/1871/pr/1871/1815/50');await page.waitForSelector('#cutInput');await wait();
 const handle=await $('.grip').boundingBox();
 await swipe(handle.x+16,handle.y+15,90,0);
 assert.ok((await page.evaluate(()=>state.cut))>66);
 await $('#cmpToggle').tap();await wait();await pinch('#mapArea');
 await page.goto(base+'#map/1715/pr/1714');await wait();await page.click('#layerToggle');
 const relief=await page.evaluate(()=>({depth:document.querySelector('#cartography .land-depth')?.getAttribute('transform'),depthOpacity:getComputedStyle(document.querySelector('.land-depth')).opacity,depthPointer:getComputedStyle(document.querySelector('.land-depth')).pointerEvents,gradient:!!document.querySelector('#cartography #relief-light'),light:!!document.querySelector('#cartography .terrain-light'),basin:document.querySelector('#cartography .basin')?.getAttribute('href')}));
 assert.deepEqual(relief,{depth:'translate(0 2.5)',depthOpacity:'0.22',depthPointer:'none',gradient:true,light:true,basin:'art/relief.webp'});
 await page.uncheck('[data-layer=relief]');
 assert.deepEqual(await page.evaluate(()=>[getComputedStyle(document.querySelector('.basin')).display,getComputedStyle(document.querySelector('.terrain-light')).display]),['none','none']);
 await page.check('[data-layer=relief]');
 await page.uncheck('[data-layer=towns]');await page.click('#layerToggle');await wait();
 assert.equal(await page.locator('.map-town:visible').count(),0);
 await page.click('#layerToggle');await page.check('[data-layer=towns]');await page.click('#layerToggle');
 const footprint=await page.evaluate(()=>document.querySelector('.map-piece[data-area=bav]')?.getBBox().width||0);
 assert.ok(footprint>0);
 await page.evaluate(()=>document.querySelector('.map-piece[data-area=bav]').dispatchEvent(new MouseEvent('click',{bubbles:true})));
 assert.equal(await page.evaluate(()=>state.region),'bav');assert.ok((await $('#mapProfile').innerText()).includes('巴伐利亚'));assert.ok(await $('.map-history').count());
 console.log('Map OK · touch zoom, divider, layers, region and rulers');
 await page.goto(base+'#tree/Q2677/family/-/0/0/0');await page.waitForFunction(()=>state.view==='tree'&&state.q==='Q2677');await page.click('[data-act=changeSpouse]');await page.click('[data-act=spouse][data-v=Q61448]');await wait();
 assert.equal(await page.evaluate(()=>getSpouse(state.q)),'Q61448');
 assert.ok(await page.evaluate(()=>!document.querySelector('.tree-node.below')));
 await page.click('[data-act=moreChildren]');await wait();
 assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.kin-lines .blood')].every(n=>!n.dataset.kin.includes('Q61448')||!n.dataset.kin.includes('Q2677'))));
 console.log('Multiple marriages OK · no false second-parent attribution');
 await page.goto(base+'#tree/Q105013');await wait();
 const stats=await page.evaluate(()=>{
  state.depth=5;const failures=[],orphan=all.find(q=>!P[q].p.length&&!P[q].m.length&&!P[q].ch.length&&!P[q].sib.length);
  const yearIssues=[];
  for(let year=718;year<=1945;year++){
   const list=termsForYear(year),keys=uniq(list.map(t=>t.k)),k=featuredRegion(year,keys);
   const snap=snapshotFor(year,k);
   if(year>=768&&!mapYears.includes(snap)||year<768&&snap||k!=='all'&&!Object.hasOwn(G.places,k)||!commentaryFor(year))yearIssues.push(year)
  }
  for(const q of all){
   try{
    const model=chartContent(q,390,546);
    if(!model.svg||/NaNpx|Infinitypx|undefinedpx/.test(model.svg)||model.sp&&!P[q].m.includes(model.sp))failures.push(q);
    const lineage=lineageChart(q,true,390,546);
    if(!lineage.svg||/(?:NaN|Infinity|undefined)(?:px|[ ,]|")/.test(lineage.svg.replace(/data:image\/[^"]+/g,""))||!Number.isFinite(lineage.cy))failures.push('roots:'+q);
    if(!P[q].t)continue;
    const t=leadingTerm(P[q]);
    if(t&&(!Number.isFinite(t.a)||!Number.isFinite(t.b)))failures.push(q);
    if(t&&!t.deputy)contemporaries(P[q]);
    archiveHeading(P[q]);bioChronology(P[q])
   }catch(e){failures.push([q,e.message])}
  }
  for(const k of jurisdictions){try{successionRows(k)}catch(e){failures.push([k,e.message])}}
  return {failures:failures.slice(0,10),yearIssues,orphan,roles:jurisdictions.length}
 });
 assert.deepEqual(stats.failures,[]);assert.deepEqual(stats.yearIssues,[]);
 console.log('All 3,972 family and ancestry layouts,',stats.roles,'jurisdictions and 1,228 year queries OK');
 await page.goto(base+'#tree/'+stats.orphan);await wait();
 assert.equal(await $('.isolated').isVisible(),true);await status('missing-family');
 await page.goto(base+'#map/1715/pr');await wait();
 const sheets=await page.evaluate(()=>mapYears);
 for(const y of sheets){
  await page.evaluate(year=>actions.sheetPick(String(year)),y);
  const m=await page.evaluate(()=>[state.sheet,document.querySelectorAll('#zones .map-piece').length,document.querySelector('#baseYear').textContent]);
  assert.equal(m[0],y);assert.ok(m[1]>0);assert.ok(m[2].includes(String(y)))
 }
 console.log('Rendered all',sheets.length,'reference sheets');
 await page.goto(base+'#map/1786/pr');await wait();
 assert.ok((await $('#mapProfile').innerText()).includes('8 月 17 日'));
 assert.equal(await page.locator('.succession-refs a').count(),2);
 assert.deepEqual(await page.locator('.map-result .map-card').evaluateAll(nodes=>nodes.slice(0,2).map(n=>n.dataset.v)),['Q33550','Q152229']);
 await page.click('.compare-sides');await page.waitForSelector('#routeBox');
 await page.click('[data-act=pairMode][data-v=kin]');
 assert.deepEqual(await page.locator('.step-card').evaluateAll(nodes=>nodes.map(n=>n.dataset.v)),['Q33550','Q213658','Q152229']);
 console.log('1786 succession and source links OK');
 await page.close();
 const failure=await browser.newPage({viewport:{width:1024,height:768}});failure.setDefaultTimeout(5000);
 await failure.route('**/atlas.js',r=>r.abort(),{times:1});
 await failure.goto(local);await failure.waitForSelector('#opening button:visible');
 if(output)await failure.screenshot({path:path.join(output,'error.png')});
 await failure.click('#opening button');await failure.waitForSelector('.selected .face');
 await failure.route('**/gallery/*.js',r=>r.abort());
 await failure.goto(local+'#tree/Q9439/family/-/0/0/0');await failure.waitForSelector('#retryVolume');
 if(output)await failure.screenshot({path:path.join(output,'partial.png')});
 await failure.unroute('**/gallery/*.js');await failure.click('#retryVolume');
 await failure.waitForFunction(()=>document.querySelectorAll('.image-unavailable').length===0&&[...document.querySelectorAll('.tree-node img')].every(i=>i.complete&&i.naturalWidth>0));
 await failure.close();
 console.log('Resource fallback OK · missing data and volume, retry and recovery');
 assert.deepEqual(errors,[])
}finally{server.close();await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

