const refs={
 kar:['《查理曼传》 · 艾因哈德，Fordham University','https://sourcebooks.fordham.edu/basis/einhard.asp'],
 db:['《德意志传记》 · 巴伐利亚科学院','https://www.deutsche-biographie.de/'],
 haps:['哈布斯堡家族谱表 · 奥地利历史展示项目','https://www.habsburger.net/en/family-tree'],
 golden:['1356 年《金玺诏书》 · 耶鲁法学院','https://avalon.law.yale.edu/medieval/golden.asp'],
 hlb:['《金玺诏书》研究 · 巴伐利亚历史辞典','https://www.historisches-lexikon-bayerns.de/Lexikon/Goldene_Bulle,_1356'],
 west:['1648 年威斯特伐利亚条约 · 耶鲁法学院','https://avalon.law.yale.edu/17th_century/westphal.asp'],
 palace:['波茨坦无忧宫 · 普鲁士宫殿与花园基金会','https://www.spsg.de/en/palaces-gardens/object/sanssouci-palace/'],
 h1:['宗教改革到三十年战争 · 德国史文献与图像','https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648'],
 h2:['1648 至 1815 年 · 德国史文献与图像','https://germanhistorydocs.org/en/the-holy-roman-empire-1648-1815'],
 h3:['德意志邦联时期 · 德国史文献与图像','https://germanhistorydocs.org/en/from-vormaerz-to-prussian-dominance-1815-1866'],
 h4:['俾斯麦时期 · 德国史文献与图像','https://germanhistorydocs.org/en/forging-an-empire-bismarckian-germany-1866-1890'],
 h5:['威廉时代与第一次世界大战 · 德国史文献与图像','https://germanhistorydocs.org/en/wilhelmine-germany-and-the-first-world-war-1890-1918'],
 h6:['魏玛时期 · 德国史文献与图像','https://germanhistorydocs.org/en/weimar-germany-1918-1933'],
 h7:['纳粹德国 · 德国史文献与图像','https://germanhistorydocs.org/en/nazi-germany-1933-1945'],
 r1:['帝国议会与宪制 · 德国联邦议院','https://www.bundestag.de/en/parliament/history/parliamentarism/empire'],
 r2:['魏玛共和国 · 德国联邦议院','https://www.bundestag.de/en/parliament/history/parliamentarism/weimar'],
 r3:['纳粹时期的议会 · 德国联邦议院','https://www.bundestag.de/en/parliament/history/parliamentarism/third_reich'],
 ho:['大屠杀史 · 美国大屠杀纪念馆','https://www.ushmm.org/learn/introduction-to-the-holocaust'],
 ausch:['奥斯维辛－比克瑙国家博物馆 · 历史档案','https://www.auschwitz.org/en/history/'],
 end:['1945 年盟国关于德国战败的声明 · 耶鲁法学院','https://avalon.law.yale.edu/wwii/ger01.asp'],
 wi:['历代罗马－德意志统治者表 · 德文维基百科','https://de.wikipedia.org/wiki/Liste_der_r%C3%B6misch-deutschen_Herrscher'],
 wi2:['德意志君主与邦联时期职衔表 · 英文维基百科','https://en.wikipedia.org/wiki/List_of_German_monarchs'],
 wi3:['普鲁士君主表 · 英文维基百科','https://en.wikipedia.org/wiki/List_of_monarchs_of_Prussia'],
 wi4:['勃兰登堡统治者表 · 英文维基百科','https://en.wikipedia.org/wiki/List_of_rulers_of_Brandenburg'],
 wi5:['帝国历任皇帝 · 英文维基百科','https://en.wikipedia.org/wiki/List_of_Holy_Roman_emperors'],
 wi6:['神圣罗马帝国名称沿革 · 英文维基百科','https://en.wikipedia.org/wiki/Holy_Roman_Empire#Name_and_general_perception'],
 boq:['历代罗马人之王的王后与皇后名录 · 英文维基百科','https://en.wikipedia.org/wiki/List_of_German_queens'],
 poq:['普鲁士公爵夫人与王后名录 · 英文维基百科','https://en.wikipedia.org/wiki/List_of_Prussian_consorts'],
 bqc:['勃兰登堡的婚姻与配偶表 · 英文维基百科','https://en.wikipedia.org/wiki/List_of_consorts_of_Brandenburg'],
 wi7:['勃兰登堡与普鲁士共主 · 英文维基百科','https://en.wikipedia.org/wiki/Brandenburg%E2%80%93Prussia']
};
const refLinks=arr=>`<div class="sources">${uniq(arr).filter(k=>refs[k]).map(k=>urlLink(refs[k][1],refs[k][0])).join('')}</div>`;
function regionalRefs(q){
 const p=P[q],keys=[],yr=yearFor(p);
 const byOffice={bav:'bavlist',sax:'saxlist',wur:'wurlist',pal:'palist',han:'hanlist',he:'helist',hs:'helist',bd:'bdlist',bw:'brulist',mzn:'mzlist',trr:'trlist',cln:'cllist',se:'swedlist',swed:'swedlist',pom:'pomlist',aus:'aulist',boh:'bohlist',lux:'lb',mt:'mk',ms:'mk',fr:'franklist',uk:'ukl'};
 for(const t of p.t||[])if(byOffice[t[0]])keys.push(byOffice[t[0]]);
 if(p.h==='加洛林'&&yr<844)keys.push('kar');
 if(p.cat===10||p.cat===11)keys.push('boq');
 if(p.cat===12)keys.push('poq','bqc');
 if(p.t?.some(t=>['hr','east','de','car'].includes(t[0])))keys.push('wi','wi5');
 if(p.h.startsWith('哈布斯堡'))keys.push('haps');
 if(p.h==='霍亨索伦')keys.push(yr>=1690?'wi3':'wi4');
 if(p.t?.some(t=>t[0]==='du'))keys.push('wi7');
 if(yr>1330&&yr<1420)keys.push('hlb','golden');
 if(q===K.p1_2)keys.push('palace');
 if(yr>=1500)keys.push(yr<1648?'h1':yr<1815?'h2':yr<1867?'h3':yr<1890?'h4':yr<1918?'h5':yr<1933?'r2':'r3');
 if(p.t?.some(t=>['naz','gcab'].includes(t[0])))keys.push('ho','h7','end');
 if(p.t?.some(t=>t[0]==='ger'))keys.push('r1');
 if(p.t?.some(t=>t[0]==='hr'&&t[1]<=1648&&t[2]>=1648))keys.push("west");
 return keys
}
function shortNote(q){
 let p=P[q],a=[];
 if(p.p.length){let z=p.p.map(k=>P[k].n).join('与');a.push(`${p.n}是${z}的${p.s===1?'儿子':p.s===2?'女儿':'子女'}。`)}
 else if(p.relative)a.push(`${p.n}是${p.relative.n}的${relation(p.relative.id,q)}。`);
 if(p.m.length&&p.m[0]!==p.relative?.id||p.p.length&&p.m.length)a.push(`婚配记录涉及${p.m.slice(0,3).map(k=>P[k].n).join('、')}。`);
 if(p.ch.length&&a.length<2)a.push('本谱收录其子女 '+p.ch.length+' 人。');
 if(!a.length)a.push(p.h?`所属家族为${p.h}。`:'本谱仅存姓名与关联记录。');
 return a.join('')
}
function creditLink(c){
 if(!c)return '';
 let [name,artist,license,url]=c;
 const link='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name.replace(/ /g,'_'));
 return `<span class="credit">${urlLink(link,name)}${artist?' · '+esc(artist):''} · ${url&&/^https?:/.test(url)?urlLink(url.replace(/^http:\/\/creativecommons\.org\//,'https://creativecommons.org/'),license):esc(license)}</span>`
}
function artInfo(q){
 if(!C[q])return '本版未收录可用肖像，轮廓仅作占位。';
 let t=C[q][0];
 if(q==='Q370791')return '巴伐利亚公爵阿努尔夫的后世绘像，取自纪念画上的人物局部，不能据此还原本人容貌。';
 if(q==='Q3044')return '阿尔布雷希特·丢勒于 16 世纪初绘制的后世想象像。';
 if(q==='Q79789')return '弗朗索瓦－爱德华·皮科的 19 世纪历史画，描绘的是后世想象。';
 if(/Münze|coin|seal|siegel|denier|sceau|pfennig/i.test(t))return '钱币或印玺上的形象，仅作历史图像参考。';
 if(q==='Q641895'||q==='Q672163')return '马克斯·鲍姆巴赫为柏林胜利大道创作的纪念雕塑，1900 年揭幕。坐着的是约翰一世，身旁站立的是弟弟奥托三世。';
 if(q==='Q454929'||q==='Q454810')return '图像取自选侯夫妇的合绘像，此处裁出画面右侧的选侯夫人。';
 if(q==='Q657689')return '取自奥古斯特·克劳斯创作的纪念雕像，1900 年揭幕。面容取自雕塑家当时的少年模特。';
 if(/Grab|statue|sculpt|Büste|Denkmal|effigy|Waldburg|cathedral|Siegesallee|Felderhoff|Monument/i.test(t))return '取自雕塑、墓碑或纪念性艺术品。';
 if(num(P[q].b)&&num(P[q].b)<1450)return '中世纪手抄本、纪念作品或后世图像，不能据此确认真实面貌。';
 return '图像取自维基共享资源，本站已裁切并压缩。'
}
function kinGroup(title,ids,who,expanded=true){
 if(!ids.length)return '';
 return `<details class="kin-group" ${expanded?'open':''}><summary>${title} <span>${ids.length}</span>${ic('down',16)}</summary><div class="kin-list">${ids.map(q=>{
  const half=title==='兄弟姐妹'&&P[q].p.length===2&&P[who].p.length===2&&P[q].p.filter(f=>P[who].p.includes(f)).length===1?siblingRelation(who,q):'';
  return personLine(q,half+relation(who,q)+' · '+(P[q].show?.[3]||P[q].h||P[q].l))
 }).join('')}</div></details>`
}
function openPerson(q,back=false){
 ignoreUntilMove=true;
 if(!P[q])return;
 hideTip();
 if(panel.open)panel.close();
 if(profile.open&&currentProfile&&currentProfile!==q&&!back)profileHistory.push([currentProfile,profile.scrollTop]);
 if(!profile.open){profileHistory=[];profile.dataset.quickScroll=0;sheetSize(false)}
 if(profileHistory.length>50)profileHistory.shift();
 const p=P[q];currentProfile=q;noteRead(q);if(state.view==='people'&&state.category==='recent')showIndex();
 const nbar=profileHistory.length?`<button data-act="personBack" class="back-link">${ic('back',15)} ${esc(compactName(profileHistory.at(-1)[0]))}</button>`:'<span class="roman">Biographie</span>';
 const wp=p.ref?urlLink('https://'+p.ref[0]+'.wikipedia.org/wiki/'+encodeURIComponent(p.ref[1].replace(/ /g,'_')),(q==='Q75291521'?'父亲条目中的家族记录 · ':'人物条目 · ')+({zh:'中文',en:'英文',de:'德文',fr:'法文'}[p.ref[0]]||'')):'';
 const dg=p.gnd?urlLink('https://www.deutsche-biographie.de/pnd'+p.gnd+'.html','《德意志传记》 · '+p.gnd):'';
 const tIndex=p.t?.findIndex(t=>t===p.show),siblings=sibs(q);

 let reign=p.t?.map(([k,a,b,role],i)=>`<div class="reign"><time class="digits">${when(a,b)}</time><div><strong>${esc(role)}</strong>${k!=='cons'?`<button aria-label="查看${esc(G.places[k][0])}地图" class="geo-link" data-act="mapAt" data-v="${q}/${i}">${ic('pin',13)}${esc(G.places[k][0])} ${ic('right',12)}</button>`:''}</div></div>`).join('');
 const kinCount=p.near.length;
 const kin=kinGroup('父母',p.p,q)+kinGroup('配偶',p.m,q)+kinGroup('子女',p.ch,q)+kinGroup('兄弟姐妹',siblings,q,false);
 const reading=profile.open&&profile.classList.contains('reading');
 const {card,full}=archiveHeading(p),period=leadingTerm(p);
 const peers=contemporaries(p),chronology=bioChronology(p),map=reading?bioMap(p):'';
 const shortcuts=`<div class="bio-actions">${actionBtn("tree","以此人为中心","focus",q,"claret")}${actionBtn("route","查找亲缘","findFrom",q)}${reign&&p.show?.[0]!=='cons'?actionBtn("map","看地图","mapAt",q+'/'+tIndex):''}</div>`;
 let intro=`<p class="bio-text">${esc(p.bio||shortNote(q))}</p>`;
 if(p.place.filter(Boolean).length)intro+=`<div class="life-facts">${p.place[0]?`<span>出生地 <b>${esc(p.place[0])}</b></span>`:''}${p.place[1]?`<span>逝世地 <b>${esc(p.place[1])}</b></span>`:''}</div>`;
 if(!p.bio&&p.r.length)intro+=`<p class="muted">资料所载身份　${esc(p.r.join('、'))}</p>`;
 if(!p.bio)intro+='<p class="muted source-note">家属简档据公开资料整理。未列任期时，无法由亲属身份推定其掌权。</p>';
 const tenures=reign?`<section id="reigns"><h3>任期与头衔</h3>${reign}${period?`<button class="succession-link" data-act="toSuccession" data-v="${period.k}/${q}">${ic('crown',16)}${esc(G.places[period.k][0])} · ${officeHeading(period.k)}${ic('right',14)}</button>`:''}${adjacentOffices(q)}</section>`:'';
 const relatives=kin?`<section id="related"><h3>家庭关系</h3>${kin}</section>`:'<p class="muted">本版未录入可核对的直系亲属或婚配记录。</p>';
 const tabs=[['reigns','任期',reign],['events','生平',chronology],['related','亲属',kin],['peers','同时代',peers],['bioAtlas','地图',map],['documents','史料',1]];
 const nav=`<nav class="inside" aria-label="档案目录">${tabs.filter(x=>x[2]).map(([id,name])=>`<button data-act="bioScroll" data-v="${id}">${name}</button>`).join('')}</nav>`;
 profile.innerHTML=`<div class="profile-top">${sheetGrip()}${nbar}<div><span id="shelfNotice" role="status"></span>${readingButton()}${bookmarkBtn(q)}${iconBtn("copy",location.protocol==="file:"?"复制人物编号":"复制人物链接","copyPerson",q)}${iconBtn('close','关闭档案','closePerson')}</div></div>
 <div class="profile-content">${reading?full:card}${shortcuts}${reading?nav+tenures+intro:intro+nav+tenures}
 ${chronology}${relatives}${peers}${map}${storyJump(q)}<section id="documents"><h3>史料与图像</h3><div class="sources">${dg}${wp}${p.source?urlLink(p.source[1],p.source[0]):''}${q.startsWith('Q')?urlLink('https://www.wikidata.org/wiki/'+q,'Wikidata 亲缘记录 · '+q):'<span class="muted">本地档案编号 · '+esc(q)+'</span>'}</div>
 ${regionalRefs(q).length?`<div class="caption ref-cap">相关时代与制度</div>${refLinks(regionalRefs(q))}`:''}
 <div class="source-note"><p>${artInfo(q)}</p>${creditLink(C[q])}${objectFootnote(q)}</div></section></div>`;
 showArchive(q);
 if(reading)profile.querySelector('.read-toggle').focus({preventScroll:true});
 profile.scrollTop=0;
 writeHash()
}
profile.addEventListener('close',()=>{if(!profile.open){resetArchive();profileHistory=[];currentProfile='';writeHash()}});

