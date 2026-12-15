'use strict';
const chapters=[
[800,'帝冠与法兰克王权','fr','Q3044 Q43974','kar franklist',
 '查理曼在罗马加冕时，已经当了三十多年法兰克国王。他还统治着伦巴第王国。帝号增添了另一重权威，旧有的王位和地方制度仍然存在。',
 '813 年，查理曼在亚琛让儿子路易参与帝国统治。父子曾经共治，在年表上便能看到两段重叠的任期。'],
[843,'三兄弟与凡尔登分割','east','Q152463 Q150735 Q71231','verdun franklist',
 '虔诚者路易去世后，儿子们围绕继承发生战争。洛泰尔一世保留帝号并得到绵延至意大利的中部王国，日耳曼人路易获得东部，秃头查理获得西部。',
 '切到地图对照，将 814 年与 843 年叠合。中部王国连接北海与意大利。它在 855 年再次被分割，后来的洛塔林吉亚、普罗旺斯和意大利各有继承问题。',814],
[962,'从萨克森王家到罗马','hr','Q43915 Q150620 Q150512','otto wi',
 '亨利一世的儿子奥托在 936 年取得王位，后来又在意大利建立统治。962 年，他在罗马接受帝冠。这个年份通常被用来标记中世纪罗马－德意志帝国的开端。',
 '奥托二世在父亲生前就已成为共治国王，967 年又成为共治皇帝。谱系能说明两人的关系，年表则展示权位如何分阶段交接。'],
[1077,'卡诺莎之后','de','Q60094 Q438435 Q151707','wi canossa',
 '王权和教宗围绕主教任命发生冲突。亨利四世到卡诺莎求得解除绝罚，德意志的反对派诸侯仍在同年推举莱茵费尔登的鲁道夫为王。',
 '同时出现两位国王，反映的是对王权的竞争。到亨利五世时期，1122 年《沃尔姆斯宗教协定》才为授予主教世俗权利与宗教职权建立妥协办法。'],
[1198,'两个家族，两场选举','de','Q121130 Q151457 Q130221','elect wi5',
 '亨利六世去世时，儿子腓特烈尚幼。一方诸侯拥立皇帝的弟弟施瓦本的菲利普，另一方则选择韦尔夫家族的奥托。双方都试图取得更广泛的承认。',
 '菲利普在 1208 年遇刺，奥托次年加冕为皇帝。后来亨利六世之子腓特烈二世进入德意志，再度改变了竞争格局。'],
[1356,'谁有权选出国王','hr','Q155669 Q57124','hlb golden',
 '查理四世颁行的《金玺诏书》确定七位选侯的地位与表决程序。美因茨、特里尔、科隆三位大主教与波希米亚国王、莱茵普法尔茨伯爵、萨克森公爵、勃兰登堡藩侯共同参与。',
 '在法兰克福当选国王和取得帝号有不同的程序。查理四世和儿子西吉斯蒙德都曾执掌王权，但两人获得帝号前等待的时间相差很大。'],
[1519,'查理五世的多重继承','hr','Q32500 Q157098 Q157073','haps h1 wi6',
 '沿查理五世的父系向上，可见哈布斯堡与勃艮第的婚姻。沿母系上溯，又连接到卡斯蒂利亚与阿拉贡的王家。不同领地有自己的制度，查理取得帝位还需要选举。',
 '这一时期的帝国文书可见“德意志民族神圣罗马帝国”等称谓。名称逐渐变化，帝国的法律延续和复杂的领地结构仍要一并理解。'],
[1525,'公国为何在帝国之外','du','Q40433 Q40647','pruss wi3',
 '条顿骑士团大团长阿尔布雷希特将普鲁士的骑士团领地世俗化，在克拉科夫向波兰国王行臣服礼，取得世袭公爵地位。他属于霍亨索伦家族，和勃兰登堡选侯分属不同支系。',
 '普鲁士公国以柯尼斯堡为中心，处在神圣罗马帝国范围之外。它与帝国内勃兰登堡的法律地位有别，这对后来王号的取得十分重要。'],
[1618,'一桩婚姻与两个领地','du','Q257510 Q40746 Q40647','wi7 bqc',
 '普鲁士公爵阿尔布雷希特·腓特烈没有存世的儿子。女儿安娜嫁给了勃兰登堡的约翰·西吉斯蒙德。1618 年，约翰依据霍亨索伦家族早已取得的继承资格接掌公国。',
 '同一位君主在勃兰登堡是选侯，在普鲁士是向波兰王冠承担义务的公爵。两地相距甚远，各有制度。可以从安娜的档案分别查看她的父亲与丈夫。'],
[1648,'和约如何重排帝国版图','hr','Q150575 Q152727','west westpeace h2',
 '三十年战争结束时，勃兰登堡选侯获得后波美拉尼亚等地，瑞典则在前波美拉尼亚等地取得帝国封地。帝国诸等级的权利得到确认。',
 '将两幅地图叠合，沿波罗的海南岸观察变化。西北方向也有一条重要分界，西班牙承认北方尼德兰联省共和国的独立，南部仍在西班牙哈布斯堡王朝统治之下。',1618],
[1701,'为什么叫“在普鲁士的国王”','pr','Q151826 Q152727 Q33550','pruss2 wi7 h2',
 '大选侯在 1657 年取得波兰方面对普鲁士公国主权的承认。1701 年，他的儿子以腓特烈一世之名在柯尼斯堡加冕。在帝国境内的勃兰登堡，他仍以选侯身份行使权力。',
 '波兰王冠当时仍掌握普鲁士的其他部分，王号因此有严格的地域限定。1772 年第一次瓜分波兰后，腓特烈二世改用“普鲁士国王”的称号。'],
[1714,'柏林宫廷的英国亲戚','han','Q130805 Q161131 Q105013','hanuk ukl',
 '汉诺威选侯格奥尔格·路德维希继承大不列颠和爱尔兰王位，成为乔治一世。他的女儿索菲·多萝特娅已是普鲁士王后，因此英国国王也是腓特烈大帝的外祖父。',
 '1837 年英国王位传给维多利亚。汉诺威的继承规则不同，王位由她的叔父恩斯特·奥古斯特承接。两国由此结束共主关系。'],
[1740,'继承哈布斯堡领地与帝位','aus','Q131706 Q76736 Q151075','haps h2',
 '查理六世去世后，玛丽亚·特蕾西亚继承奥地利等世袭领地。皇帝仍由选侯选出。1742 年，巴伐利亚选侯当选，成为维特尔斯巴赫家族的查理七世。',
 '1745 年，玛丽亚·特蕾西亚的丈夫当选为弗朗茨一世。她在世袭领地的统治、皇后身份与丈夫的帝位，需要分别查阅。'],
[1806,'同一个人，两顶帝冠','aus','Q130834 Q517','ext h2',
 '弗朗茨二世于 1804 年取得奥地利世袭皇帝称号，在奥地利称弗朗茨一世。一位君主同时持有两种帝号，序号不同。',
 '1806 年莱茵邦联形成，弗朗茨放下神圣罗马帝冠，仍任奥地利皇帝。对照 1800 年和 1812 年的底图，可以看到帝国解体前后中欧政体的变化。',1800],
[1848,'议会能把帝冠交给谁','bund','Q93427 Q57180','frapar h3',
 '法兰克福国民议会在圣保罗教堂讨论统一与宪法。1848 年，议会选举奥地利的约翰大公为帝国摄政，主持临时中央政权。',
 '1849 年，议会选举普鲁士国王腓特烈·威廉四世为德意志皇帝。他拒绝接受帝冠，因而王表中没有一段从 1849 年开始的德意志皇帝任期。'],
[1871,'帝国之内为何还有国王','ger','Q150652 Q8442','germking r1 h4',
 '普鲁士国王威廉一世以德意志皇帝身份担任联邦元首。巴伐利亚、萨克森、符腾堡等邦仍有自己的国王，汉堡、不来梅和吕贝克保留自由市地位。',
 '拖动分界线，对照北德意志邦联时期和统一后的版图。再点开慕尼黑与柏林，就可以区分邦国王位、帝国元首与宰相。',1870],
[1888,'祖孙三代的三帝之年','ger','Q150652 Q58600 Q2677','r1 h4',
 '威廉一世在 3 月 9 日去世。儿子腓特烈三世已患重病，在位 99 天后于 6 月 15 日逝世。孙子威廉二世随后继位。',
 '同一年出现三位皇帝，原因是接连两次继位。腓特烈三世的妻子是英国维多利亚女王的长女，沿母系可以从威廉二世追到英国王室。'],
[1918,'从退位到共和国','wei','Q2677 Q2646','hre18 r2 h6',
 '在战争失败和革命扩大的背景下，11 月 9 日帝国宰相宣布威廉二世退位。皇帝前往荷兰，稍后正式签署退位文书。各邦君主也相继失去权位。',
 '艾伯特参与领导人民全权代表委员会，1919 年由国民议会选为总统。德国此后没有在位君主。对照图右侧采用战后边界，不能当作 1918 年 11 月当天的国界。',1914],
[1933,'共和国如何走向独裁','naz','Q2667 Q352','r3 h7 ho',
 '1 月 30 日，兴登堡任命希特勒为总理。国会纵火案后颁布的紧急法令限制基本权利，纳粹分子以暴力压制反对者。3 月通过的《授权法》使政府得以绕过议会立法。',
 '1934 年兴登堡去世后，希特勒合并总统和总理的职权。纳粹独裁政权发动侵略战争，对欧洲犹太人实施种族灭绝，迫害和杀害了众多其他群体。这里按公职追踪权力变化。'],
[1945,'从柏林到弗伦斯堡','fl','Q76437 Q57136','end ho ausch',
 '希特勒自杀后，邓尼茨和施韦林·冯·克罗西克领导的残余政府在弗伦斯堡活动。德军无条件投降后，这一政府成员于 5 月 23 日被盟军拘捕。',
 '6 月 5 日，四个同盟国宣布承担对德国的最高权力。地图呈现战后占领分区。弗伦斯堡的标记只说明政府驻地，不能把占领区解读为邓尼茨的辖区。']
].map(([y,title,k,ids,sources,first,second,compare])=>({y,title,k,people:ids.split(' '),sources:sources.split(' '),first,second,compare}));


