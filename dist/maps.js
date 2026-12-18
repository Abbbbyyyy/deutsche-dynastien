'use strict';
const areaColor={
 fr:['#d5a072','#98552b'],east:['#d4ad70','#865f28'],hr:['#e3c58b','#916939'],
 br:['#7caaa6','#365b59'],du:['#94b3b2','#365b59'],pr:['#84aaa4','#325b58'],ger:['#deb096','#853e35'],
 wei:['#99b6a0','#395a47'],naz:['#b5aca0','#584e42'],ol:['#d09d88','#936447'],han:['#b4bb91','#607349'],
 ms:['#bb9776','#70573e'],sax:['#d59c88','#9c634d'],bav:['#c2b8d4','#706389'],bd:['#d8b578','#9c7140'],wur:['#c7af87','#877044'],
 occSoviet:['#d5a595','#8b5149'],occUK:['#c9bb91','#826839'],occFrance:['#9aaeba','#3c616c'],occUSA:['#a9b995','#597347']
};
const zones={occSoviet:'苏占区',occUK:'英占区',occUSA:'美占区',occFrance:'法占区'};
const mapOrder='fr east hr de car br du pr ger wei naz rhe bund north reg it west mid loth aq prov han bav sax wur aus boh hung pal trr cln mzn hs lux lotup lotdn carin pom swed pl se united nl nass uk spa cast net rus lor swa burg sic jer tus wes bd he ms mt ol sw an bw sa sc sm li re rj sl sr ss wa cab ncab rcab wcab gcab'.split(' ');
function country(k,y=state.year){
 if(k==='de'&&y<1075)return '德意志王权';
 if(k==='br'&&y>=1618&&y<1772)return '勃兰登堡及西部领地';
 if(k==='west'&&y<=987)return '西法兰克王国';
 if(k==='boh'&&y<1158)return '波希米亚公国';
 if(k==='sax'&&y<1180)return '萨克森公国';
 if(k==='swa'&&y<1100)return '施瓦本公国';
 if(k==='it'&&y<843)return '伦巴第王国';
 if(k==='bw'&&y<1618)return '不伦瑞克－吕讷堡';
 if(k==='net'&&y>=1598&&y<=1621)return '哈布斯堡南尼德兰';
 if(k==='net'&&y>=1556)return '西属尼德兰';
 if(k==='se')return '瑞典王国';
 if(k==='he'&&y<1806)return '黑森－达姆施塔特';
 if(k==='cln'&&y<1356)return '科隆大主教领';
 if(k==='trr'&&y<1356)return '特里尔大主教领';
 if(k==='mzn'&&y<1356)return '美因茨大主教领';
 if(k==='pal'&&y>1777)return '莱茵普法尔茨';
 if(k==='pr'&&y<1772)return '普鲁士王国';
 if(k==='uk'&&y<1707)return '英格兰王国';
 if(k==='bund'&&(y<1848||y>1849))return '德意志邦联';
 if(k==='pal'&&y<1356)return '莱茵普法尔茨';
 return zones[k]||G.places[k]?.[0]||'';
}
const courtKeys={pr:'cab',ger:'rcab',north:'ncab',wei:'wcab',naz:'gcab'};
const politicalRegions=Object.keys(courtKeys);
const cabinets=Object.values(courtKeys);
function centerOf(k,y=state.year){
 const data=G.places[k];if(!data)return ['','','',0,''];
 if(k==='he'&&y>=1867&&y<=1870)return [data[0],'吉森',...G.places.upperhe.slice(2)];
 if(k==='cln'&&y<1583)return [country(k,y),'科隆',...G.cities['科隆'],'科隆大主教的权位与城市自治并存。1288 年后，主教在城内行使实际权力受到更多限制。'];
 if(k==='swed'&&y>=1720)return [data[0],'施特拉尔松德',...G.cities['施特拉尔松德'],data[4]];
 if(k==='mt'&&y<1733)return [data[0],'施特雷利茨',...G.cities['施特雷利茨'],data[4]];
 if(k==='pal'&&y>=1690&&y<1716)return [data[0],'杜塞尔多夫',...G.cities['杜塞尔多夫'],'约翰·威廉的主要驻地是于利希－贝格的杜塞尔多夫。莱茵普法尔茨是他兼领的另一份领地。'];
 if(k==='pal'&&y>=1720)return [data[0],'曼海姆',-53,141,'1720 年普法尔茨选侯把宫廷移至曼海姆。'];
 if(k==='br'&&y<1443)return [data[0],'勃兰登堡城',...G.cities['布兰登堡'],'中世纪藩侯领的重要城镇。宫廷并不固定，自 15 世纪起柏林逐渐成为常驻地。'];
 if(k==='sax'&&y<1180)return [data[0],'不伦瑞克',...G.cities['不伦瑞克'],'此处标示中世纪萨克森公国、韦尔夫家族的一个重心。它与近代萨克森王国的疆域不同。'];
 if(k==='pr'&&y<1772)return [data[0],'柯尼斯堡',...G.cities['柯尼斯堡'],'1701 年腓特烈一世在此加冕。初期的王号限于帝国以外的普鲁士，柏林则是霍亨索伦君主的主要宫廷所在地。'];
 if(k==='pr'&&y>=1772&&y<1806)return [data[0],'柏林',...G.cities['柏林'],'1772 年后使用“普鲁士国王”称号。帝国之内的选侯资格与王号可以由同一位君主持有。'];
 if(k==='aus'&&y<1282)return ['奥地利公国',data[1],data[2],data[3],'巴奔堡家族男系于 1246 年绝嗣，继承争端中出现多个主张者。1251 年起波希米亚的奥托卡尔逐渐控制本地。'];
 if(k==='aus'&&y<1804)return ['奥地利世袭领地',data[1],data[2],data[3],data[4]];
 return data
}
function mapEpoch(y,k){
 if(y>=1933)return 9;if(y>=1919||y===1918&&['wei','wcab'].includes(k))return 8;
 if(y>=1871&&k!=='pr')return 7;
 if(y>=1701&&!['hr','de','br','du'].includes(k))return 6;
 if(y>=1618&&y<=1701&&['br','du'].includes(k))return 5;
 if(y>=1525&&k==='du')return 4;
 return y>=1493?3:y>=962?2:y>=843?1:0
}
function snapshotFor(y,k=state.region){
 if(y<768)return 0;
 if(y<843)return y>=811?814:800;
 if(y<962)return y<=855?843:900;
 if(y<=1050)return 1000;
 if(y<=1150)return 1100;
 if(y<=1224)return 1200;
 if(y<=1273)return 1250;
 if(y<1290)return 1279;
 if(y<=1355)return 1300;
 if(y<=1450)return 1400;
 if(y<=1496)return 1492;
 if(y<=1524)return 1500;
 if(y<=1565)return 1530;
 if(y<1618)return 1600;
 if(y<1648)return 1618;
 if(y<1680)return 1648;
 if(y<=1700)return 1700;
 if(y<1772)return 1714;
 if(y<=1794)return 1789;
 if(y<1806)return y<=1798?1797:1800;
 if(y<=1814)return 1812;
 if(y<1867)return 1815;
 if(y<1871)return 1870;
 if(y<1918||y===1918&&!['wei','wcab'].includes(k))return 1871;
 if(y<=1922)return 1920;
 if(y<=1928)return 1925;
 if(y<=1937)return 1930;
 if(y<=1944)return 1938;
 return 1945
}
function termsForYear(y){
 return listTerms.filter(({a,b,k})=>k!=='cons'&&a<=y&&b>=y)
}
function featuredRegion(y,keys){
 let order=y>=1933?['naz','gcab','wei']:y>=1918?['wei','ger']:y>=1871?['ger','pr']:y>=1867?['north','pr']:y>=1701?['pr','hr','bund','rhe']:y>=1618?['du','br','hr']:y>=1525?['hr','du','br']:y>=962?['hr','de','br']:y>=843?['east','car']:['fr','car'];
 return order.find(k=>keys.includes(k))||keys[0]||'all'
}
function regionTerms(k,active,y){
 if(k==='all')return active.slice().sort((a,b)=>mapOrder.indexOf(a.k)-mapOrder.indexOf(b.k)||yearSort(a,b));
 if(k==='fl'&&y===1945)return active.filter(t=>[K.w4,K.pol7].includes(t.q));
 if(k==='austerr')return active.filter(t=>t.k==='aus');
 if(k==='upperhe')return active.filter(t=>t.k==='he');
 if(k==='hab')return active.filter(t=>t.k==='aus');
 let list=active.filter(t=>t.k===k);
 let extra=[];
 if(k==='hr')extra=['de','reg'];
 if(k==='de')extra=['hr','reg'];
 if(k==='br'&&y>=1618)extra=[y<1701?'du':'pr'];
 if(k==='du'&&y>=1618)extra=['br'];
 if(k==='pr')extra=y>=1871?['ger']:y>=1867?['north']:y>=1701&&y<=1806?['br']:[];
 if(k==='ger'||k==='north')extra=['pr'];
 if(k==='fr'&&y>=800)extra=['car'];
 if(k==='car'&&y<=843)extra=['fr'];
 if(k==='naz'&&y===1933)extra=['wei','wcab'];
 if(k==='wei'&&y===1933)extra=['naz','gcab'];
 if(k==='ger'&&y===1918)extra.push('wei');
 if(k==='wei'&&y===1918)extra.push('ger','rcab');
 if(courtKeys[k])extra.push(courtKeys[k]);
 if(cabinets.includes(k))extra.push(politicalRegions[cabinets.indexOf(k)]);
 return list.concat(active.filter(t=>extra.includes(t.k)))
}
const historicalNotes={800:'查理曼于圣诞节在罗马加冕。法兰克王位和西方帝号分列。',843:'凡尔登分割后，日耳曼人路易获得东部王国。洛泰尔一世保留帝号与中部王国，秃头查理得到西部。',876:'日耳曼人路易去世后，三子分领东法兰克。',911:'童子路易去世，这一支加洛林王统终止。康拉德一世经选举继位。',962:'奥托一世在罗马加冕。他原有的王权与帝位并存。',1356:'《金玺诏书》确认七位选侯的资格和选王程序。',1512:'帝国文书中出现“德意志民族”附加称谓。制度上仍沿袭原来的帝国。',1525:'普鲁士公国经世俗化建立，位于神圣罗马帝国以外，并臣属于波兰王冠。',1618:'公国君主阿尔布雷希特·腓特烈去世，女婿约翰·西吉斯蒙德继承公爵位，与勃兰登堡形成共主。',1648:'《威斯特伐利亚和约》结束三十年战争，确认诸等级的多项权利。',1701:'选帝侯腓特烈三世以“在普鲁士的国王”腓特烈一世之名加冕。',1806:'7 月莱茵邦联条约签署。8 月 6 日，弗朗茨二世放下神圣罗马帝冠。',1815:'德意志邦联根据邦联条例建立，主席国为奥地利。成员国仍有各自的政府。',1848:'法兰克福国民议会于 5 月开会。约翰大公当选帝国摄政，主持临时中央政权。',1866:'普奥战争后德意志邦联解散，汉诺威等地被并入普鲁士。',1871:'帝国成立，普鲁士国王兼任德意志皇帝。各邦君主保留部分统治权。',1888:'三帝之年。威廉一世于 3 月 9 日去世，腓特烈三世在位 99 天，威廉二世于 6 月 15 日继位。',1918:'十一月革命期间君主制瓦解。德皇、各邦末代君主与临时政府先后在这一年出现。',1919:'魏玛国民议会选举艾伯特为总统，魏玛宪法于 8 月生效。',1933:'1 月 30 日，兴登堡任命希特勒为总理。纳粹政权随后摧毁议会民主并推行迫害。',1934:'兴登堡于 8 月去世。希特勒合并总统与总理职权，进一步巩固个人独裁。',1938:'纳粹德国吞并奥地利和苏台德地区。图示并不意味着承认侵略和吞并的合法性。',1939:'9 月 1 日德国入侵波兰，欧洲爆发第二次世界大战。参考图未反映此后军事占领区。',1945:'希特勒于 4 月 30 日自杀。邓尼茨与克罗西克领导的残余政府驻弗伦斯堡，5 月 23 日被盟军拘捕。底图为战后占领分区，不能据此推定其实际统治范围。'};
function commentaryFor(y){
 return historicalNotes[y]||yearDetails[y]||(y>1939&&y<1945?'纳粹德国在侵略战争中推行种族灭绝政策。图示为战争前夕的参考区域，未绘入战时占领区。':y<768?'此处为查理曼继位以前的法兰克家族背景。':epochs[state.ep][7])
}

