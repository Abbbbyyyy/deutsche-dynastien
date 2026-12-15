'use strict';
// Export the same catalogue used by the reader into GitHub-readable CSV files.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const dir=path.join(__dirname,'..'),dist=path.join(dir,'dist'),docs=path.join(dir,'docs');
const read=file=>fs.readFileSync(path.join(dist,file),'utf8');
const {A,plates}=vm.runInNewContext(read('atlas.js')+'\n'+read('catalog.js')+'\n;({A:ATLAS,plates})');
const link=name=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name.replace(/ /g,'_'));
const csvField=value=>{
 const data=String(value??'').replace(/[\r\n]+/g,' ').trim();
 const safe=/^[=+@-]/.test(data)?"'"+data:data;
 return '"'+safe.replaceAll('"','""')+'"'
};
function exportTable(file,rows){
 const text=rows.map(row=>row.map(csvField).join(',')).join('\n')+'\n';
 const target=path.join(docs,file);
 if(process.argv.includes('--check')){
  assert.ok(fs.readFileSync(target,'utf8')===text,file+' needs regeneration')
 }else fs.writeFileSync(target,text);
 console.log(file,rows.length-1)
}
const images=[['人物编号','中文名','原名或常用外文名','Commons 文件名','署名或来源记录','许可或权利标示','文件页','授权说明','本地处理']];
for(const [q,[file,author,status,license]] of Object.entries(A.credits)){
 const p=A.people[q];
 assert.ok(file&&author&&status&&p,q);
 if(status.includes('BY'))assert.ok(author&&/^https?:\/\/creativecommons\.org\//.test(license),q);
 const mod='肖像缩略图经裁切、缩放与 WebP 转码，部分经锐化或调色'+(plates[q]?'。另有完整画幅转码。':'。');
 images.push([q,p.n,p.l||p.e,file,author,status,link(file),license.replace(/^http:/,'https:'),mod])
}
exportTable('images.csv',images);
const maps=[['类别','时期','Commons 文件名','署名或来源记录','许可或权利标示','文件页','授权说明','本地处理']];
for(const [sheet,file,author,status,license] of A.geo.sources){
 assert.ok(file&&author&&status&&license,file);
 maps.push(['历史图层',sheet,file,author,status,link(file),license.replace(/^http:/,'https:'),'提取轮廓、投影配准、选区、简化与中文标注'])
}
for(const [file,author,status] of A.illustrations){
 assert.ok(file&&author&&status,file);
 maps.push(['图案与版画','',file,author,status,link(file),'','裁切、色调处理与转码'])
}
exportTable('illustrations.csv',maps);