let lastChapter=-1;
const chapterForYear=y=>chapters.findIndex(u=>u.y===y);
function storyJump(q){
 const i=chapters.findIndex(c=>c.people.includes(q));if(i<0)return '';
 return `<button class="read-chapter" data-act="chapter" data-v="${i}">${ic('book',17)}<span>${chapters[i].y}　${esc(chapters[i].title)}</span>${ic('right',16)}</button>`
}
function storiesButton(){
 return `<button class="chapter-btn" data-act="stories">${ic('book',16)}<span>历史专题</span>${ic('right',14)}</button>`
}
function mapStoryLink(y){
 const i=chapterForYear(y);
 return i<0?'':`<button class="chapter-note" data-act="chapter" data-v="${i}">${ic('book',15)} 阅读专题 · ${esc(chapters[i].title)} ${ic('right',14)}</button>`
}
actions.stories=()=>{
 const recent=chapters[lastChapter];
 const index=chapters.map((c,i)=>`<button class="chapter-item" data-act="chapter" data-v="${i}"><span class="digits">${c.y}</span><span>${esc(c.title)}</span>${ic('right',16)}</button>`).join('');
 showPanel('历史专题',`<div class="chapters-cover"><small class="roman">Chronik</small><h2>王位、婚姻与疆域</h2><p>从一个年份出发，读懂家谱和地图上的变化。</p></div>${recent?`<button class="read-chapter" data-act="chapter" data-v="${lastChapter}">${ic('book',16)}<span>继续阅读 · ${esc(recent.title)}</span>${ic('right',15)}</button>`:''}<div class="chapters">${index}</div>`,'chapter-panel')
};
actions.chapter=v=>{
 const i=+v,c=chapters[i];if(!c)return;
 lastChapter=i;
 const lead=c.people[0],mapLabel=c.compare?'地图对照':'当年地图';
 const turn=d=>chapters[i+d]?iconBtn(d>0?'right':'left',d>0?'下一篇':'上一篇','chapter',i+d,'outlined'):'<span class="square"></span>';
 const jumps=actionBtn('map',mapLabel,'chapterMap',i,'claret')+(c.y<1918?actionBtn('tree','查看家谱','focus',lead):actionBtn('route','人物对照','chapterCompare',i));
 showPanel('历史专题',`<div class="chapter-bar"><button data-act="stories">${ic('back',15)} 目录</button><span class="digits">${i+1} / ${chapters.length}</span><div>${turn(-1)}${turn(1)}</div></div>
 <article class="essay"><div class="edition-year digits">${c.y}</div><h2>${esc(c.title)}</h2><p>${esc(c.first)}</p><p>${esc(c.second)}</p><div class="chapter-links">${jumps}</div>
 <div class="caption">相关人物</div><div class="chapter-people">${c.people.map(q=>personLine(q,P[q].t?.find(t=>t[1]<=c.y&&t[2]>=c.y)?.[3]||P[q].h||P[q].l,'fromStory')).join('')}</div>
 <details class="essay-sources"><summary>资料与延伸阅读</summary>${refLinks(c.sources)}</details></article>`,'chapter-panel');
};
actions.fromStory=q=>{
 if(!P[q])return;
 const i=lastChapter;openPerson(q);
 const mark=$('.profile-top .roman');
 if(mark)mark.outerHTML=`<button class="back-link" data-act="returnChapter" data-v="${i}">${ic('back',16)} 返回专题</button>`
};
actions.returnChapter=v=>{actions.closePerson();actions.chapter(v)};
actions.chapterCompare=v=>{const c=chapters[+v];routePanel(c.people[0],c.people[1],'compare')};
actions.chapterMap=v=>{
 const c=chapters[+v];if(!c)return;
 const {y,k}=c;
 Object.assign(state,{view:'map',year:y,region:k,ep:mapEpoch(y,k),snapYear:y,sheet:snapshotFor(y,k),pair:c.compare||0,cut:50,diff:''});
 document.body.classList.remove('immersive');render()
};

