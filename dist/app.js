"use strict";
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s)), el=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':'&quot;',"'":"&#39;"}[x]));
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x)), uniq=x=>[...new Set(x)], fmt=x=>x.toLocaleString('en-US');
const {people:P,keys:K,geo:G,credits:C,stats:STATS,illustrations:ART}=ATLAS, all=Object.keys(P);
const stage=el('stage'),profile=el("profile"),panel=el("panel"),tip=el("tip");
const icons={
 roots:'<path d="M12 20V11M3 5v3h5V5m8 0v3h5V5M5.5 8v5h13V8"/><circle cx="12" cy="20" r="1.5"/>',
 save:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
 saved:'<path fill="currentColor" d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
 clock:'<path d="M4.8 6.5a9 9 0 1 1-1.3 8M4 3v5h5m3-1v5l3 2"/>',
 photo:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 17l5-6 5 5 3-3 5 5"/><circle cx="15" cy="8" r="1.65"/>',
 tree:'<path d="M12 8v4M5 16v-4h14v4"/><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/>',
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6-12v15"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2" stroke-width="2"/>',
 book:'<path d="M2 4q5-1.6 10 1v15q-5-2.6-10-1ZM22 4q-5-1.6-10 1v15q5-2.6 10-1Z"/>',
 index:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="9" r="2.4"/><path d="M7.8 16c.6-4.2 7.8-4.2 8.4 0M2 7h3m-3 5h3m-3 5h3"/>',
 scroll:'<path d="M7 3h12a2 2 0 0 1 2 2v2h-4M5 17V5a2 2 0 0 1 2-2m10 14V5a2 2 0 0 1 2-2M5 17H2v1a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-1ZM8 8h6m-6 4h5"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.9"/><path d="m16 16 5 5"/>',
 info:'<circle cx="12" cy="12" r="9.25"/><path d="M12 11v5m0-9v.5" stroke-width="2"/>',
 down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 focus:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/><circle cx="12" cy="12" r="3"/>',
 full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
 shrink:'<path d="M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5"/>',
 route:'<circle cx="5.3" cy="17.8" r="2.7"/><circle cx="18.7" cy="6.2" r="2.7"/><path d="M8 18h8.25a3 3 0 1 0 0-6H7.75a3 3 0 1 1 0-6H16"/>',
 network:'<path d="M10 6 6 14m8-8 4 8m-10 3h8"/><circle cx="12" cy="5" r="3"/><circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/>',
 back:'<path d="M21 12H4m7 7-7-7 7-7"/>', arrow:'<path d="M3 12h17m-7 7 7-7-7-7"/>',
 external:'<path d="M14 4h6v6m0-6L10 14m0-10H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/>',
 target:'<circle cx="12" cy="12" r="7.5"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/><circle cx="12" cy="12" r="1.8"/>',
 pin:'<path d="M19.2 10c0 5-7.2 11.4-7.2 11.4S4.8 15 4.8 10a7.2 7.2 0 1 1 14.4 0Z"/><circle cx="12" cy="10" r="2.45"/>',
 people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 6 0 0 1 14 0m-1-15.5a3.5 3.5 0 1 1 0 7M18 15q4 1 4 5"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 portrait:'<path d="M8.3 3.6c-2.9 2.1-3 5.1-1.9 7.5l-1.2 2.1 1.5.6.4 2.1 2.4.3.1 1.5L5 20.6h14.3L15.9 16c-.4-2.4 1-3.4 1.6-4.7C20.6 5.2 14.1.3 8.3 3.6Z" fill="currentColor" stroke-width=".8"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 guide:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .6-1 2.3M12 17v.25"/>',
 crown:'<path d="m3 7 4 4 5-7 5 7 4-4-2 10H5ZM6 20h12"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h4"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 15V5c0-1 1-2 2-2h9"/>',
 expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M4 4l6 6m4 4 6 6M20 4l-6 6m-4 4-6 6"/>',
 arrowdown:'<path d="M12 3v17m-7-7 7 7 7-7"/>',
 flip:'<path d="M3 7h17l-4-4m5 14H4l4 4"/>',
 sort:'<path d="M3 6h18M6 12h12M9 18h6"/>',
 home:'<path d="M3 10 12 3l9 7v10H3ZM9 20v-7h6v7"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
};
function ic(k,n=18){return `<svg class="ic" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]||''}</svg>`}
const crown=`<svg class="regalia" viewBox="0 0 44 29" aria-hidden="true"><g fill="currentColor" stroke="currentColor" stroke-width=".85"><path d="M8.5 22 4 7.5l9.1 8.4 1.5-11.1 7.4 11L29.4 4.8l1.5 11.1L40 7.5 35.5 22Q22 19.6 8.5 22Z"/><path d="M9 24Q22 22 35 24L34.7 26.4Q22 24.5 9.3 26.4Z"/><circle cx="3.6" cy="6.5" r="1.6"/><circle cx="14.5" cy="3.6" r="1.6"/><circle cx="29.5" cy="3.6" r="1.6"/><circle cx="40.4" cy="6.5" r="1.6"/><path d="m22 1 2 4-2 6-2-6Z"/></g><path stroke="#fff1c4" fill="none" d="m8 15 2.2 5m25.8-5-2.2 5M16 13l1 5m11-5-1 5"/></svg>`;
const ornament=`<svg class="ornament" width="134" height="15" viewBox="0 0 134 15" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 7.5h56M78 7.5h56M46 7.5q12-1 15-5Q66 7 60 10q-4 2-7-1m35-1q-12-1-15-5Q68 7 74 10q4 2 7-1"/><path d="m67 2 4 5.5-4 5.5-4-5.5Z" fill="currentColor"/></svg>`;
const views={tree:['tree','家族谱系'],map:['map','历史地图'],time:['scroll','君主年表'],people:['index','人物索引']};
const epochs=[
 ['查理曼帝国','768','e0_0',800,'fr','法兰克王国与加洛林帝国','768–843','查理曼于 768 年继承法兰克王位，800 年在罗马接受帝冠。843 年凡尔登分割划出西、中、东三部分。帝号的传承与东部王位随后分开。'],
 ['东法兰克王国','843','g0_0',843,'east','东法兰克王国','843–962','东部王国从凡尔登分割中形成。911 年本支加洛林王统中断，919 年王位转至萨克森家族。962 年的帝冠没有取消原有王权。'],
 ['神圣罗马帝国','962','g3_0',962,'hr','神圣罗马帝国','962–1806','奥托一世于 962 年加冕为帝。国王选举与皇帝加冕各有程序。1356 年《金玺诏书》确认七位选侯的地位。表中保留共治者、对立国王及未取得帝位的国王。'],
 ['德意志民族帝国','约 1500','g9_3',1530,'hr','德意志民族神圣罗马帝国','约 1500–1806','“德意志民族”这一附加称谓在 15 世纪后期逐渐出现，1512 年的帝国文书是常见例证。它与此前的神圣罗马帝国保持制度连续，名称用法也不统一。'],
 ['普鲁士公国','1525','p0_0',1525,'du','普鲁士公国','1525–1701','条顿骑士团在普鲁士的领地世俗化后，阿尔布雷希特成为波兰王冠的封臣。公国位于神圣罗马帝国边界之外，直到 1701 年成为王号的依据。'],
 ['勃兰登堡－普鲁士','1618','p0_2',1618,'du','勃兰登堡－普鲁士共主','1618–1701','约翰·西吉斯蒙德取得普鲁士公爵位，同时持有勃兰登堡选侯位。跨越帝国边界的两地由一位君主统治，各自保有法律、等级机构及原有义务。'],
 ['普鲁士王国','1701','p1_1',1715,'pr','普鲁士王国','1701–1918','从“在普鲁士的国王”到“普鲁士国王”，王号反映领土与主权的变化。1871 年起，普鲁士王室同时持有德意志皇位，两个头衔一直并存到 1918 年。'],
 ['德意志帝国','1871','p1_6',1871,'ger','德意志帝国（第二帝国）','1871–1918','联邦宪法把主席权交给普鲁士国王，由其使用德意志皇帝头衔。帝国包含 22 个保有君主的邦和 3 个自由市。阿尔萨斯－洛林另属帝国直辖地。'],
 ['魏玛共和国','1918','w1',1920,'wei','从十一月革命到魏玛共和国','1918–1933','1918 年十一月革命终结君主制。国民议会于 1919 年在魏玛召开，德国成为共和国。总统、总理和临时代理者各有不同职能。'],
 ['纳粹德国','1933','w3',1938,'naz','纳粹独裁统治（第三帝国）','1933–1945','希特勒上台后，纳粹政权摧毁民主制度，发动侵略战争并实施大屠杀。“第三帝国”是纳粹宣传用语。本节用公职任期和政治事件记录这一阶段。']
];
const bookGroups=[
 ['main','主线年表','fr east de hr du pr rhe bund north ger wei naz'.split(' ')],['royal','王权与国家元首','fr east de hr ger wei naz'.split(' ')],
 ['west','早期西方帝位',['car']],['br','勃兰登堡选侯与藩侯',['br']],['du','普鲁士公国及摄政',['du']],['pr','普鲁士王国',['pr']],['union','邦联与统一进程',['rhe','bund','north']],['el','帝国选侯与教会领','pal mzn trr cln sax bav br han boh hs bd wur'.split(' ')],['local','各邦君主与摄政','bav sax han wur pal hs pom cln mzn trr lotup lotdn carin lux nass wes bd he ms mt ol sw an bw sa sc sm li re rj sl sr ss wa'.split(' ')],['cab','总理与政府首脑',['cab','ncab','rcab','wcab','gcab']],['intl','跨国王室及相关公职','pl se swed united nl lux it west cast spa boh hung aus sic loth burg lor uk net rus tus aq prov jer mid swa'.split(' ')],['cons','王室配偶、储君与摄政',['cons','reg']],['all','全部任期',Object.keys(G.places).filter(k=>Object.values(P).some(p=>p.t?.some(t=>t[0]===k)))]
];
const families=[
 ['加洛林','Karolinger','e0_0','法兰克与东法兰克','751–911'],['奥托','Liudolfinger','g3_0','萨克森王朝','919–1024'],['萨利安','Salier','g4_2','帝国与教廷','1024–1125'],['霍亨斯陶芬','Staufer','g6_2','施瓦本与西西里','1138–1254'],['韦尔夫','Welfen','g6_7','萨克森与不伦瑞克','1198–1215'],['卢森堡','Luxemburg','g8_6','波希米亚与帝国','1308–1437'],['维特尔斯巴赫','Wittelsbach','g8_4','巴伐利亚与普法尔茨','1180–1918'],['哈布斯堡','Habsburg','g9_3','奥地利与西班牙','1273–1740'],['哈布斯堡－洛林','Habsburg-Lothringen','g9_18','维也纳宫廷','1745–1918'],['霍亨索伦','Hohenzollern','p1_1','勃兰登堡与普鲁士','1415–1918'],['汉诺威','Hannover','a56','不列颠与汉诺威','1692–1866'],['韦廷','Wettin','sax4','萨克森诸支系','1089–1918'],['阿斯坎尼','Askanier','bold1','勃兰登堡与安哈尔特','1157–1918'],['波拿巴','Bonaparte','g10_0','莱茵邦联','1806–1813'],['符腾堡','Württemberg','wu3','符腾堡王国','1806–1918']
];
let state={view:'tree',q:K.p1_1,ep:6,mode:'family',depth:0,spouse:'',full:false,childStart:0,year:1715,region:'pr',group:'main',scope:'all',filter:'',category:'all',search:'',portrait:false,page:1,route:null}, teardown=()=>{}, currentProfile='',profileHistory=[],drawer=null,notifyTimer=0;
const num=s=>Number(String(s||'').replace(/\D/g,''))||0;
const when=(a,b)=>a===b?String(a):a+'–'+b;
const life=q=>P[q].b||P[q].d?(P[q].b||'?')+' – '+(P[q].d||'?'):'生卒年未详';
const byYear=(a,b)=>(num(P[a].b)||num(P[a].d)||9999)-(num(P[b].b)||num(P[b].d)||9999);
const clean=s=>String(s||'').normalize('NFD').toLowerCase().replace(/[\u0300-\u036f\s·“”‘’()（）.，,_－\-]/g,'').replace(/ß/g,'ss').replace(/霍亨佐伦/g,'霍亨索伦').replace(/弗里德里希/g,'腓特烈').replace(/卡洛林/g,'加洛林');
const sovereign=p=>p.t?.some(([k,a,b,t])=>!['cons','reg','gcab','wcab','rcab','cab','ncab','wei','naz','bund','rhe','north'].includes(k)&&/皇帝|女皇|国王|女王/.test(t)&&!/摄政王|夫人|后妃|未实际|主张存疑/.test(t));
const mainkeys=['pr','ger','hr','de','east','fr','car','br','du','wei','naz','bund','rhe','north'];
const linknames=new Map(),links={},listTerms=[],byRegion={};
for(const q of all){
 let p=P[q];p.id=q;p.ch=[];p.king=!!sovereign(p);p.main=!!p.t?.some(t=>mainkeys.includes(t[0]));links[q]=[];
 p.show=p.t?.find(t=>['ger','hr','naz','pr','east','car','du'].includes(t[0])&&!t[3].includes('摄政'))||p.t?.[0];
 if(q===K.w3)p.show=p.t[1];
 if(q===K.e0_0)p.show=p.t.find(t=>t[0]==='car');
 if(q===K.g3_0)p.show=p.t.find(t=>t[0]==='hr');
 p.rank=(p.main?0:p.t?1:C[q]?2:3);
 p.text=clean([p.n,p.l,p.e,p.alias,p.h,p.b,p.d,p.t?.map(t=>G.places[t[0]][0]+t[3]).join(' '),p.ref?.[1],q].join(' '));
 (p.t||[]).forEach(([k,a,b,title],i)=>{let v={k,a,b,title,q,i};listTerms.push(v);(byRegion[k]??=[]).push(v)});
}
const yearSort=(a,b)=>a.a-b.a||a.b-b.b||byYear(a.q,b.q);
listTerms.sort(yearSort);Object.values(byRegion).forEach(v=>v.sort(yearSort));
const add=(a,b,k)=>{if(P[a]&&P[b]&&a!==b&&!links[a].some(i=>i[0]===b&&i[1]===k))links[a].push([b,k])};
for(const q of all){
 let p=P[q];
 for(const v of p.p){P[v].ch.push(q);add(q,v,'parent');add(v,q,'child')}
 p.m.forEach(v=>add(q,v,'mate'));p.sib.forEach(v=>add(q,v,'sib'));
}
const sibs=q=>uniq([...P[q].p.flatMap(v=>P[v].ch),...P[q].sib]).filter(v=>v!==q).sort(byYear);
for(const q of all){let p=P[q];p.ch.sort((a,b)=>(num(P[a].b)||9999)-(num(P[b].b)||9999)||byYear(a,b));p.m.sort(byYear);p.near=uniq([...p.p,...p.ch,...p.m,...sibs(q)]);p.relative=p.near.map(v=>P[v]).sort((a,b)=>a.rank-b.rank)[0];}
const core=all.filter(q=>P[q].t?.length).sort((a,b)=>P[a].rank-P[b].rank||byYear(a,b));
const byDate=all.slice().sort(byYear);
const specialLinks=[];
function succession(a,b){if(!a||!b||a===b)return;add(a,b,'post');add(b,a,'post');specialLinks.push([a,b])}
for(const v of Object.values(byRegion)){
 if(v[0].k==='cons')continue;
 const m=uniq(v.map(t=>t.q));m.slice(1).forEach((q,i)=>succession(m[i],q));
}
for(const [a,b] of [['Q151090','Q576692'],['Q151090','Q699248'],['Q151090','Q220799'],['Q150599','Q95563'],['Q150599','Q63249'],['Q150599','Q316832'],['Q150599','Q348458'],['Q151090','Q266737'],['Q61367','Q77882'],['Q61367','Q1080417'],['Q61367','Q695428']])succession(a,b);
for(const [a,b] of [['e0_1','g0_0'],['g9_20','g10_0'],['g10_0','g10_1'],['g10_0','g11_1'],['g11_7','p1_6'],['p1_6','m2'],['p1_8','w1'],['w1','pol1'],['w2','w3'],['w3','pol6'],['w4','pol7']])succession(K[a],K[b]);
function path(a,b,post=false,shortSibs=false){
 let queue=[a],prev=new Map([[a,null]]);
 for(let i=0;i<queue.length;i++){
  let u=queue[i];if(u===b)break;
  const adj=shortSibs?links[u].concat(sibs(u).map(q=>[q,'sib'])):links[u];
  for(let [v,k] of adj){if(k==='post'&&!post||prev.has(v))continue;prev.set(v,[u,k]);queue.push(v)}
 }
 if(!prev.has(b))return [];
 let chain=[];for(let q=b;q;q=prev.get(q)?.[0])chain.push([q,prev.get(q)?.[1]]);
 return chain.reverse();
}
function relation(q,v){
 let p=P[q],x=P[v],m=x.s===1;if(q===v)return '本人';
 if(p.p.includes(v))return m?'父亲':'母亲';
 if(p.m.includes(v))return '配偶';
 if(p.ch.includes(v))return m?'儿子':'女儿';
 if(sibs(q).includes(v)){if(p.b&&x.b&&num(p.b)!==num(x.b))return num(p.b)>num(x.b)?(m?'兄长':'姐姐'):(m?'弟弟':'妹妹');return m?'兄弟':'姐妹'}
 if(p.p.some(k=>P[k].p.includes(v)))return m?'祖父辈':'祖母辈';
 if(p.m.some(k=>P[k].p.includes(v)))return m?'配偶之父':'配偶之母';
 if(p.ch.some(k=>P[k].p.includes(v)))return '子女的另一亲本';
 return '亲属';
}
function label(q){
 const p=P[q];if(p.show)return p.show[3].split('（')[0];
 if(p.r?.length)return p.r[0];
 if(p.relative)return `${p.relative.n}的${relation(p.relative.id,q)}`;
 return p.h?p.h+'家族成员':'关联人物';
}
function names(q){return P[q].n}
function searchSet(txt,lim=50,source=all){
 const v=clean(txt);if(!v)return source.slice(0,lim);
 if(/^[qb]\d+$/.test(v)&&source.includes(v.toUpperCase()))return [v.toUpperCase()];
 const y=/^\d{3,4}$/.test(v)?+v:0;
 const arr=source.filter(q=>P[q].text.includes(v)||y&&P[q].t?.some(t=>t[1]<=y&&t[2]>=y));
 const score=q=>{let p=P[q];return (clean(p.n)===v||clean(p.l)===v||clean(p.e)===v?0:clean(p.n).startsWith(v)||clean(p.alias).includes(v)?6:y&&p.show?4:16)+p.rank};
 return arr.sort((a,b)=>score(a)-score(b)||byYear(a,b)).slice(0,lim);
}
function photo(q,opt=''){
 const p=P[q],url=ATLAS.embedded?.[q];
 if(!C[q])return `<span class="unknown" role="img" aria-label="${esc(p.n)}，暂无可靠肖像">${ic("portrait",38)}</span>`;
 return `<img alt="${esc(p.n)}" data-plate="${q}" draggable="false" ${url?'src="'+url+'"':'aria-busy="true"'} ${opt}>`
}
function med(q){return `<span class="mini">${photo(q,'loading="lazy"')}</span>`}
function personLine(q,extra='',action='profile',more=''){
 return `<button type="button" class="person-line" data-act="${action}" data-v="${q}" ${more}>${med(q)}<span class="rowmain"><strong>${esc(names(q))}</strong><span>${esc(extra||label(q))}</span></span><span class="digits">${life(q)}</span>${ic('right',15)}</button>`
}
function iconBtn(k,txt,act,v='',cls=''){
 return `<button type="button" aria-label="${txt}" title="${txt}" class="square ${cls}" data-act="${act}" data-v="${esc(v)}">${ic(k,19)}</button>`
}
function actionBtn(k,txt,act,v='',cls=''){
 return `<button type="button" class="btn ${cls}" aria-label="${esc(txt)}" data-act="${act}" data-v="${esc(v)}">${ic(k,17)}<span>${txt}</span></button>`
}
const profileBtn=(q,t)=>`<button type="button" class="text-link" data-act="profile" data-v="${q}">${esc(t||names(q))}</button>`;
function urlLink(href,t){
 return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(t)} ${ic('external',13)}</a>`
}
function yearFor(p){
 if(p.id===K.e0_0)return 800;
 let t=p.show||p.t?.[0];if(!t)return clamp((num(p.b)||num(p.d)||1715)+5,768,1945);
 return clamp(t[1]+Math.floor((t[2]-t[1])/2),718,1945)
}
function epFor(q){
 if(q===K.g3_0)return 2;if(q===K.e0_0)return 0;const p=P[q],ks=p.t?.map(t=>t[0])||[],test=(...s)=>s.some(k=>ks.includes(k)),y=yearFor(p);
 if(test('ger'))return 7;if(test('naz','gcab'))return 9;
 if(test('wei','wcab'))return 8;if(test('du'))return test('pr')?6:test('br')&&y>=1618?5:4;
 if(test('pr','north','rhe','bund'))return 6;
 if(test('hr','de'))return y>=1493?3:2;
 if(test('fr'))return 0;if(test('east'))return 1;
 return y<843?0:y<962?1:y<1493?2:y<1525?3:y<1618?4:y<1701?5:y<1871?6:y<1918?7:y<1933?8:9;
}
function paintNav(){
 el("head").innerHTML=`<button class="brand" data-act="home" title="返回初始谱系"><img src="art/eagle.webp" alt=""><span><strong>德意志王朝志</strong><small>Deutsche Dynastien</small></span></button>
 <nav aria-label="主导航">${Object.entries(views).map(([k,[ico,t]])=>`<button class="nav-item ${state.view===k?'active':''}" data-act="view" data-v="${k}" ${state.view===k?'aria-current="page"':''}>${ic(ico,18)}${t}</button>`).join('')}</nav>
 <div class="header-aux">${returnButton()}<button data-act="search" class="search-trigger" aria-label="检索馆藏、人物、年份与事件">${ic('search',18)}<span>检索人物、事件</span><kbd>/</kbd></button>${themeButton()}${iconBtn('book','阅读指南与史料来源','about')}</div>`;
 document.title=`德意志王朝志 · ${views[state.view][1]}`
}
function paintEra(){
 const show=['tree','map'].includes(state.view);
 el('era').hidden=!show;if(!show){el('era').innerHTML='';return}
 el('era').innerHTML=`<div class="railwrap"><button class="layers-link" aria-expanded="${!!el('timeTracks')}" title="展开多轨年表" aria-label="多轨年表" data-act="tracks">${ic("layers",20)}<span>多轨年表</span></button>${iconBtn('left','上一时期','step','-1','stepper')}<div id="rail" role="group" aria-label="时代入口，非连续更替，各政体可并存">${epochs.map(([name,y],i)=>`<button class="epoch ${i===state.ep?'chosen':''}" data-act="epoch" data-v="${i}" title="${epochs[i][5]}　${epochs[i][6]}" ${i===state.ep?'aria-current="step"':''}><span class="epoch-date">${y}</span><span class="rail-line"><i></i></span><span class="epoch-name">${name}</span></button>`).join('')}</div>${iconBtn('right','下一时期','step','1','stepper')}</div>`;
 let b=$('.chosen',el('era')),w=el('rail');const centerEra=()=>{w.scrollLeft=b.offsetLeft+(b.offsetWidth-w.clientWidth)/2};
 centerEra();
 requestAnimationFrame(centerEra);
 if(!el('era')._observer){
  el('era')._observer=new ResizeObserver(()=>{
   const rail=el('rail'),active=rail?.querySelector('.chosen');
   if(active)rail.scrollLeft=active.offsetLeft+(active.offsetWidth-rail.clientWidth)/2;
  });
  el('era')._observer.observe(el('era'));
 }
}
function toast(s){
 clearTimeout(notifyTimer);const n=el('notice');n.textContent=s;n.classList.add('on');notifyTimer=setTimeout(()=>n.classList.remove('on'),2700)
}
function closeAll(){
 hideTip();if(panel.open)panel.close();if(profile.open){profile.close();resetArchive()}
 profileHistory=[];currentProfile='';drawer=null;
}
function render(){
 closeTracks();teardown();teardown=()=>{};closeAll();document.body.dataset.view=state.view;
 paintNav();paintEra();stage.className=state.view;stage.replaceChildren();
 ({tree:renderTree,map:renderMap,time:renderTime,people:renderIndex})[state.view]();writeHash();
}
function runView(view){
 if(view==='tree'&&state.view!=='tree')state.ep=epFor(state.q);
 if(view==='map'&&state.view==='tree'){
  Object.assign(state,{sheet:0,pair:0,cut:50,diff:''});
  let p=P[state.q],t=p.show;
  if(t&&t[0]!=='cons'){state.year=clamp(t[1]+Math.floor((t[2]-t[1])/2),718,1945);state.region=t[0];if(state.year===1945&&[K.pol7,K.w4].includes(state.q))state.region='fl';if(state.q===K.p1_1)state.year=1715;if(state.q===K.e0_0){state.year=800;state.region='fr'}}
  else{state.year=epochs[state.ep][3];state.region=epochs[state.ep][4]}
 }
 if(view==='time'&&state.view!=='time'){state.group='main';state.scope='all';state.filter=''}
 document.body.classList.remove('immersive');state.view=view;render()
}
const treeTrail=[];
function saveTree(){
 if(state.view!=='tree')return;
 let {q,spouse,ep,mode,depth,full,childStart}=state;
 treeTrail.push({q,spouse,ep,mode,depth,full,childStart,cluster:state.cluster,office:state.office,house:state.house,partner:state.partner,view:'tree'});if(treeTrail.length>28)treeTrail.shift()
}
function setFocus(q,sp='',ep=null,mode='family'){
 if(!P[q])return;
 if(q!==state.q||mode!==state.mode||sp!==state.spouse)saveTree();
 if(state.view!=='tree')document.body.classList.remove('immersive');
 Object.assign(state,{view:'tree',q,spouse:sp,full:false,childStart:0,mode,route:null,ep:ep??epFor(q)});
 render()
}
function chooseEpoch(i){
 const e=epochs[i];if(!e)return;
 if(state.view==='map'){state.ep=i;state.year=e[3];state.region=e[4];Object.assign(state,{sheet:0,pair:0,diff:'',cut:50});render()}
 else setFocus(K[e[2]],'',i)
}
function mapAt(q,i=0){
 let p=P[q],t=p.t?.[i];
 if(!t||t[0]==='cons'){const x=epochs[epFor(q)];state.year=x[3];state.region=x[4]}
 else{state.year=clamp(Math.floor((t[1]+t[2])/2),718,1945);state.region=state.year===1945&&[K.pol7,K.w4].includes(q)?'fl':t[0]}
 Object.assign(state,{view:'map',ep:epFor(q),q,sheet:0,pair:0,cut:50,diff:''});document.body.classList.remove('immersive');render()
}
function showPanel(title,body,cls=''){
 hideTip();panel.className=cls;
 panel.innerHTML=`<div class="panel-title"><h2>${title}</h2>${iconBtn('close','关闭对话框','closePanel')}</div><div class="panel-body">${body}</div>`;
 if(!panel.open)panel.showModal();panel.scrollTop=0;
}
let hovered='',delayHover,ignoreUntilMove=false;
document.addEventListener('pointermove',e=>{if(e.movementX||e.movementY)ignoreUntilMove=false},{passive:true});
function hideTip(){clearTimeout(delayHover);tip.hidden=true;hovered=''}
function excerpt(q){
 let p=P[q];if(p.bio)return p.bio.split('。').slice(0,p.bio.split('。')[0].length<16?2:1).join('。').slice(0,100).replace(/。$/,'')+'。';
 return shortNote(q)
}
function showTip(q,r){
 if(!P[q]||profile.open&&innerWidth<930||profile.matches(':modal')||profile.classList.contains('reading')||panel.open)return;
 const p=P[q];hovered=q;const interval=leadingTerm(p);
 tip.innerHTML=`<div class="tip-top">${med(q)}<div><b>${esc(p.n)}</b><small>${life(q)}${p.h?'　'+esc(p.h):''}</small></div></div><div class="tip-role">${esc(interval?.parts.length>1?G.places[interval.k][0]:label(q))} ${p.show?' · '+(interval?when(interval.a,interval.b):when(p.show[1],p.show[2])):''}</div><p>${esc(excerpt(q))}</p><div class="tip-go">查看人物档案 ${ic('arrow',15)}</div>`;
 tip.hidden=false;const {offsetWidth:w,offsetHeight:h}=tip;
 let x=r.right+16,y=r.top+r.height/2-h/2;
 const chartRight=profile.open?stage.getBoundingClientRect().right:innerWidth;
 if(x+w>chartRight-12)x=r.left-w-16;
 if(x<12){x=(chartRight-w)/2;y=r.top-h-12;if(y<12)y=(r.bottom??r.top+r.height)+12}
 tip.style.left=clamp(x,10,innerWidth-w-10)+'px';tip.style.top=clamp(y,10,innerHeight-h-10)+'px'
}
document.addEventListener('pointerover',e=>{
 if(e.pointerType==='touch'||e.buttons||ignoreUntilMove)return;
 let b=e.target.closest('[data-hover]');if(!b||b.contains(e.relatedTarget))return;
 hideTip();delayHover=setTimeout(()=>{if(b.isConnected)showTip(b.dataset.hover,($('.face',b)||b).getBoundingClientRect())},165)
});
document.addEventListener('pointerout',e=>{let b=e.target.closest('[data-hover]');if(b&&!b.contains(e.relatedTarget))hideTip()});
document.addEventListener('focusin',e=>{let b=e.target.closest('[data-hover]');if(b&&b.matches(':focus-visible'))showTip(b.dataset.hover,b.getBoundingClientRect())});
document.addEventListener('focusout',hideTip);
document.addEventListener('pointerdown',hideTip);
const actions={view:runView,profile:q=>openPerson(q),focus:q=>setFocus(q),home:()=>{pageTrail.length=0;setFocus(K.p1_1);treeTrail.length=0;render()},
 found:q=>{panel.close();openPerson(q)},suggest:v=>{el('finder').value=v;updateSearch(v);el("finder").focus()},
 closePanel:()=>panel.close(),closePerson:()=>{profile.close();currentProfile='';profileHistory=[]},
 epoch:v=>chooseEpoch(+v),step:v=>chooseEpoch((epochs.length+state.ep+Number(v))%epochs.length),
 search:()=>searchOpen(),about:()=>aboutPage(),mapAt:v=>{let [q,j]=v.split('/');mapAt(q,+j||0)},
 relation:q=>routePanel(q||state.q),family:()=>familyPanel(),
 fullscreen:()=>{document.body.classList.toggle('immersive');render()}
};
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-act]');
 if(!b||b.disabled)return;
 let fn=actions[b.dataset.act];
 if(fn){e.preventDefault();rememberPage(b.dataset.act,b.dataset.v);fn(b.dataset.v||'',b,e)}
});
for(const d of [profile,panel]){
 d.addEventListener('click',e=>{let r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom))d.close()})
}
document.addEventListener('keydown',e=>{
 let typing=/INPUT|SELECT|TEXTAREA/.test(e.target.tagName);
 if(e.key==='Escape'){hideTip();
  if(!panel.open&&!profile.open&&el('layerMenu')&&!el('layerMenu').hidden){actions.mapLayers();el('layerToggle').focus();return}
  if(!panel.open&&!profile.open&&document.body.classList.contains("immersive")){document.body.classList.remove("immersive");render()}return}
 if(typing||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='/'&&!panel.open&&!profile.open){e.preventDefault();searchOpen();return}
 if(panel.open||profile.open&&(profile.matches(':modal')||profile.classList.contains('reading')||profile.contains(e.target)))return;
 if(el('timeTracks')&&el('timeTracks').contains(e.target))return;
 const vector={ArrowLeft:[72,0],ArrowRight:[-72,0],ArrowUp:[0,72],ArrowDown:[0,-72]}[e.key];
 if(vector&&!e.defaultPrevented&&actions.translate&&!e.target.closest('.read-scroll,#mapProfile,.other-areas,details')){e.preventDefault();actions.translate(vector);return}
 if(['+','=','-','0'].includes(e.key)&&actions.zoom){e.preventDefault();actions.zoom(e.key==='0'?'fit':e.key==='-'?'-1':'1')}
})

