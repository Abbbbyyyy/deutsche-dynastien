'use strict';
const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../dist'));
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const sandbox=vm.createContext({});
const evaluate=name=>new vm.Script(read(name),{filename:name}).runInContext(sandbox);
for(const name of fs.readdirSync(root).filter(f=>f.endsWith('.js')))new vm.Script(read(name),{filename:name});
evaluate('atlas.js');evaluate('catalog.js');
const {A,plates,portraitFiles}=vm.runInContext('({A:ATLAS,plates,portraitFiles})',sandbox);
const {people:P,geo:G,stats:S,credits:C}=A;
assert.equal(Object.keys(P).length,3972);assert.equal(Object.keys(C).length,2549);
assert.equal(Object.values(P).filter(p=>p.bio).length,561);
assert.equal(Object.keys(G.borders).length,36);
assert.equal(Object.keys(G.borders[1714]).length,12);
assert.equal(Object.keys(G.borders[1715]).length,3);
assert.equal(Object.keys(plates).length,27);
let terms=0,parents=0,marriages=0;
for(const [q,p] of Object.entries(P)){
 assert.ok(p.n&&p.xy.every(Number.isFinite),q);
 for(const ref of [...p.p,...p.m,...p.sib])assert.ok(P[ref]&&ref!==q,q+' → '+ref);
 for(const mate of p.m)assert.ok(P[mate].m.includes(q),'Reciprocal record missing at '+q);
 assert.ok(p.p.length<=2);
 if(p.p.length===2)assert.ok(P[p.p[0]].s===1&&P[p.p[1]].s===2,'Check the paternal/maternal order for '+q);
 parents+=p.p.length;marriages+=p.m.length/2;
 for(const [k,a,b,t] of p.t||[]){
  assert.ok(G.places[k]&&a<=b&&t,q+' '+t);terms++
 }
}
assert.equal(terms,831);assert.equal(parents,S.parent);assert.equal(marriages,S.mate);
const visits=new Set(),checked=new Set();
function traverse(q){
 if(checked.has(q))return;
 assert.ok(!visits.has(q),'Ancestral cycle at '+q);visits.add(q);
 P[q].p.forEach(traverse);visits.delete(q);checked.add(q)
}
Object.keys(P).forEach(traverse);
assert.ok(P.Q2677.p.includes('Q116728')&&P.Q116728.p.includes('Q9439'));
assert.ok(!P.Q152229.p.includes('Q33550')&&P.Q152229.p.includes('Q213658'));
assert.ok(P.Q213658.p.includes('Q105013')&&P.Q33550.p.includes('Q105013'));
assert.ok(P.Q33550.t.filter(t=>t[0]==='pr').length===2);
const names=fs.readdirSync(path.join(root,'gallery')).filter(f=>f.endsWith('.js'));
assert.equal(names.length,18);
const embedded={...A.embedded};
for(const f of names){
 A.embedded={};evaluate('gallery/'+f);
 for(const [q,data] of Object.entries(A.embedded)){
  assert.equal(portraitFiles[q]+'.js',f);
  if(embedded[q])assert.equal(crypto.createHash('sha256').update(embedded[q]).digest('hex'),crypto.createHash('sha256').update(data).digest('hex'));
  embedded[q]=data
 }
}
for(const q of Object.keys(C)){
 assert.ok(P[q]&&C[q][0]&&C[q][2]&&embedded[q]?.startsWith('data:image/'),q);
 const image=Buffer.from(embedded[q].split(',')[1],'base64');assert.equal(image.toString('ascii',8,12),'WEBP');
}
for(const [q,f] of Object.entries(plates)){
 assert.ok(C[q]&&C[q][0]&&C[q][2]);assert.ok(f.startsWith('art/portraits/'));
 assert.equal(fs.readFileSync(path.join(root,f)).toString('ascii',8,12),'WEBP');
}
for(const m of read('index.html').matchAll(/(?:src|href)="([^"]+)"/g)){
 assert.ok(fs.statSync(path.resolve(root,m[1])).isFile(),m[1])
}
if(process.env.CHECK_MANIFEST){
 const files=read('FILES.sha256').trim().split(/\r?\n/);
 const listed=files.map(f=>f.split('  ')[1]).sort();
 const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).filter(e=>!e.name.startsWith('.')).flatMap(e=>{
  const file=path.join(dir,e.name);
  return e.isDirectory()?walk(file):[path.relative(root,file).split(path.sep).join('/')]
 });
 assert.deepEqual(listed,walk(root).filter(f=>f!=='FILES.sha256').sort(),'Incomplete static file list');
 for(const f of files){
  const [digest,name]=f.split('  ');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex'),digest,name)
 }
 console.log('SHA-256',files.length,'files')
}
console.log('Catalogue OK ·',S.people,'people ·',S.profiles,'bios ·',terms,'terms ·',S.pics,'images ·',Object.keys(plates).length,'full plates ·',Object.keys(G.borders).length,'maps');