const localRefs={
 "franklist": [
  "法兰克诸王表 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_Frankish_kings"
 ],
 "verdun": [
  "843 年《凡尔登条约》 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Treaty_of_Verdun"
 ],
 "otto": [
  "奥托一世的王权与帝位 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Otto_the_Great"
 ],
 "canossa": [
  "卡诺莎之行 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Road_to_Canossa"
 ],
 "elect": [
  "1198 年王位之争 · 英文维基百科",
  "https://en.wikipedia.org/wiki/German_throne_dispute"
 ],
 "bavlist": [
  "巴伐利亚历代统治者 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_rulers_of_Bavaria"
 ],
 "saxlist": [
  "萨克森历代统治者 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_rulers_of_Saxony"
 ],
 "wurlist": [
  "符腾堡历代统治者 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_rulers_of_W%C3%BCrttemberg"
 ],
 "palist": [
  "普法尔茨选侯世系 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_counts_palatine_of_the_Rhine"
 ],
 "pruss": [
  "1525 年普鲁士臣服礼 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Prussian_Homage"
 ],
 "hanuk": [
  "汉诺威与英国的共主 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Personal_union_of_Great_Britain_and_Hanover"
 ],
 "helist": [
  "黑森世系与分封 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_rulers_of_Hesse"
 ],
 "bdlist": [
  "巴登各支及历代统治者 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_rulers_of_Baden"
 ],
 "brulist": [
  "不伦瑞克－吕讷堡史 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Duchy_of_Brunswick-L%C3%BCneburg"
 ],
 "mzlist": [
  "美因茨主教与选侯 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_bishops_of_Mainz"
 ],
 "cllist": [
  "科隆总主教与选侯 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_bishops_and_archbishops_of_Cologne"
 ],
 "swedlist": [
  "瑞典君主表 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_Swedish_monarchs"
 ],
 "pomlist": [
  "波美拉尼亚公爵与诸侯 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_Pomeranian_duchies_and_dukes"
 ],
 "aulist": [
  "奥地利君主表 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_rulers_of_Austria"
 ],
 "bohlist": [
  "波希米亚君主表 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_Bohemian_monarchs"
 ],
 "lb": [
  "卢森堡君主表 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_monarchs_of_Luxembourg"
 ],
 "mk": [
  "梅克伦堡诸支统治者表 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_rulers_of_Mecklenburg"
 ],
 "ext": [
  "帝国的解体 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Dissolution_of_the_Holy_Roman_Empire"
 ],
 "frapar": [
  "法兰克福国民议会 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Frankfurt_Parliament"
 ],
 "germking": [
  "帝国宪法与各邦 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Constitution_of_the_German_Empire"
 ],
 "hre18": [
  "1918 年十一月革命 · 英文维基百科",
  "https://en.wikipedia.org/wiki/German_revolution_of_1918%E2%80%931919"
 ],
 "westpeace": [
  "明斯特与奥斯纳布吕克和约 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Peace_of_Westphalia"
 ],
 "ukl": [
  "英国君主表 · 英文维基百科",
  "https://en.wikipedia.org/wiki/List_of_British_monarchs"
 ],
 "trlist": [
  "特里尔选侯与总主教 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Electorate_of_Trier"
 ],
 "pruss2": [
  "普鲁士第一位国王 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Frederick_I_of_Prussia"
 ],
 "hanlist": [
  "汉诺威王国与王位 · 英文维基百科",
  "https://en.wikipedia.org/wiki/Kingdom_of_Hanover"
 ]
};
Object.assign(refs,localRefs);