actions.findFrom=q=>{routePanel(q)};
actions.personBack=()=>{let [q,y]=profileHistory.pop();openPerson(q,true);profile.scrollTop=y};
actions.copyPerson=async q=>{
 const local=location.protocol==='file:';
 const url=local?q:location.origin+location.pathname+'#tree/'+q+'/family/-/0/0/0/bio/'+q+(profile.classList.contains('reading')?'/read':'');
 try{await navigator.clipboard.writeText(url);let b=$('[data-act=copyPerson]',profile);if(b){b.innerHTML=ic('check');if(local)toast('已复制 '+q+' · 在检索框粘贴编号即可查找');setTimeout(()=>b.innerHTML=ic('copy'),1500)}}catch{
  showPanel(local?'人物编号':'人物链接',`<p class="muted">${local?'在任意一份图谱中检索这个编号，即可重新打开人物档案。':'复制地址可在同一份站点中重新打开档案。'}</p><div class="inputbox"><input aria-label="${local?'人物编号':'人物链接'}" readonly value="${esc(url)}"></div>`);$('input',panel).select()
 }
};
function aboutPage(){
 const a=STATS;
 showPanel('阅读指南与史料',`<article class="about">
 <div class="guide-head"><img src="art/eagle.webp" alt=""><div><h2>德意志王朝志</h2><p class="roman">768 — 1945 · Galerie 3.1</p></div></div>
 <p>从一个家庭进入，沿父母、子女和婚姻关系跨越家族。若想知道谁在某年掌权，请用历史地图或君主年表。人物卡下的年份是生卒年，任期在档案中分开列出。</p>
 <div class="statline">${[[a.people,'人物'],[a.pics,'图像档案'],[a.terms,'头衔任期'],[a.profiles,'专写小传']].map(([n,v])=>`<span><b>${fmt(n)}</b>${v}</span>`).join('')}</div>
 <div class="guide-topics">${storiesButton()}</div><h3>怎样读图</h3>
 <p>将指针停在肖像上可看摘要。点击或轻触打开档案，再点“以此人为中心”换到这个家庭。金线连接亲子，双线表示婚姻，双框与开放式王冠代表有王号者，拱形帝冠代表有帝号者。两者均按收录头衔绘制，含部分共治者及竞争者。身份以档案为准。</p>
 <p>在家谱上方切换到“血缘追溯”，可选三、四或五代。电脑上把指针移到肖像右下的小圆钮，可直接以该人物为中心。左上角的返回箭头可退回上一幅家谱。</p>
 <p>默认先展示最多六名子女，窄屏先展示三名。点“另有”展开，用下方箭头按出生先后翻页，点中间的数字可打开子女名册。金线从一人下方引出时，仅表示这位中心人物与下排子女的关系。多次婚姻可切换配偶。只列共同子女时，不排除某人另有其他家庭。两人之间缺少婚姻记录时，不补画双线。</p>
 <p>点开档案中的肖像可以放大查看和查找原图。点“生平纪事”里的年份可打开当年地图。用右上角的书签收藏人物，回到“人物索引”的分类菜单选择“我的收藏”或“最近查看”。收藏保存在本机浏览器，最近查看只在当前页面保留。</p>
 <p>检索框可以查人物、编号、家族、在位年份和历史事件。离线版档案的复制按钮只复制人物编号，便于跨设备查阅。输入“1888”可看三帝之年的地图，输入“七年战争”可查相关纪事。在完整家族树中，选择“本家族”或“近亲”缩小范围，点人数按钮可在图中定位。</p>
 <p>滚轮、双指或加减按钮缩放，按住空白处拖动或用方向键平移，按 0 复位。按 / 搜索，按 Esc 关闭。完整家族树按大致出生年代从上到下排布，部分年代缺失者仅在排版时估算位置。虚线表示政职关联，不能用作血缘证据。</p>
 <p>“王位继承线”按同一职衔的起年排列，王号变更与单独摄政会标明。点击交接处可查阅双方的亲缘。跨家族婚配不必然具有政治动机。“同时代人物”按任期是否重合选取，不能据此推断二人相识或结盟。</p>
 <p>27 位人物另有本地保存的完整画幅，其余人物沿用原图集或标明缺图。点击“完整传记”切换阅读方式，按 Esc 收回。手机可上下拖动档案顶部短线。点左弯箭头可回到上一处阅读位置。</p>
 ${heraldGuide()}<h3>哪些人收在这里</h3>
 <p>主线自 768 年至 1945 年，另收若干早期家族成员。包括加洛林帝系、东法兰克诸王、罗马人之王与皇帝、勃兰登堡和普鲁士的王公、统一帝国及其 22 个君主邦，并延及共和国与独裁时期的主要公职。1918 年之后德国没有在位君主。</p>
 <p>中世纪并无一组固定不变的“德国国界”。“德意志民族神圣罗马帝国”是后期逐渐出现的称谓。它与早期的帝国连续，且和普鲁士长期并存。下方的时代节点是阅读入口，日期间隔不按比例。</p>
 <p>亲属收录以父母、婚配、子女、手足为主，另选部分姻亲、祖先和跨国王室。收录范围有限，尤其是中世纪旁支、未命名婴儿、非婚生子女及史料分歧者。资料没有逐条经过原始文书审定。姓名或年份前的“约”指推定，问号表示缺录。王表按年展示，同年变更与共治会重叠。个别早年、分治及争议头衔的起讫年份因口径而异。</p>
 <h3>地图怎样还原</h3><p>历史底图取自 ${mapYears.length} 个历史截面的公开矢量资料，标示选定政体的大致范围。选择任意年份时，人物按当年任期筛选，参考边界取附近时期，并明确标出底图年代。地点是宫廷、选举、加冕或政治中心的示意点。地图不把全部帝国疆域视为皇帝的私人领地，也不以现代国界替代历史边界。缺失的地域或年份只标地点。</p>
 <p>查询年份决定人物、政体和纪事。参考疆界标示实际使用的地图年代。1715 年默认配 1714 年的 12 区详图，点击年份下方的切换按钮可改用 1715 年的 3 区概图。地图中各截面按年代顺序排列，拖动滑块不生成推算疆界。</p>
 <p>同一地点可能有多层职权。选择地方后可查当年统治者，并由其档案跳转其他任期。1938 年地图呈现当时吞并后的势力变化，1945 年底图为战后占领分区示意，均不表示对侵略或吞并的合法性作出认可。</p>
 <p>用分割线比较两个地图截面。选择同一地区时可另看两期独有和共有的图面范围，边缘差异也可能来自制图、投影配准和简化，不宜据此断定实际领土转让。</p><h3>查证与延伸阅读</h3>
 <p>个人档案按收录情况列出结构化记录、传记索引或百科条目，便于逐项复查。专题史料帮助理解政体和时代，不能单独证明每条亲属关系。网站采用编写的中文概述，家属简档按公开资料组合。</p>
 <div class="sources">${urlLink(xvSource,"凡尔赛宫 · 路易十五与法国王位（1715–1774）")}</div>
 ${refLinks(Object.keys(refs).filter(k=>!Object.hasOwn(localRefs,k)))}<details class="essay-sources"><summary>各地王表及相关事件 · ${Object.keys(localRefs).length} 条</summary>${refLinks(Object.keys(localRefs))}</details>
 <h3>资料与授权</h3>
 <p>亲属、外文名、地点及部分日期来自 Wikidata（CC0）。图片取自 Wikimedia Commons，按文件各自的许可使用。缩略图经过裁切、缩放或压缩，部分经锐化或调色，采用相同方式共享的图片仍遵循相应版本的许可。作者、原图及许可见各人物档案。“剪影”表示本版暂无可用肖像。</p>
 ${ART.map(creditLink).join('')}
 <div class="sources">${urlLink('https://www.wikidata.org/wiki/Wikidata:Licensing','Wikidata · CC0')}${urlLink('https://commons.wikimedia.org/','Wikimedia Commons · 图像馆藏')}${urlLink('https://github.com/aourednik/historical-basemaps','André Ourednik · Historical Basemaps，选区与简化，GPL-3.0')}${urlLink('https://www.naturalearthdata.com/','Natural Earth · 海岸与河流，公有领域')}${urlLink("https://github.com/google/fonts/tree/main/ofl/notoserifsc","Noto Serif SC · SIL OFL 1.1")}${urlLink("https://github.com/google/fonts/tree/main/ofl/cinzel","Cinzel · SIL OFL 1.1")}${urlLink("https://github.com/google/fonts/tree/main/ofl/cormorantgaramond","Cormorant Garamond · SIL OFL 1.1")}</div>
 <details class="map-references"><summary>逐幅地图图源与授权（${G.sources.length} 幅）</summary><p>各图层经投影配准、提取、矢量简化和中文标注，改编图层沿用相应原许可。Natural Earth 提供公有领域海岸线、河流、湖泊和地形晕渲。其余历史图层取自 André Ourednik 的 Historical Basemaps，采用 GPL 3.0。</p>${mapCommons()}</details><p>资料整理于 2026 年 12 月。所有图谱、照片和地图均已随站点保存，只有点击外部来源时才会打开其他网站。</p></article>`,'guide-panel')
}
function selectBox(id,options,selected,title){
 return `<label class="selectbox"><select aria-label="${title}" id="${id}">${options.map(([v,t])=>`<option value="${esc(v)}"${String(v)===String(selected)?' selected':''}>${esc(t)}</option>`).join('')}</select>${ic('down',15)}</label>`
}
function heading(roman,title,text){
 return `<div class="page-title"><div class="roman">${roman}</div><h1>${title}</h1>${state.view==='time'?storiesButton():''}<p>${text}</p></div>`
}
function timeRows(){
 let group=bookGroups.find(a=>a[0]===state.group)||bookGroups[0],selection=group[2],filter=clean(state.filter);
 const scope=state.scope==='all'?null:state.scope;
 let ts=listTerms.filter(({k,q,a,b,title})=>selection.includes(k)&&(!scope||k===scope)&&(!filter||(/^\d{3,4}$/.test(filter)?+filter>=a&&+filter<=b:P[q].text.includes(filter)||clean(G.places[k][0]+title).includes(filter))));
 let tab=el('timebody');
 let rows=[],current='',band=-1;
 const eraStarts=[[700,'法兰克与加洛林帝国'],[843,'凡尔登分割及东法兰克王国'],[962,'奥托王朝与萨利安王朝'],[1125,'施陶芬时期与大空位'],[1273,'选举王权与诸家族竞争'],[1438,'哈布斯堡与帝国改革'],[1618,'三十年战争及其后'],[1806,'邦联时期与普鲁士'],[1871,'德意志帝国'],[1918,'革命与魏玛共和国'],[1933,'纳粹独裁与战争']];
 for(const t of ts){
  let p=P[t.q],b=eraStarts.findLastIndex(([a])=>a<=t.a);
  if(b!==band){let [y,l]=eraStarts[b];rows.push(`<div class="time-cut"><span>${l}</span></div>`);band=b}
  rows.push(`<div class="term-row">
   <time class="digits">${when(t.a,t.b)}</time><button class="term-person" data-act="profile" data-hover="${t.q}" data-v="${t.q}">${med(t.q)}<span><strong>${esc(p.n)}</strong><small>${life(t.q)}</small></span></button>
   <span class="term-house">${esc(p.h||'—')}</span>
   <span class="term-role">${esc(t.title)}<small>${esc(G.places[t.k][0])}</small></span><div class="term-actions">${t.k==='cons'?'':iconBtn('pin','查看地图','mapAt',t.q+'/'+t.i)}${iconBtn('tree','进入此人家谱','focus',t.q)}</div></div>`)
 }
 el('termcount').textContent=`${ts.length} 段任期 · ${uniq(ts.map(t=>t.q)).length} 位人物`;
 tab.innerHTML=rows.join('')||'<div class="empty">此筛选范围没有匹配任期。</div>';el('timeScroll').scrollTop=0
}
function renderTime(){
 const grp=bookGroups.find(x=>x[0]===state.group)||bookGroups[0];
 stage.innerHTML=`<div class="read-page"><div class="read-wrap">
 ${heading("Chronologie","君主年表","按头衔分别列出任期，共治、对立选举或同年继位可能导致重叠。")}
 <div class="filters">${selectBox('bookGroup',bookGroups,state.group,'选择年表范围')}${selectBox('bookScope',[['all','所有相关头衔'],...grp[2].map(k=>[k,G.places[k][0]])],state.scope,'选择地区或头衔')}
 <div class="inputbox">${ic('search',17)}<input id="timeFilter" value="${esc(state.filter)}" placeholder="姓名、年份、家族" aria-label="筛选年表"></div><span id="termcount" class="muted"></span></div>
 <div class="term-head"><span>在位或任职</span><span>人物与生卒年</span><span>家族</span><span>头衔与地区</span><span>地图 / 家谱</span></div>
 <div id="timeScroll" class="read-scroll"><div id="timebody"></div></div>
 </div></div>`;
 timeRows();
 el('bookGroup').onchange=e=>{Object.assign(state,{group:e.target.value,scope:'all',filter:''});render()};
 el('bookScope').onchange=e=>{state.scope=e.target.value;timeRows();writeHash()};
 el('timeFilter').oninput=e=>{state.filter=e.target.value;timeRows()}
}
const pageSize=48;
let sortedHouses;
function showIndex(){
 const cat=state.category||'all';
 const own=cat==='shelf'||cat==='recent';
 el('shelfInfo').textContent=shelfSummary(cat);el('shelfInfo').hidden=!own;
 let hits=(cat==='shelf'?shelf:cat==='recent'?recent:byDate).filter(q=>{let p=P[q];return (!state.portrait||C[q])&&(own||cat==='all'||(cat==='profile'&&p.bio)||(cat==='core'&&p.main)||(cat==='family'&&!p.t)||('h'+p.h===cat))});
 if(state.search.trim())hits=searchSet(state.search,Infinity,hits);
 else if(cat==='all')hits=hits.slice().sort((a,b)=>P[a].rank-P[b].rank||byYear(a,b));
 const total=Math.ceil(hits.length/pageSize)||1;
 state.page=clamp(state.page,1,total);let start=(state.page-1)*pageSize;
 el('number').innerText=fmt(hits.length)+' 人';
 el('cards').innerHTML=hits.slice(start,start+pageSize).map(q=>{
  let p=P[q];return `<button type="button" class="index-card" data-hover="${q}" data-act="profile" data-v="${q}">${med(q)}<span><strong>${esc(p.n)}</strong><small class="digits">${life(q)}</small><small>${esc(p.show?p.show[3]:p.h||label(q))}</small></span></button>`
 }).join('')||`<p class="empty">${shelfEmpty(cat)}</p>`;
 el('pagebar').innerHTML=`${iconBtn('left','上一页','page',-1)}<span>${state.page} / ${total}</span>${iconBtn("right","下一页","page",1)}`;
 const ctrls=$$('#pagebar button');ctrls[0].disabled=state.page===1;ctrls[1].disabled=state.page===total;
 el('indexScroll').scrollTop=0;
}
actions.page=v=>{state.page+=Number(v);showIndex()};
function renderIndex(){
 if(!sortedHouses){
  let hs=new Map();for(let q of all){let h=P[q].h;if(h)hs.set(h,(hs.get(h)||0)+1)}
  sortedHouses=[...hs].filter(([k,n])=>n>=2).sort((a,b)=>b[1]-a[1]).map(([k,n])=>['h'+k,k+'（'+n+'）'])
 }
 stage.innerHTML=`<div class="read-page"><div class="read-wrap">
 ${heading("Personenregister","人物索引","检索全部 "+fmt(all.length)+" 人。支持中文、原名、家族、别号或在位年份。")}
 <div class="filters index-filters">
 <div class="inputbox">${ic("search",17)}<input placeholder="例如　奥托、Friedrich、1888" id="ixSearch" aria-label="检索人物索引" value="${esc(state.search)}"></div>
 ${selectBox('ixGroup',[['all','全部人物'],['shelf','我的收藏'],['recent','最近查看'],['core','主要王位与元首'],['profile','含专题小传'],['family','其他家属'],...sortedHouses],state.category,'选择人物分类')}
 <button class="filter-toggle ${state.portrait?'toggled':''}" data-act="withPhoto" aria-pressed="${state.portrait}"><span>${state.portrait?ic("check",12):''}</span>有图像</button>
 <button data-act="resetFilter" class="text-link">重置</button><span id="number" class="muted"></span></div>
 <div class="muted" hidden id="shelfInfo"></div><div class="read-scroll" id="indexScroll"><div id="cards"></div></div><div id="pagebar"></div></div></div>`;
 el("ixSearch").oninput=e=>{state.search=e.target.value;state.page=1;showIndex()};
 el("ixGroup").onchange=e=>{state.category=e.target.value;state.page=1;showIndex()};
 showIndex()
}
actions.withPhoto=()=>{state.portrait=!state.portrait;state.page=1;render()};
actions.resetFilter=()=>{Object.assign(state,{search:'',category:'all',portrait:false,page:1});render()};