const yearDetails={
 1786:'8 月 17 日，腓特烈二世在无忧宫去世。继位的腓特烈·威廉二世是他的侄子，也是已故亲王奥古斯特·威廉的长子。',
 768:'丕平去世后，查理与弟弟卡洛曼分掌法兰克人的王国。771 年卡洛曼去世，查理成为唯一的国王。',774:'查理攻下帕维亚并取得伦巴第王冠，法兰克人与伦巴第人共戴一君。',814:'查理曼在亚琛去世。虔诚者路易承接王位与帝号。',855:'洛泰尔一世退位前把中部王国分给三个儿子。此后意大利、洛塔林吉亚和普罗旺斯的继承轨迹分开。',870:'东、西法兰克君主签订《梅尔森条约》，瓜分洛泰尔二世的大部分王国。',887:'东部贵族转而拥立阿努尔夫。胖子查理被废，加洛林诸王国的短暂重聚告终。',919:'萨克森公爵亨利在弗里茨拉尔当选国王。新的王家把政治重心转向萨克森。',936:'亨利一世去世。奥托在亚琛举行加冕礼，统治重心经常随宫廷移动。',955:'奥托一世在奥格斯堡附近的莱希河畔获胜，巩固了王权。',1000:'奥托三世在格涅兹诺会见波兰统治者博莱斯瓦夫，为当地独立教省的形成提供支持。',1024:'亨利二世去世，奥托王朝男系告终。康拉德二世当选，萨利安王朝开始。',1077:'亨利四世前往意大利北部的卡诺莎，教宗额我略七世解除对他的绝罚。教权和王权的长期冲突仍在继续。',1122:'《沃尔姆斯宗教协定》区分授予主教的宗教职权与世俗权利，结束叙任权斗争的一段主要冲突。',1152:'霍亨斯陶芬家族的腓特烈一世当选国王。皇帝与意大利北部城市间的关系成为其统治的重要议题。',1198:'施瓦本的菲利普与韦尔夫家族的奥托各自获选。两派竞争与其后的皇帝加冕需要分开阅读。',1250:'腓特烈二世在意大利去世。康拉德四世延续霍亨斯陶芬一方的王权，荷兰伯爵威廉仍在争位。',1273:'鲁道夫一世当选国王，哈布斯堡家族首次取得这一王位。',1415:'西吉斯蒙德在康斯坦茨将勃兰登堡选侯权授予纽伦堡城堡伯爵腓特烈六世。正式授封仪式于 1417 年举行。',1495:'沃尔姆斯帝国会议通过永久治安令，帝国最高法院也在改革中建立。',1517:'路德关于赎罪券的论纲在德意志各地传播。教会改革很快进入诸侯和帝国会议的议程。',1519:'查理在法兰克福当选。其西班牙诸王国、尼德兰领地和皇帝职权各自具有不同的法律基础。',1530:'查理五世在博洛尼亚受帝冠。同年，信奉路德宗的诸侯和城市在奥格斯堡呈交信纲。',1555:'《奥格斯堡宗教和约》承认天主教和路德宗在帝国内的地位。改革宗尚未得到同等承认。',1657:'《韦劳条约》与《布龙贝格条约》承认选侯在普鲁士公国的主权。1660 年《奥利瓦和约》进一步确认这一安排。',1714:'汉诺威选侯格奥尔格·路德维希继承英国王位，开始了持续到 1837 年的共主关系。',1715:'腓特烈·威廉一世已经继位两年。柏林的选侯领和柯尼斯堡所在的普鲁士仍有不同的法理地位。',1740:'腓特烈二世继承普鲁士王位。查理六世去世后，玛丽亚·特蕾西亚继承哈布斯堡世袭领，奥地利王位继承战争爆发。',1742:'查理七世加冕。普鲁士取得西里西亚大部和格拉茨伯国，早期底图尚未反映这次变化。',1763:'《胡贝图斯堡和约》结束中欧的七年战争，普鲁士保有西里西亚大部。',1772:'普鲁士参与第一次瓜分波兰，取得西普鲁士大部，沟通勃兰登堡和原普鲁士公国。',1789:'法国大革命开始时，神圣罗马帝国由哈布斯堡－洛林家族的约瑟夫二世担任皇帝。普鲁士和奥地利的部分领地位于帝国之外。',1797:'腓特烈·威廉二世去世，其子腓特烈·威廉三世继位。地图可见第二、第三次瓜分波兰后向东扩大的普鲁士。',1803:'《帝国代表会议主要决议》大规模改变教会领和帝国城市的地位，重划了许多诸侯领的边界。',1804:'弗朗茨二世同时取得奥地利皇帝弗朗茨一世的称号。两个帝号在 1806 年以前并存。',1807:'《提尔西特和约》后，普鲁士丧失许多西部和波兰领地。拿破仑的弟弟热罗姆成为威斯特法伦国王。',1812:'莱茵邦联诸邦与拿破仑统治下的法国结盟。奥地利和普鲁士都没有加入该邦联。',1813:'莱比锡战役以后，莱茵邦联瓦解，威斯特法伦王国也随之消亡。',1834:'以普鲁士为主导的德意志关税同盟开始运行。关税同盟与德意志邦联的成员范围不完全相同。',1837:'英国王位传给维多利亚。汉诺威依据不同的继承法由恩斯特·奥古斯特继位，两地结束共主关系。',1849:'法兰克福国民议会选举普鲁士国王腓特烈·威廉四世为德意志皇帝，他拒绝接受这顶帝冠。',1867:'北德意志邦联宪法于 7 月生效。普鲁士国王行使联邦主席权，俾斯麦出任联邦宰相。',1870:'普法战争期间，巴伐利亚、符腾堡等南德各邦与北德意志邦联缔约，统一进程加速。',1890:'俾斯麦辞去宰相职务。威廉二世任命卡普里维接任。',1914:'七月危机升级为第一次世界大战。各邦君主仍在位，外交和军事权力主要集中在帝国层面。',1923:'鲁尔危机和恶性通货膨胀冲击共和国。11 月，慕尼黑的纳粹政变失败。',1925:'兴登堡通过总统选举继任已故的艾伯特。政府首脑仍由总理担任。',1930:'布吕宁出任总理。总统紧急命令在此后几届内阁中变得越来越重要。',1935:'纳粹政权推行《纽伦堡法》，从法律上剥夺犹太人的平等公民权利。萨尔地区在公民投票后并入德国。',1941:'纳粹德国入侵苏联。德军和党卫队等机构在东欧大规模杀害犹太人及其他平民。地图仅示战前参考范围。',1942:'万湖会议协调执行对欧洲犹太人的系统性驱逐和屠杀。种族灭绝此前已经展开。地图仅标战前参考范围。'
};
const layerOpts={relief:true,inner:true,towns:true,grid:false,centres:true};
const mapYears=Object.keys(G.borders).map(Number).sort((a,b)=>a-b);
const kingdomKeys=['pr','bav','sax','wur'];
const importantKeys='hr ger north rhe bund fr car wei naz br du east west mid pr fl it boh aus han sax bav wur'.split(' ');
const validMaps={800:'法兰克王国',814:'加洛林帝国',843:'凡尔登分割',900:'东法兰克',1000:'奥托时期',1100:'萨利安时期',1200:'帝位之争',1250:'霍亨斯陶芬末期',1279:'鲁道夫一世',1300:'哈布斯堡王权',1400:'帝国诸侯',1492:'中世纪末期',1500:'帝国改革',1530:'宗教改革',1600:'三十年战争前',1618:'勃兰登堡与普鲁士',1648:'威斯特伐利亚和约',1650:'战后帝国',1700:'王号建立前',1714:'霍亨索伦领地',1715:'帝国与普鲁士',1783:'普鲁士与邻邦',1789:'帝国与普鲁士',1797:'第三次瓜分波兰后',1800:'帝国晚期',1812:'莱茵邦联',1815:'德意志邦联',1870:'北德意志邦联',1871:'帝国联邦各邦',1900:'帝国边界',1914:'大战前夕',1920:'共和国早期',1925:'魏玛共和国诸邦',1930:'共和国晚期',1938:'战前吞并',1945:'盟国占领分区'};
const feudalKeys=['hr','ger','north','rhe','bund'];
Object.assign(areaColor,{
 west:['#b2c2a7','#546f54'],mid:['#a6bac7','#47677c'],east:['#e0b780','#885826'],
 tributary:['#dfcda6','#aa8953'],boh:['#cdb4a3','#84594f'],swa:['#d3b8a5','#8f6747'],it:['#b8c4ac','#6e7954'],fran:['#deb386','#906240'],carin:['#dab5a0','#8d6142'],lotup:['#c7c7ab','#757451'],lotdn:['#b4c2ba','#5c7d6c'],fris:['#b9c8b0','#6c885f'],
 pom:['#adbfbd','#558380'],han:['#c6bf97','#737943'],pal:['#c3aece','#755880'],hab:['#d4b1a8','#855a56'],swed:['#94b7c4','#3b6c7e'],hs:['#c89e81','#8d5341'],net:['#dfab85','#a76151'],aus:['#c8aea1','#89574a'],lor:['#b5bf99','#6e7b58'],austerr:['#d6b8a9','#806355'],
 north:['#b5cbbb','#486756'],rhe:['#cdb4a3','#884f44'],bund:['#d6c197','#8e6730'],he:['#d6a888','#965c41'],wes:['#b4caa7','#577355'],ms:['#c3c6a4','#657641'],mt:['#c1afa0','#77594a'],el:['#c99588','#884339'],hh:['#b87769','#823025'],hb:['#b87769','#823025'],hl:['#b87769','#823025']
});
const stateTints=[['#dbb286','#966344'],['#b4bd9b','#5a734b'],['#caa7a0','#854632'],['#bcaec4','#675676'],['#b0bfc5','#4a707d'],['#e1c596','#916439']];
for(const [j,k]of 'sw an bw sa sc sm li re rj sl sr ss wa trr cln mzn thuring wend lux upperhe'.split(' ').entries())areaColor[k]=stateTints[j%stateTints.length];
const areaPaint=k=>areaColor[k]||['#d9bd88','#94713e'];
const mapSubtitle=(k,y)=>{
 if(k==='br'&&y===1714)return '勃兰登堡';
 if(k==='pr'&&y===1714)return '普鲁士';
 if(k==='boh'&&y===1000)return '波希米亚';
 return ({pr:'普鲁士',fr:'法兰克王国',west:'西法兰克',east:'东法兰克',mid:'中法兰克',hr:'神圣罗马帝国',br:'勃兰登堡',carin:'克恩顿',du:'普鲁士公国',ger:'德意志帝国',wei:'德意志国',naz:'德意志国',austerr:'奥地利入邦领地',hab:'哈布斯堡领地',swed:'瑞典领地',ms:'梅克伦堡',el:'阿尔萨斯－洛林'})[k]||country(k,y).replace(/王国|选侯国|公国|大公国|亲王国/g,'')
};
const captionYear=y=>y===1871?'1871–1918':y===1925?'约 1925':String(y);
function boundaryNote(y,sy){
 if(!sy)return '此处只标示与王室有关的地点。';
 if(sy===1945)return '盟国占领分区为战后示意。柏林另由四国分区占领。';
 if(y>=1939&&y<=1944)return '底图停留在 1938 年。战争中的占领区、傀儡政权和战线均未画入。';
 if(sy===1871)return '按帝国时期的主要邦界绘制。边境小块领土与个别邦内调整从略。';
 if(sy===1714&&y>=1742)return '底图早于西里西亚领土转移。1742 年后普鲁士获得西里西亚大部及格拉茨伯国。';
 if(sy===1815)return '着色区分邦联范围和普鲁士等主要成员国。东普鲁士等地属于普鲁士王国，1815 年未加入邦联。';
 if(sy===1000)return '奥托时期的区域与边区为概略示意，约束关系与控制强度并不相同。波希米亚的地位尤为特殊。';
 if(sy===1250)return '1250 年截面标示主要领地与帝国联系地区。意大利诸城、教廷领地等地实际政治状况复杂。';
 if(y<800)return '以 800 年的帝国为参考。查理继位之初的实际疆域较小。';
 if(y===1918&&sy===1920)return '参考图取自 1920 年。共和国于 1918 年 11 月宣告成立，此后边界多有变化。';
 return sy===y?'参考线经过简化，边区与飞地从略。':'查询年份与底图年份不同，边界按图上标明的历史截面显示。';
}
function mapInk(y,focus,alias,passive=false){
 const piece=G.borders[y]||{},outlines=[];
 const order=k=>feudalKeys.includes(k)?-1:k===focus?2:1;
 const ks=Object.keys(piece).sort((a,b)=>order(a)-order(b));
 let body=ks.map(k=>{
  const sel=focus===k,wide=feudalKeys.includes(k)&&ks.length>1;
  const [a,b]=areaPaint(k),act=alias[k]||k;
  const attrs=passive?'':` data-act="mapPick" data-v="${act}" data-area="${k}"`;
  if(wide||sel)outlines.push(`<path class="map-edge ${sel?'bold':''}" d="${piece[k]}" stroke="${sel?'#803c29':b}"/>`);
  const fill=sel&&!wide?.91:wide?.36:k==='tributary'||k==='wend'?.38:.74;
  return `<path class="map-piece ${sel?'highlight':''} ${wide?'broad':''}" d="${piece[k]}" fill-rule="evenodd" fill="${a}" stroke="${b}" fill-opacity="${fill}"${attrs}/>${sel&&!wide?`<path class="map-hatch" d="${piece[k]}" fill="url(#hatch)" fill-rule="evenodd"/>`:''}`
 }).join('');
 if(G.detail[y])body+=`<path class="inside-lines" d="${G.detail[y]}"/>`;
 return body+outlines.join('')
}

