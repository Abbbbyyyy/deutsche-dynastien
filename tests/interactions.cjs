'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
const source=path.resolve(process.argv[2]||path.join(__dirname,'../dist')), single=source.endsWith('.html')&&!source.endsWith('index.html');
const base=pathToFileURL(fs.statSync(source).isFile()?source:path.join(source,'index.html')).href;
const output=process.env.CAPTURE_DIR;
if(output)fs.mkdirSync(output,{recursive:true});
const errors=[],report=[];
async function exercise(browser,size){
 const [width,height]=size.split('x').map(Number);
 const mobile=width<700;
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,locale:'zh-CN',reducedMotion:'reduce',deviceScaleFactor:1});
 p.setDefaultTimeout(4500);p.on('pageerror',e=>errors.push(size+' '+e.stack.slice(0,250)));
 const requests=[];
 await p.route(/^https?:/,r=>{errors.push(r.request().url());r.abort()});
 p.on('request',r=>{if(r.url().startsWith('file:'))requests.push(r.url())});
 const get=s=>p.locator(s).first(),click=s=>get(s).click(),esc=()=>p.keyboard.press('Escape');
 const text=s=>get(s).innerText();
 const settle=()=>p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
 const nav=async h=>{await p.goto(base+'#'+h);await p.waitForTimeout(100);await settle()};
 const snap=async k=>{if(output){await settle();await p.waitForTimeout(180);await p.screenshot({path:path.join(output,k+'-'+size+'.png')})}};
 const mode=async key=>{if(!await get('.tree-tabs').isVisible())await click('[data-act=treeSelect]');await click('[data-act=treeMode][data-v='+key+']:visible')};
 const hash=async value=>p.waitForFunction(v=>location.hash.includes(v),value);
 const noWide=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'viewport overflow');
 const assertOpen=async q=>{await p.waitForFunction(id=>currentProfile===id&&profile.open,q);await settle()};
 const setYear=async year=>{await p.fill('#yearEntry',String(year));await p.press('#yearEntry','Enter');await settle()};
 const key=(q)=>'.node-main[data-v="'+q+'"]';
 const record={size};
 try{
 await p.goto(base);await p.waitForSelector('.selected .face img');await settle();
 await p.waitForFunction(()=>[...document.querySelectorAll('.tree-node img')].every(i=>i.complete&&i.naturalWidth));
 assert.equal(await get('#opening').count(),0);
 record.centre=Math.round((await get('.selected .face').boundingBox()).width);
 record.spouse=Math.round((await get('.spouse .face').boundingBox()).width);
 record.parent=Math.round((await get('.above .face').boundingBox()).width);
 record.initialVolumes=requests.filter(s=>s.includes('/gallery/')).length;
 assert.equal(record.initialVolumes,0);
 if(width>=375&&height>=760){assert.ok(record.centre>=109&&record.centre<=131);assert.ok(record.spouse>=93&&record.spouse<=111)}
 assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.node-main')].every(n=>{let r=n.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+2&&r.x>=-1&&r.right<=innerWidth+1})));
 await noWide();await snap('tree');
 await get(key('Q33550')).hover();await p.waitForSelector('#tip:not([hidden])');
 const lit=await p.evaluate(()=>[...document.querySelectorAll('.kin-lit .node-main')].map(n=>n.dataset.v).sort());
 assert.deepEqual(lit,['Q105013','Q161131','Q33550']);
 assert.ok(await p.evaluate(()=>[...document.querySelectorAll('path.kin-lit')].every(n=>n.dataset.kin.includes('Q33550'))&&document.querySelectorAll('path.kin-lit').length>=2));
 await snap('kin');await p.mouse.move(2,1);
 await click(key('Q105013'));await assertOpen('Q105013');
 assert.equal(await p.evaluate(()=>profile.matches(':modal')||stage.inert),false);
 if(width>900){record.drawer=Math.round((await get('#profile').boundingBox()).width);assert.ok(record.drawer>=380&&record.drawer<=440)}
 await snap('quick');await click(key('Q33550'));await assertOpen('Q33550');
 await click('[data-act=personBack]');await assertOpen('Q105013');await esc();await p.waitForSelector('#profile',{state:'hidden'});
 await click(key('Q33550'));await assertOpen('Q33550');
 await click('[data-act=reading]');await hash('/bio/Q33550/read');
 assert.equal(await p.evaluate(()=>stage.inert),true);
 const peers=await text('#peers');for(const name of ['玛丽亚·特蕾西亚','路易十五','叶卡捷琳娜二世'])assert.ok(peers.includes(name),name);
 assert.match(await text('.life-office'),/1740–1786/);
 await p.waitForFunction(()=>document.querySelector('.biography-plate img').naturalWidth>210);
 await snap('biography');
 await click('[data-act=bioScroll][data-v=peers]');await settle();await snap('peers');
 await click('[data-act=bioScroll][data-v=bioAtlas]');await settle();
 const oldScroll=await p.evaluate(()=>profile.scrollTop);
 await click('.plate-map');await p.waitForSelector('#mapFrame');
 await click('[data-act=previousPage]');await assertOpen('Q33550');await p.waitForTimeout(180);
 assert.ok(await p.evaluate(()=>profile.classList.contains('reading')));
 assert.ok(Math.abs((await p.evaluate(()=>profile.scrollTop))-oldScroll)<24,'reader scroll return');
 await esc();await p.waitForSelector('#profile:not(.reading)[open]');await click('.bookmark');
 assert.equal(await get('.bookmark').getAttribute('aria-pressed'),'true');
 await esc();await p.waitForSelector('#profile',{state:'hidden'});
 await click('[data-act=theme]');await snap('night');
 await p.waitForFunction(()=>location.hash.startsWith('#tree/')&&!location.hash.includes('/bio/'));await p.reload();await p.waitForSelector('.node-main');
 assert.equal(await p.evaluate(()=>[rootPage.dataset.theme,shelf.includes('Q33550')].join('/')),'night/true');
 await click('[data-act=theme]');
 await nav('tree/Q9439/family/-/0/0/0/bio/Q9439');
 await click('#related [data-v="Q116728"]');await assertOpen('Q116728');
 await click('#related [data-v="Q2677"]');await assertOpen('Q2677');
 await esc();await p.waitForSelector('#profile',{state:'hidden'});
 await click('#stage [data-act=relation]');await click('[data-act=case][data-v="Q9439/Q2677"]');
 assert.deepEqual(await p.locator('.step-card').evaluateAll(nodes=>nodes.map(n=>n.dataset.v)),['Q9439','Q116728','Q2677']);
 await snap('route');await esc();
 await nav('tree/Q105013/family/-/0/0/0');
 await click('[data-act=moreChildren]');await settle();
 assert.ok(await p.evaluate(()=>state.full));await click('[data-act=childPage][aria-label="下一组子女"]');await settle();
 assert.ok(await p.evaluate(()=>state.childStart>0));await click('[data-act=moreChildren]');
 await mode('succession');await p.selectOption('#dynastyChoice','pr');
 await hash('/office/pr');assert.equal(await p.locator('[data-ruler="Q33550"]').count(),1);
 assert.match(await text('#dynastyRows'),/兄弟之子/);await snap('succession');
 await click('[data-act=kinBridge][data-v="Q33550/Q152229"]');assert.ok((await text('#routeBox')).includes('腓特烈'));await esc();
 await mode('alliances');await p.selectOption('#dynastyChoice','霍亨索伦');
 await p.selectOption('#marriedWith','汉诺威');await hash(encodeURIComponent('汉诺威'));
 assert.ok(await p.locator('.alliance').count());await p.reload();await p.waitForSelector('#marriedWith');
 assert.equal(await get('#marriedWith').inputValue(),'汉诺威');await click('[data-act=focusAlliance]');
 assert.ok(await p.evaluate(()=>!!state.spouse&&P[state.q].m.includes(state.spouse)));
 await mode('roots');await click('[data-act=depth][data-v="5"]');await settle();await snap('roots');
 assert.ok((await p.locator('.tree-node').count())>=5);
 const fitAncestors=async()=>p.evaluate(()=>{
  const area=document.querySelector('#treeArea').getBoundingClientRect();
  const nodes=[...document.querySelectorAll('.lineage .node-main')];
  const root=P[state.q],near=[state.q,...root.p,...root.p.flatMap(q=>P[q].p)];
  return nodes.filter(n=>{
   const r=n.getBoundingClientRect(),top=n.querySelector('.regalia')?.getBoundingClientRect().top??r.top;
   return top<area.top-2||r.bottom>area.bottom+2||near.includes(n.dataset.v)&&(r.left<area.left-2||r.right>area.right+2)
  }).map(n=>n.dataset.v)
 });
 assert.deepEqual(await fitAncestors(),[],'Ancestry should fit vertically');
 await nav('tree/Q33550/roots/-/0/5/0');await settle();
 assert.deepEqual(await fitAncestors(),[],'The first three generations should be in view');
 await click('[data-act=depth][data-v="3"]');await settle();
 assert.deepEqual(await fitAncestors(),[]);
 await mode('web');await click('[data-act=graphScope][data-v=house]');await hash('/branch/house');
 await click('[data-act=graphScope][data-v=kin]');await hash('/branch/kin');await snap('web');
 await click('[data-act=graphPeople]');await click('#graphMatches button');await p.waitForSelector('#panel',{state:'hidden'});
 await nav('tree/Q105013/family/-/0/0/0');
 await click('[data-act=tracks]');assert.equal(await p.locator('.track-group').count(),4);
 await p.selectOption('#trackSpan','400');
 assert.ok((await text('#tracks')).includes('神圣罗马帝国')&&(await text('#tracks')).includes('普鲁士王国'));
 await snap('tracks');await click('.track-entry.reign-bar');await p.waitForSelector('#profile[open]');assert.equal(await get('#timeTracks').count(),0);await esc();
 await p.keyboard.press('/');await p.fill('#finder','q33550');
 assert.equal(await p.locator('#searchResults .person-line').count(),1);
 await p.press('#finder','Enter');await assertOpen('Q33550');
 assert.equal(await get('[data-act=copyPerson]').getAttribute('aria-label'),'复制人物编号');
 assert.ok(await p.evaluate(()=>!profile.classList.contains('reading')),'Enter must not also activate a focus target in the profile');
 await esc();await p.waitForSelector('#profile',{state:'hidden'});
 await p.keyboard.press('/');await p.fill('#finder','七年战争');await p.waitForSelector('.resource-row');
 await p.fill('#finder','1888');await snap('lookup');await p.press('#finder','Enter');
 await p.waitForSelector('#mapFrame');
 assert.deepEqual(await p.evaluate(()=>[state.year,state.region]),[1888,'ger']);
 const rulers=await p.locator('.map-result .map-card').evaluateAll(ns=>ns.map(n=>n.dataset.v));
 assert.deepEqual(rulers.slice(0,3),['Q150652','Q58600','Q2677']);await snap('1888');
 await setYear(1715);
 assert.deepEqual(await p.evaluate(()=>[state.year,state.sheet]),[1715,1714]);
 assert.equal(await p.locator('#sheetRail button').count(),36);
 await p.selectOption('#placeSelect','pr');await snap('map');
 await click('[data-act=alternateSheet]');assert.deepEqual(await p.evaluate(()=>[state.year,state.sheet]),[1715,1715]);
 await click('[data-act=alternateSheet]');assert.equal(await p.evaluate(()=>state.sheet),1714);
 await click('.map-history summary');assert.ok((await text('.map-history')).includes('霍亨索伦'));
 await p.focus('#yearRange');await p.keyboard.press('ArrowRight');await settle();
 assert.equal(await get('#yearEntry').inputValue(),'1716');
 await setYear(1871);await p.selectOption('#placeSelect','pr');await click('#cmpToggle');await click('[data-act=mapSheet][data-v="cmp/1815"]');await snap('comparison');
 const line=await get('.cut-line').boundingBox();
 await p.mouse.move(line.x+1,line.y+line.height*.67);await p.mouse.down();await p.mouse.move(line.x+line.width+52,line.y+line.height*.68,{steps:4});await p.mouse.up();
 const cut=await p.evaluate(()=>state.cut);assert.ok(cut>50,'divider drag');
 await p.focus('#cutInput');await p.keyboard.press('ArrowLeft');assert.equal(await p.evaluate(()=>state.cut),cut-1);
 await click('[data-act=recenterCut]');assert.equal(await get('#cutInput').inputValue(),'50');
 await p.selectOption('#compareUnit','pr');await hash('/diff/pr');
 assert.equal(await p.locator('.border-difference').count(),1);
 await p.reload();await p.waitForSelector('#differenceLegend');assert.equal(await get('#compareUnit').inputValue(),'pr');await snap('changes');
 await click('[data-act=swapSheets]');assert.deepEqual(await p.evaluate(()=>[state.year,state.sheet,state.pair,state.diff]),[1815,1815,1871,'pr']);
 await setYear(751);assert.deepEqual(await p.evaluate(()=>[state.sheet,state.pair]),[0,0]);
 assert.ok(await get('#cmpToggle').isDisabled());
 await nav('map/1715/pr/1714/0/50');
 await p.locator('#mapArea').focus();await p.keyboard.press('+');await settle();
 assert.notEqual(await text('#pct'),'100%');
 await click('[data-act=view][data-v=people]');
 await p.fill('#ixSearch','NO_SUCH_RECORD_99999');await get('#cards .empty').waitFor();await snap('empty');
 await click('[data-act=resetFilter]');await p.selectOption('#ixGroup','shelf');
 assert.equal(await p.locator('#cards .index-card').count(),1);
 await click('[data-act=view][data-v=time]');await p.selectOption('#bookGroup','all');
 await p.fill('#timeFilter','1888');await snap('time');
 await p.keyboard.press('Escape');await noWide();
 await nav('tree/__proto__/constructor/%22/0/4/40/bio/__proto__');
 assert.equal(await p.evaluate(()=>state.mode==='family'&&!profile.open),true);
 await nav('map/bad/%E0%/2188/10000/150');assert.equal(await p.evaluate(()=>state.year),1715);
 if(single)assert.ok(requests.every(u=>u.split('#')[0]===base),'offline version fetched local resources');
 report.push(record);console.log('PASS',JSON.stringify(record));
 }catch(e){
  console.error('FAIL',size,p.url().split('#').pop().slice(0,140),e.message.slice(0,540),e.stack.split('\n').filter(t=>t.includes('interactions.cjs')).slice(-3).join('\n'));
  if(output)await snap('issue');
  errors.push(size+' '+e.message.slice(0,140))
 }finally{await p.close()}
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_TEST||undefined,headless:true});
 try{
 const sizes=process.argv.slice(3);
 for(const size of sizes.length?sizes:['1440x900','1024x768','768x1024','390x844','375x812'])await exercise(browser,size);
 if(errors.length){console.error(errors.slice(0,6));process.exitCode=1}
 if(output)fs.writeFileSync(path.join(output,'results.json'),JSON.stringify({report,errors},null,2))
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})

