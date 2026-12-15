const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
const base=pathToFileURL(path.resolve(__dirname,'../dist/index.html')).href;
(async()=>{
const b=await chromium.launch({headless:true,executablePath:process.env.CHROME_TEST||undefined});
const log={};
try{
const modes=process.argv.slice(2);if(!modes.length)modes.push('day','night','mobile');
for(const mode of modes){
 const width=mode==='mobile'?390:1370;
 const p=await b.newPage({viewport:{width,height:850},locale:'zh-CN',reducedMotion:'reduce'});
 p.on('pageerror',e=>console.error('Error:',e.message));
 p.setDefaultTimeout(2400);
 await p.goto(base);await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 if(mode==='night')await p.click('[data-act=theme]');
 for(const [id,url] of Object.entries({tree:'tree',roots:'tree/Q33550/roots/-/0/5/0',web:'tree/Q33550/web/-/0/0/0/branch/kin',guide:'tree/Q3044',panel:'tree/Q105013/family/-/0/0/0/bio/Q105013',read:'tree/Q33550/family/-/0/0/0/bio/Q33550/read',map:'map/1715/pr',inheritance:'map/1786/pr',compare:'map/1871/pr/1871/1815/50',succession:'tree/Q33550/succession/-/0/0/0/office/pr',alliances:'tree/Q105013/alliances',index:'people',time:'time',tracks:'tree/Q105013',find:'tree/Q33550'})){
 await p.evaluate(v=>location.hash=v,url);await p.waitForTimeout(100);
 if(id==='guide')await p.click('#head [data-act=about]');
 if(id==='tracks')await p.click('.layers-link');
 if(id==='find')await p.click('[data-act=search]');
 await p.evaluate(()=>document.fonts.ready);
 const info=await p.evaluate(async()=>{
 const report=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']},resultTypes:['violations']});
 const issues={};
 for(const v of report.violations){
  const records={};
  for(const a of v.nodes){
   const k=a.failureSummary.split('\n').slice(1).join(' ').split('. Expected')[0];if(!records[k])records[k]={node:a.target[0],n:0};records[k].n++;
  }
  issues[v.id]=records;
 }
 return issues
 });
 const key=mode+'-'+id;log[key]=info;console.log(key,Object.keys(info).join(', '));
 if(Object.keys(info).length){process.exitCode=1;console.log(JSON.stringify(info,null,2))}
 }
 await p.close()
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