function mapCommons(){
 return G.sources.map(([year,title,author,license,url])=>`<div class="map-credit"><b>${esc(year)}${/^\d/.test(year)?' 年':''}</b><div>${urlLink('https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(title.replace(/ /g,'_')),title)}<p>${esc(author)} · ${urlLink(url.replace('http://','https://'),license)}</p></div></div>`).join('')
}
function mapNotes(snap){
 const n=G.sources.filter(([x])=>x.startsWith(String(snap))||x==='魏玛时期'&&snap===1925);
 showPanel('读懂这张地图',`<article class="atlas-guide"><div class="edition-title">${snap?captionYear(snap)+' 年 · '+validMaps[snap]:'早期家族'} </div>
 <p>${esc(boundaryNote(state.year,snap))}</p>
 <h3>颜色和标记代表什么</h3><p>细线分隔领地。较深的外框标出帝国或邦联，斜纹表示选中的区域。圆点标出宫廷、加冕地、议会等地点。许多中世纪国王巡行执政，没有固定首都。</p>
 <p>底图叠加了原创的柔和方向光，并增强现有地形晕渲，以呈现地表起伏与纸张层次。光影仅作视觉表现，不编码疆界、领土面积或政治控制强度；历史疆界仍是平面示意。</p>
 <p>用滚轮或双指缩放，拖动画面平移。点击区域或地点查看人物，点击头像打开档案。缩小时会隐藏次要标签，可以在右侧地区选择框中查找。</p>
 <h3>如何比较两个时期</h3><p>使用“对照”选择另一幅图，移动中间的分界线。左侧只显示对照年的地理底图，右侧对应当前查询。可拖动竖线，或用方向键调整分界。选择两图都有的同一地区后，可看早晚两期轮廓叠合。丧失、保留、新增仅指图上范围，图稿尺度、概括方式、行政定义也会造成差异。</p><p>上方滑块按年份等比例排列，下方依次列出 36 个存档截面，间距不代表年数。滑动年份时只换用已有地图，绝不按年份插值。</p>
 <h3>疆界资料</h3><p>以自然地球数据为底图，采用欧洲等积方位投影（EPSG:3035）。比例尺取中心地带近似值，指北针显示格网北。历史图经控制点配准、轮廓提取与简化，不能据图精测疆界、面积或归属年份。</p>
 ${n.length?`<p>本图对下列公开图稿做了重新投影、选区、汉化和样式调整。各图层遵循对应原许可。</p>${mapCommons().split('<div class="map-credit">').slice(1).filter(x=>n.some(([_,name])=>x.includes(esc(name)))).map(x=>'<div class="map-credit">'+x).join('')}`:''}
 <div class="sources">${urlLink('https://github.com/aourednik/historical-basemaps','历史底图集 · André Ourednik') }${urlLink('https://www.naturalearthdata.com/','自然地球 · 海岸线、水系与地形')}</div>
 ${actionBtn('book','全部地图与资料来源','about','','outlined')}</article>`,'guide-panel')
}
function cartFront(){
 return `<svg id="cartography" width="100%" height="100%" aria-hidden="true"><defs>
 <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V6" stroke="#803d20" opacity=".18" stroke-width="1"/></pattern>
 <linearGradient id="relief-light" gradientUnits="userSpaceOnUse" x1="-720" y1="-720" x2="980" y2="1450"><stop offset="0" stop-color="#fff9e9" stop-opacity=".20"/><stop offset=".42" stop-color="#fff9e9" stop-opacity=".05"/><stop offset="1" stop-color="#574933" stop-opacity=".10"/></linearGradient>
 <path id="continents" fill-rule="evenodd" clip-rule="evenodd" d="${G.land}"/>
 <clipPath id="clipLand"><use href="#continents"/></clipPath>
 <clipPath id="oldMask"><rect id="oldLimit" x="0" y="0" width="0" height="100%"/></clipPath>
 <clipPath id="newMask"><rect id="liveLimit" x="0" y="0" width="100%" height="100%"/></clipPath>
 </defs>
 <g id="earth"><use href="#continents" class="shore-echo"/><use href="#continents" class="land-depth" transform="translate(0 2.5)"/><use href="#continents" class="land-base"/><path class="geo-grid" d="${G.grid}"/></g>
 <g clip-path="url(#oldMask)"><g id="otherMap"></g></g><g clip-path="url(#newMask)"><g id="zones"></g></g>
 <g class="terrain-light" clip-path="url(#clipLand)" pointer-events="none"><rect x="-2000" y="-1500" width="5000" height="4000" fill="url(#relief-light)"/></g>
 <g id="hydro" pointer-events="none"><g clip-path="url(#clipLand)"><image href="art/relief.webp" class="basin" width="2210" height="2060" x="-900" y="-700" preserveAspectRatio="none"/></g>
 <path class="stream" d="${G.rivers}"/><path class="lake" d="${G.lakes}"/><use href="#continents" class="coast-ink"/></g></svg>`
}
function atlasCompass(){
 return `<div class="compass" aria-hidden="true">北<svg viewBox="0 0 70 74" width="59" height="63" fill="none" stroke="currentColor" stroke-width=".86"><circle cx="35" cy="37" r="23"/><circle cx="35" cy="37" r="20"/><circle cx="35" cy="37" r="21.5" stroke-dasharray=".7 2.1"/><path d="M35 2 40 32 68 37 40 42 35 71 30 42 2 37 30 32Z" fill="#faf3df"/><path d="M35 37V2L30 32ZM35 37 68 37 40 32ZM35 37V71L40 42ZM35 37 2 37 30 42Z" fill="currentColor"/><path d="M29 28 18 20 26 31M44 31 52 20 41 28M41 46 52 54 44 43M29 46 18 54 26 43"/><circle cx="35" cy="37" r="3.7" fill="#f8f1dc"/></svg></div>`
}
function renderMap(){
 const immersion=document.body.classList.contains('immersive');
 stage.innerHTML=`<div class="map-screen"><div class="map-frame" id="mapFrame">
 <div id="mapArea" class="plot" tabindex="0" role="region" aria-label="欧洲历史地图，可拖动、缩放与选择地点，方向键平移">${cartFront()}<div id="mapLabels"></div></div>
 <div class="cart-head"><button type="button" data-act="mapDates" id="mapStamp" title="选择历史截面"></button><div class="atlas-menu"><button class="map-mode" data-act="mapCompare" id="cmpToggle">${ic('flip',17)}<span>对照</span></button><button class="map-mode" data-act="mapLayers" id="layerToggle" aria-controls="layerMenu" aria-expanded="false">${ic('layers',17)}<span>图层</span></button>${iconBtn(immersion?'shrink':'full',immersion?'退出全屏':'全屏浏览','fullscreen','','outlined')}</div></div>
 <div id="layerMenu" hidden><div class="layer-heading">显示图层 ${iconBtn('close','收起图层','mapLayers')}</div>${[['relief','地形晕渲'],['inner','领地与省界细线'],['towns','城市与地理名称'],['centres','当年权力中心'],['grid','经纬网']].map(([k,t])=>`<label><input type="checkbox" data-layer="${k}" ${layerOpts[k]?'checked':''}><span>${t}</span></label>`).join('')}</div>
 <div id="compareDeck" hidden><div class="cut-line"></div><label class="grip" title="左右拖动对照边界">${ic('left',13)}${ic('right',13)}<input aria-label="左右移动对照分界线" type="range" min="8" max="92" value="50" id="cutInput"></label><div class="side-year" id="thenYear"></div><div class="side-year now" id="nowYear"></div></div>
 <div class="map-tools">${plotWidget()}<div class="map-scale"><div id="scaleText"></div><i id="scaleLine"></i></div><button data-act="mapInfo" class="map-source">地图说明 ${ic('info',14)}</button></div>
 ${atlasCompass()}<div id="regionTip" hidden></div>
 </div>
 <aside class="map-aside" aria-label="按年份和地区查询"><div class="year-ctrl">${dateControls()}</div><div class="map-scroll" id="mapProfile" aria-live="polite"></div></aside></div>`;
 const host=el('mapArea'),g=el('earth'),zone=el('zones'),labels=el('mapLabels'),mapProfile=el('mapProfile'),range=el('yearRange'),input=el('yearEntry'),frame=el('mapFrame'),old=el('otherMap'),gesture=el('compareDeck'),rtip=el('regionTip');
 let desired=state.region||'';
 const initialSheet=state.snapYear===state.year&&mapYears.includes(state.sheet)?state.sheet:0,initialCompare=(initialSheet||snapshotFor(state.year,state.region))&&mapYears.includes(state.pair)?state.pair:0;
 let ox=0,oy=0,lastZ=1,area='',snap=0,active=[],keys=[],list=[],marks=[],layers=[],point={},pan,raf=0,alias={},pair=0,ratio=initialCompare?clamp((state.cut||48)/100,.08,.92):.5,moreAreas=[];
 function inkChoice(k){
  const y=state.year;
  if(k==='fl')return '';
  const exact=G.borders[snap]||{};
  if(Object.hasOwn(exact,k))return k;
  if(['naz','gcab'].includes(k)&&snap===1930)return 'wei';
  if(k==='swed'&&snap===1648)return 'swed';
  if(k==='br'&&y>1771&&y<1807&&exact.pr)return 'pr';
  if(['swa','bav','it','boh','sax'].includes(k))return '';
  if(k==='aus')return exact.hab?'hab':exact.austerr?'austerr':'';
  if(k==='he'&&snap===1870)return 'upperhe';
  return ({de:'hr',reg:'hr',car:y<=842?'fr':y<=855?'mid':'car',rcab:'ger',wcab:'wei',gcab:'naz',cab:'pr',ncab:'north'})[k]||k
 }
 function paintedYear(){
  const dims=host.clientWidth||1,W=pair&&!state.diff?dims*ratio:0;
  el('oldLimit').setAttribute('width',W);
  el('liveLimit').setAttribute('x',W);
  el('liveLimit').setAttribute('width',dims-W);
  gesture.style.setProperty('--cut',ratio*100+'%');
  labels.style.clipPath=pair&&!state.diff?`inset(0 0 0 ${ratio*100}%)`:'';
  frame.classList.toggle('comparing',!!pair)
 }
 function paint(z,dx,dy){
  const W=host.clientWidth,H=host.clientHeight,small=W<600;
  if(!W||!H)return;
  ox=W/2+dx;oy=H/2+dy;lastZ=z;
  for(const target of [g,old,zone,el('hydro')])target.setAttribute('transform',`translate(${ox} ${oy}) scale(${z})`);
  let unit=[5,10,20,50,100,200,500,1000,2000].filter(v=>v*z/2<=94).at(-1)||5;
  el('scaleText').textContent=unit+' 公里';el('scaleLine').style.width=(unit*z/2)+'px';
  frame.style.setProperty('--ink',clamp(.13+z*.18,.18,.63));
  paintedYear();
  let rects=[];
  function vacant(x,y,w,h,save=true){
   if(x-w/2<3||x+w/2>W-2||y-h/2<2||y+h/2>H-2||y<(small?46:92)&&x-w/2<(small?137:197)||y<(small?45:74)&&x+w/2>W-(small?122:225)||y>H-65&&x-w/2<(small?159:260)||y>H-(small?55:141)&&x+w/2>W-108)return false;
   if(rects.some(([px,py,pw,ph])=>Math.abs(px-x)<(pw+w)/2+3&&Math.abs(py-y)<(ph+h)/2+3))return false;
   if(save)rects.push([x,y,w,h]);return true
  }
  for(const {node,x,y,s,mode,chosen,min=0} of marks){
   let px=x*z+ox,py=y*z+oy,large=chosen&&mode==='pin',pin=mode==='pin';
   if(mode==='town'&&z<(small?.89:.76)||state.diff&&mode==='pin'&&chosen){node.hidden=true;continue}
   if(px<-38||py<-50||px>W+45||py>H+65||z<min||pin&&!layerOpts.centres||mode==='town'&&!layerOpts.towns||mode==='water'&&!layerOpts.towns||pair&&!state.diff&&px<W*ratio+(pin?35:20)){node.hidden=true;continue}
   let w=s.length*(mode==='town'?11.8:mode==='title'?18:mode==='water'?17:14)+7;
   const opts=mode==='title'?[[0,0,w+7,28],[0,15,w+7,26],[0,-14,w+7,26]]:mode==='water'?[[0,0,w+10,19]]:mode==='district'?[[0,0,w+8,18]]:pin?[[0,18,w+6,18],[0,-18,w+6,18],[w/2+12,1,w,18],[-w/2-12,1,w,18]]:[[0,13,w,15],[0,-13,w,15],[w/2+8,0,w,15]];
   if(pin&&!large&&!vacant(px,py,12,12,false)){node.hidden=true;continue}
   if(!pin&&mode==='town'&&!vacant(px,py,6,6,false)){node.hidden=true;continue}
   if(large)rects.push([px,py-20,64,100]);
   let pos=large?[0,18,w,21]:opts.find(([u,v,i,j])=>vacant(px+u,py+v,i,j));
   if(!pos&&!pin){node.hidden=true;continue}
   node.hidden=false;node.style.transform=`translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0)`;
   if(mode==='town'||pin){
    let name=node.querySelector('b');name.hidden=!pos;
    if(pos){name.style.left=pos[0]+'px';name.style.top=pos[1]+'px'}
    if(!large)rects.push([px,py,pin?13:5,pin?13:5])
   }else node.firstElementChild.style.top=pos[1]+'px';
  }
 }
 function bounds(w,h){
  const y=state.year,k=state.region;
  let x=110,v=20,width=805,height=589;
  if(y<962){x=-113;v=222;width=988;height=845}
  else if(y<1290){x=24;v=223;width=785;height=905}
  else if(y<1525){x=37;v=125;width=726;height=710}
  else if(y<1701){x=88;v=77;width=898;height=745}
  else if(y<1806){x=104;v=54;width=818;height=671}
  else if(y<1871){x=96;v=70;width=820;height=716}
  else if(y<1938){x=118;v=26;width=733;height=573}
  else if(y===1945){x=45;v=52;width=620;height=584}
  if(k!=='all'){
   const [,,u,t]=point[k]||centerOf(k);
   if(Math.abs(u-x)>width*.47||Math.abs(t-v)>height*.45){x=u*.79+x*.21;v=t*.77+v*.23}
   if(k==='jer'){x=u;v=t;width=1170;height=1050}
   if(w<560){x=(x+u*.7)/1.7;v=(v+t*.65)/1.65;width*=.93;height*=.89}
   let fit=Math.min(w/width,h/height,2.55);
   const need=w<560?((u-x)*fit+w/2>w-132?111:78):((u-x)*fit+w/2>w-252?138:90);if((t-v)*fit+h/2<need)v=Math.min(v,t+(h/2-need)/fit)
  }
  return{w:width,h:height,x,y:v,max:2.55}
 }

 function mapTags(){
  let data=G.borders[snap]||{},focus=inkChoice(area);
  layers=Object.keys(data);
  alias={};
  for(let k of keys){
   let est=inkChoice(k);
   if(!alias[est]||k===est||k==='fl')alias[est]=k
  }
  if(state.year>=1933&&snap===1930)alias.wei='naz';
  if(snap===1714)alias.br='br';
  if(snap===1870)alias.upperhe='upperhe';
  if(snap===1815)alias.austerr='austerr';
  if(snap===1648)alias.hab='hab';
  if(snap===843)alias.mid='mid';
  zone.innerHTML=mapInk(snap,focus,alias);
  el('mapStamp').innerHTML=`<div class="stamp-title">${esc(validMaps[snap]||'早期家族')} ${ic('down',13)}</div><div class="base-caption">地图集 · ${mapYears.length} 幅</div>`;
  let byLoc={},hasCity=new Set(),allMarks=[];
  for(let k of keys){
   let [n,s,x,y]=point[k];
   (byLoc[s]??={x,y,s,items:[]}).items.push(k)
  }
  const priority=items=>items.includes(area)?-100:Math.min(...items.map(k=>importantKeys.includes(k)?importantKeys.indexOf(k):30));
  let cityGroups=Object.values(byLoc).sort((a,b)=>priority(a.items)-priority(b.items));
  function city(data){
   let {x,y,s,items}=data;
   const chosen=items.includes(area),preferred=chosen?area:items.includes('ger')?'ger':items.includes('north')?'north':items.includes('naz')?'naz':items.includes('wei')?'wei':items[0];
   let terms=preferred==='fl'?regionTerms('fl',active,1945):active.filter(t=>items.includes(t.k)&&(![K.w4,K.pol7].includes(t.q)||state.year!==1945));
   const qs=uniq(terms.map(t=>t.q));
   let head=terms.find(t=>t.q===state.q&&t.k===preferred)?.q||terms.find(t=>t.k===preferred)?.q||qs[0];
   let title=items.map(k=>country(k)).join(' / ')+' · '+qs.map(q=>P[q].n).join('、');
   hasCity.add(s);
   const showFace=chosen&&head;
   const isFree=['hh','hb','hl'].includes(preferred);
   let art=showFace?`<button class="pin-medallion" data-act="profile" data-v="${head}" data-hover="${head}" aria-label="打开${esc(names(head))}的档案">${med(head)}</button>`:'';
   let min=chosen?0:priority(items)<30?.12:['he','ms','bd','ol','bw'].includes(preferred)?.85:1.49;
   allMarks.push({x,y,s,mode:'pin',chosen,min,html:`<div class="map-pin ${chosen?'selected-pin':''}">${art}<button class="pin-place" data-act="mapPick" data-v="${preferred}" data-site="${esc(s)}" data-title="${esc(title)}" aria-label="${esc(s+' '+title)}"><i></i><b>${esc(s)}</b></button></div>`})
  }
  for(const r of cityGroups)if(priority(r.items)<30)city(r);
  const mainNames=['fr','west','mid','east','du','pr','br','bav','boh','it','sax','hab','austerr','han','wei','naz'];
  for(const k of layers.slice().sort((a,b)=>Number(b===focus)-Number(a===focus)||Number(mainNames.includes(b))-Number(mainNames.includes(a)))){
   if(!G.positions[snap]?.[k]||k==='tributary'||k==='wend'||feudalKeys.includes(k)&&layers.length>2)continue;
   const [x,y]=G.positions[snap][k],s=mapSubtitle(k,snap);
   if(!s)continue;
   let prominent=mainNames.includes(k)||layers.length<5;
   let min=prominent?.37:['ss','sr','sa','sk','re','rj','sw','mt','sl','wa','li','hh','hb','hl','he','sc','trr','mzn'].includes(k)?3.65:1.29;
   allMarks.push({x,y,s,min,mode:prominent?'title':'district',html:`<div class="realm-tag ${prominent?'big':''}"><span style="color:${areaPaint(k)[1]}">${esc(s)}</span></div>`})
  }
  for(const r of cityGroups)if(priority(r.items)>=30)city(r);
  for(const [s,[x,y]] of Object.entries(G.legend)){
   const terrain=s.endsWith('山')||s.endsWith('林'),river=s.endsWith('河');
   allMarks.push({x,y,s,min:river?1.85:terrain?.91:.28,mode:'water',html:`<div class="map-water ${terrain?'terrain':''} ${river?'river-label':''}"><span>${esc(s)}</span></div>`})
  }
  for(const [s,[x,y]] of Object.entries(G.cities)){
   if(hasCity.has(s)||['西西里','美因河畔法兰克福','布兰登堡','卡诺莎','凡尔赛','勃兰登堡城'].includes(s)||state.year<1150&&['柏林','柯尼斯堡','但泽','汉诺威','拜罗伊特','波茨坦','德累斯顿','吕贝克','格拉','格涅兹诺','波兹南','明斯特','海德堡','布拉格','马格德堡','弗伦斯堡','斯德丁','纽伦堡','不伦瑞克'].includes(s)||state.year<1255&&s==='柯尼斯堡'||state.year<1600&&['新施特雷利茨','卡尔斯鲁厄','圣彼得堡','阿罗尔森','拜罗伊特','斯图加特'].includes(s)||state.year<1715&&['卡尔斯鲁厄','新施特雷利茨'].includes(s))continue;
   const min=['巴黎','伦敦','罗马','柏林','维也纳','米兰','法兰克福','柯尼斯堡','亚琛','布拉格','慕尼黑','雷根斯堡','科隆','华沙','斯特拉斯堡','汉堡','但泽'].includes(s)?.53:1.25;
   allMarks.push({x,y,s,min,mode:'town',html:`<div class="map-town"><i></i><b>${esc(s)}</b></div>`})
  }
  labels.innerHTML=allMarks.map(o=>o.html).join('');
  marks=allMarks.map((m,i)=>({...m,node:labels.children[i]}))
 }
 function showDetails(){
  const seen=new Map(),relevant=new Set(),y=state.year;
  for(let t of list){
   if(!seen.has(t.q))seen.set(t.q,[]);
   seen.get(t.q).push(t);
   if(!cabinets.includes(t.k))relevant.add(t.q)
  }
  const entries=[...seen],showAll=area==='all',spot=point[area],without=['hh','hb','hl','el','fran','thuring','fris','wend','tributary'].includes(area)||area.startsWith('occ');
  let title=showAll?'各地区与公职':country(area);
  if(y>=1933&&area==='naz'&&y===1945)title='纳粹德国 · 柏林';
  const mapCards=arr=>arr.map(([q,terms])=>`<button data-act="profile" data-hover="${q}" data-v="${q}" class="map-card">${med(q)}<div><strong>${esc(names(q))}</strong>${P[q].h?`<span class="royal-name">${esc(P[q].h)}</span>`:''}${terms.map(t=>`<small>${esc(t.title)}　<time>${when(t.a,t.b)}</time></small>`).join('')}</div>${ic('right',15)}</button>`).join('');
  const heads=entries.filter(([q])=>relevant.has(q)),ministries=entries.filter(([q])=>!relevant.has(q));
  const connected=area==='all'?[]:keys.filter(k=>k!==area&&!cabinets.includes(k)&&active.some(t=>t.k===k&&seen.has(t.q)));
  const focus=inkChoice(area),significant=layers.filter(k=>[focus,'hr','ger','north','rhe','bund','br','pr','du','east','mid','west'].includes(k));
  const keyFor=k=>`<button class="swatch" data-act="mapPick" data-v="${alias[k]||k}"><i style="background:${areaPaint(k)[0]};border-color:${areaPaint(k)[1]}"></i>${esc(country(k,snap))}</button>`;
  const chips=items=>items.map(k=>`<button class="token" data-act="mapPick" data-v="${k}">${esc(country(k))}${ic('right',12)}</button>`).join('');
  const extra=keys.filter(k=>k!==area&&!connected.includes(k));
  const smallLead=y===1945&&['naz','gcab'].includes(area)?`<div class="other-posts">5 月驻地 ${chips(['fl'])}</div>`:area==='fl'?`<div class="other-posts">此前政权 ${chips(['naz'])}</div>`:'';
  const exception=without?spot[4]:area==='hr'&&!heads.length?'此年没有记录到在位皇帝。可查阅同年的国王或摄政。':area==='bund'?'德意志邦联由各成员共同组成，没有统一的世袭君位。':`${y} 年的地方任期暂缺。地图保留这一地名以交代地理背景。`;
  const kin=heads.length===2&&typeof routePanel==='function'?`<button class="compare-sides" data-act="mapRel" data-v="${heads[0][0]}/${heads[1][0]}">${ic('route',15)}对照两位人物${ic('right',14)}</button>`:'';
  const noEra=area.startsWith('occ');
  const near=!entries.length&&!without?(byRegion[area]||[]).slice().sort((a,b)=>Math.min(Math.abs(y-a.a),Math.abs(y-a.b))-Math.min(Math.abs(y-b.a),Math.abs(y-b.b))).slice(0,1):[];
  const related=near.length?`<p class="next-tenure">邻近的记录</p><button class="token" data-act="mapAt" data-v="${near[0].q}/${near[0].i}">${esc(names(near[0].q))} · ${when(near[0].a,near[0].b)} ${ic('right',12)}</button>`:'';
  let competing=y===1786&&['pr','br'].includes(area)?'8 月 17 日，腓特烈·威廉二世继承伯父的王位。':y===1888&&['ger','pr'].includes(area)?'本年先后有三位君主。':y===1618&&['du','br'].includes(area)?'公国在本年发生继位。':heads.length>1?'任期按整年列出，包含同年交接、竞争或共治。':'';
  mapProfile.innerHTML=`<div class="map-result"><h2>${esc(title)}</h2>${spot&&!noEra?`<div class="cart-place">${ic('pin',14)} ${esc(spot[1])} · ${without?'行政中心':!keys.includes(area)?'地理参照':'政治中心示意'}</div>`:''}
  ${mapCards(heads)}${ministries.length?`<div class="caption ministry">政府首脑</div>${mapCards(ministries)}`:''}
  ${!entries.length?`<p class="map-missing">${esc(exception)}</p>${related}`:''}
  ${competing?`<div class="result-caveat">${competing}</div>`:''}${kin}</div>
  ${mapHistory(area,y,heads)}${smallLead}
  ${connected.length?`<div class="other-posts"><span>同人兼任</span>${chips(connected)}</div>`:''}
  <div class="cart-notes">${yearReading(y)}${spot&&!without?`<p class="point-story">${esc(spot[4])}</p>`:''}</div>
  <div class="map-key"><h3>${snap?captionYear(snap)+' 年参考边界':'底图说明'}</h3>
  <div class="color-keys">${(layers.length<7?layers:significant).map(keyFor).join('')}</div>
  <p>${esc(boundaryNote(y,snap))}${!showAll&&!layers.includes(focus)&&!noEra?'所选职衔没有单独绘制疆界。':''}</p>
  ${layers.length>=7?`<details><summary>完整图例 · ${layers.length} 个区域</summary><div class="color-keys">${layers.map(keyFor).join('')}</div></details>`:''}</div>
  ${extra.length?`<details class="other-areas"><summary>${y} 年的其他记录　${extra.length} 项</summary><div>${chips(extra)}${area!=='all'?'<button class="token" data-act="mapPick" data-v="all">查看全部</button>':''}</div></details>`:''}
  <button class="small-guide" data-act="mapInfo">${ic('book',15)} 地图绘制与来源 ${ic('right',15)}</button>`;
  mapProfile.scrollTop=0
 }
 function update(y,region,recenter=true,forced=0){
  if(el('timeTracks'))closeTracks();
  y=clamp(Math.round(Number(y))||state.year,718,1945);
  rtip.hidden=true;hideTip();
  state.year=y;
  active=termsForYear(y);
  keys=uniq(active.map(t=>t.k)).sort((a,b)=>mapOrder.indexOf(a)-mapOrder.indexOf(b));
  if(y===1945)keys.splice(1,0,'fl');
  snap=forced||snapshotFor(y,region);
  state.sheet=snap;state.snapYear=y;
  moreAreas=Object.keys(G.borders[snap]||{}).filter(k=>!keys.includes(k)&&!(k==='wei'&&y>=1933));
  area=keys.includes(region)||moreAreas.includes(region)||region==='all'?region:featuredRegion(y,keys);
  state.region=area;let ep=mapEpoch(y,area);if(state.ep!==ep){state.ep=ep;paintEra()}
  range.value=y;input.value=y;
  syncDates(y,snap,area,region);
  point=Object.fromEntries([...keys,...moreAreas].map(k=>[k,centerOf(k,y)]));
  list=regionTerms(area,active,y);
  if(y===1945&&['gcab','naz'].includes(area))list=list.filter(t=>![K.w4,K.pol7].includes(t.q));
  const opts=[['all','全部地区与职衔（'+keys.length+'）'],...keys.map(k=>[k,country(k)+' · '+point[k][1]]),...moreAreas.map(k=>[k,country(k,snap)+' · 底图'])];
  el('mapForm').innerHTML=selectBox('placeSelect',opts,area,'地区与职衔');
  el('placeSelect').onchange=e=>{desired=e.target.value;update(y,desired,true,snap);el('placeSelect').focus({preventScroll:true})};
  $$('[data-act=mapStep]').forEach(b=>b.disabled=b.dataset.v==='1'?y>=1945:y<=718);
  mapTags();showDetails();
  if(pair&&(!snap||pair===snap)){switchCompare();toast(snap?'已到达对照年，恢复单图。':'此年无参考疆界，已退出对照。')}
  else if(pair)showChanges();
  if(pair)el('nowYear').textContent=captionYear(snap)+' 年';
  state.pair=pair;state.cut=Math.round(100*ratio);
  if(pan){
   if(recenter)pan.reset();
   else paint(lastZ,ox-host.clientWidth/2,oy-host.clientHeight/2)
  }
  writeHash()
 }

 function showChanges(){
  el('cutInput').disabled=false;
  paintChanges(zone,old,inkChoice(area),snap,pair,()=>paint(lastZ,ox-host.clientWidth/2,oy-host.clientHeight/2));
 }
 function switchCompare(y=0){
  pair=snap&&mapYears.includes(+y)?+y:0;
  if(pair&&pair===snap){pair=0;toast('请选另一个时期与当前底图对照。')}
  if(!pair)state.diff='';
  state.pair=pair;state.cut=Math.round(100*ratio);
  gesture.hidden=!pair;
  old.innerHTML=pair?mapInk(pair,'',{},true):'';
  showChanges();writeHash();
  el('cmpToggle').innerHTML=ic(pair?'close':'flip',17)+'<span>'+(pair?'退出对照':'对照')+'</span>';
  el('cmpToggle').setAttribute('aria-pressed',String(!!pair));
  el('cmpToggle').setAttribute('aria-label',pair?'退出对照':'选择另一个年代对照');
  if(pair){
   el('thenYear').innerHTML=`<button data-act="mapCompareList" title="更换对照底图">${captionYear(pair)} 年 ${ic('down',12)}</button>`;
   el('nowYear').textContent=captionYear(snap)+' 年';
   el('cutInput').value=Math.round(ratio*100);
  }
  paint(lastZ,ox-host.clientWidth/2,oy-host.clientHeight/2)
 }
 function chooseSheet(compare){
  const years=[...mapYears];
  const groups=[['法兰克与早期王权',0,962],['中世纪帝国',962,1493],['宗教改革与帝国后期',1493,1806],['邦联与统一',1806,1919],['共和国、独裁与战后分区',1919,1946]];
  el('layerMenu').hidden=true;el('layerToggle').setAttribute('aria-expanded','false');
  let preview=compare?`<p class="map-picker-lead">左侧放置选中的底图，右侧保留当前查询，拖动分界线即可比较。人物只随查询年份变化。</p>`:`<p class="map-picker-lead">点击一幅图，同时切换查询年份。也可在地图旁直接输入任意年份。</p>`;
  showPanel(compare?'选择对照底图':'历史地图集',preview+groups.map(([n,l,h])=>`<div class="sheet-h">${n}</div><div class="map-choice">${years.filter(y=>y>=l&&y<h).map(y=>`<button data-act="mapSheet" data-v="${compare?'cmp':'now'}/${y}" class="${snap===y?'here':''}" ${compare&&snap===y?'disabled':''}><span>${captionYear(y)}</span><b>${validMaps[y]}</b></button>`).join('')}</div>`).join(''),'map-catalog')
 }
 function prefs(){
  for(let [k,on]of Object.entries(layerOpts))frame.classList.toggle('without-'+k,!on);
  paint(lastZ,ox-host.clientWidth/2,oy-host.clientHeight/2)
 }
 function tuckMenu(){el('layerMenu').hidden=true;el('layerToggle').setAttribute('aria-expanded','false')}
 function reveal(e){
  const t=e.target.closest('[data-area],[data-site]');
  if(!t||e.pointerType==='touch'||e.buttons||pan?.isMoving()||!el('layerMenu').hidden||panel.open||profile.open){rtip.hidden=true;return}
  const k=t.dataset.area,key=t.dataset.v;
  let title=k?country(k,snap):t.dataset.site;
  let entries=k?regionTerms(key,active,state.year):[];
  if(state.year===1945&&k?.startsWith('occ'))entries=[];
  if(state.year===1945&&['gcab','naz'].includes(key))entries=entries.filter(t=>![K.w4,K.pol7].includes(t.q));
  let sub=t.dataset.title||uniq(entries.map(t=>names(t.q))).slice(0,3).join('、');
  if(!sub)sub=key?.startsWith('occ')?'战争结束后的分区':(['hh','hb','hl'].includes(k)?'自由市 · 市政自治':k==='el'?'帝国直辖地':'点击查看地域资料');
  if(rtip.dataset.prev!==title+sub||rtip.hidden){rtip.dataset.prev=title+sub;rtip.innerHTML=`<b>${esc(title)}</b><span>${esc(sub)}</span>`}
  rtip.hidden=false;
  let r=host.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  rtip.style.left=clamp(x+15+rtip.offsetWidth>r.width?x-rtip.offsetWidth-12:x+15,5,r.width-rtip.offsetWidth-6)+'px';
  rtip.style.top=clamp(y-rtip.offsetHeight-12<10?y+15:y-rtip.offsetHeight-12,6,r.height-rtip.offsetHeight-5)+'px'
 }
 host.addEventListener('pointermove',reveal);
 for(let ev of ['pointerleave','pointerdown','wheel'])host.addEventListener(ev,()=>{rtip.hidden=true},{passive:true});
 host.addEventListener('pointerdown',tuckMenu);
 host.onkeydown=e=>{
  const offset={ArrowLeft: [62,0],ArrowRight:[-62,0],ArrowUp:[0,62],ArrowDown:[0,-62]}[e.key];
  if(e.target===host&&offset){e.preventDefault();pan.at((host.clientWidth/2-ox-offset[0])/lastZ,(host.clientHeight/2-oy-offset[1])/lastZ,lastZ)}
  if(e.key==='Escape')tuckMenu()
 };
 el('layerMenu').onchange=e=>{let k=e.target.dataset.layer;if(k){layerOpts[k]=e.target.checked;prefs()}};
 actions.mapLayers=()=>{const m=el('layerMenu');m.hidden=!m.hidden;el('layerToggle').setAttribute('aria-expanded',String(!m.hidden));rtip.hidden=true};
 actions.mapInfo=()=>{tuckMenu();mapNotes(snap)};
 actions.mapCompare=()=>{if(pair)switchCompare();else if(snap)chooseSheet(true)};
 actions.mapDates=()=>chooseSheet(false);
 actions.mapCompareList=()=>chooseSheet(true);
 actions.mapSheet=v=>{
  const [mode,y]=v.split('/');
  panel.close();
  if(mode==='cmp')switchCompare(+y);
  else{if(pair)switchCompare();update(+y,desired,true,+y)}
 };
 actions.mapRel=v=>routePanel(...v.split('/'),'compare');
 actions.mapPick=(v,b)=>{
  const stay=!!b.closest('#mapArea');
  if(stay&&v===area&&area!=='all'&&list.length===1&&b.matches('.pin-place')){openPerson(list[0].q);return}
  tuckMenu();
  desired=v;update(state.year,v,!stay,snap);
  if(stay){
   const spot=point[v];
   if(spot){
    let x=spot[2]*lastZ+ox,y=spot[3]*lastZ+oy;
    if((x<20||x>host.clientWidth-20||y<60||y>host.clientHeight-30)&&!v.startsWith('occ'))pan.at(spot[2],spot[3],lastZ)
   }
  }
 };
 actions.mapStep=v=>update(state.year+Number(v),desired);
 actions.yearPick=v=>update(+v,desired);
 actions.sheetPick=v=>{if(mapYears.includes(+v))update(+v,desired,true,+v)};
 actions.sheetStep=v=>{const n=mapYears.indexOf(snap);actions.sheetPick(mapYears[n+Number(v)])};
 actions.alternateSheet=v=>update(state.year,desired,false,+v);
 actions.recenterCut=()=>cutAt(.50);
 actions.swapSheets=()=>{
  if(!pair)return;
  const previous=snap,next=pair;
  pair=0;update(next,desired,false,next);switchCompare(previous);
  $('[data-act=swapSheets]')?.focus({preventScroll:true})
 };
 el('sheetRail').onkeydown=e=>{
  if(!e.target.matches('button'))return;
  const offset={ArrowLeft:-1,ArrowRight:1,Home:-50,End:50}[e.key];
  if(!offset)return;
  e.preventDefault();
  const index=clamp(mapYears.indexOf(+e.target.dataset.v)+offset,0,mapYears.length-1);
  el('sheetRail').children[index].focus()
 };
 input.onchange=()=>{if(!input.value){input.value=state.year;return}update(input.value,desired)};
 input.onfocus=()=>input.select();input.onkeydown=e=>{if(e.key==='Enter'){if(+input.value!==state.year)input.onchange();input.blur()}};
 range.oninput=()=>{input.value=range.value;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>update(+range.value,desired,false))};
 range.onchange=()=>{cancelAnimationFrame(raf);update(+range.value,desired)};
 const dragger=el('cutInput');
 function cutAt(n){ratio=clamp(n,.08,.92);dragger.value=Math.round(100*ratio);state.cut=Math.round(100*ratio);writeHash();paint(lastZ,ox-host.clientWidth/2,oy-host.clientHeight/2)}
 dragger.oninput=()=>cutAt(+dragger.value/100);
 for(const grip of [dragger.parentElement,$('.cut-line',gesture)]){
  grip.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();grip.setPointerCapture(e.pointerId);dragger.focus({preventScroll:true})};
  grip.onpointermove=e=>{if(grip.hasPointerCapture(e.pointerId)){let r=host.getBoundingClientRect();cutAt((e.clientX-r.left)/r.width)}};
  grip.onpointerup=grip.onpointercancel=e=>{if(grip.hasPointerCapture(e.pointerId))grip.releasePointerCapture(e.pointerId)};
  grip.ondblclick=()=>cutAt(.50)
 }
 el('layerToggle').setAttribute('aria-label','显示图层');
 el('cmpToggle').setAttribute('aria-label','选择另一个年代对照');
 if(!initialCompare||initialCompare===initialSheet)state.diff='';
 update(state.year,state.region,true,initialSheet);
 if(!desired)desired=area;
 if(initialCompare&&initialCompare!==snap){switchCompare(initialCompare);dragger.value=Math.round(100*ratio)}
 pan=connectPan(host,paint,bounds,{minScale:.28,maxScale:13});
 for(const [k,on]of Object.entries(layerOpts))frame.classList.toggle('without-'+k,!on);
 const rail=el('sheetRail');
 const railObserver=new ResizeObserver(()=>{const b=$('[aria-pressed=true]',rail);if(b)rail.scrollLeft=b.offsetLeft+(b.offsetWidth-rail.clientWidth)/2});
 railObserver.observe(rail);
 const stop=teardown;
 teardown=()=>{railObserver.disconnect();cancelAnimationFrame(raf);stop();for(const k of ['mapPick','mapInfo','mapLayers','mapStep','mapCompare','mapCompareList','mapSheet','mapRel','mapDates','yearPick','sheetPick','sheetStep','alternateSheet','recenterCut','swapSheets'])delete actions[k]}
}
