'use strict';
// Original, simplified charges drawn from the recorded blazons. No retrospective arms for pre-heraldic rulers.
const heralds={
 '霍亨索伦':['霍亨索伦本家四分盾，银、黑相间','Hohenzollern','zollern'],
 '哈布斯堡':['哈布斯堡早期家纹，金地红狮','Habsburg','habsburg'],
 '哈布斯堡－洛林':['三分盾，分别代表哈布斯堡、奥地利和洛林','Habsburg-Lothringen','lorraine'],
 '卢森堡':['卢森堡伯爵纹章，银蓝横条与红狮','Haus_Luxemburg','lux'],
 '维特尔斯巴赫':['巴伐利亚支系的银蓝菱纹，1242 年后沿用','Wittelsbach','bavaria'],
 '霍亨斯陶芬':['施瓦本公爵三狮纹章，金地三只黑色行狮','Stauferlöwen','staufer'],
 '符腾堡':['符腾堡伯爵纹章，金地三枝黑色鹿角','Hirschstange','antler'],
 '韦廷':['萨克森支系的黑金横条与绿芸香冠带','Haus_Wettin','saxony'],
 '汉诺威':['汉诺威纹章中的萨克森白马图案','Sachsenross','horse'],
 '韦尔夫':['不伦瑞克支系双狮图案','Herzogtum_Braunschweig-Lüneburg','duo'],
 '阿斯坎尼':['阿斯坎尼家族巴伦施泰特支系的黑金横纹','Askanier','stripes']
};
const imperialCrown=`<svg class="regalia imperial-crown" viewBox="0 0 48 39" aria-hidden="true">
 <path fill="#802e35" stroke="currentColor" stroke-width="1.7" d="M6 17 Q7 9 16 13Q20 7 24 9Q28 7 32 13Q41 9 42 17L38 31 10 31Z"/>
 <g stroke="currentColor" fill="none" stroke-linejoin="round" stroke-width="2.4"><path d="M24 1V10M20 4H28M23 10Q12 10 18 27M25 10Q36 10 30 27M24 10V28M4 17L10 34Q24 31 38 34L44 17M9 29Q24 26 39 29"/></g>
 <path fill="currentColor" d="M5 18L15 24 16 17 23 25 24 14 25 25 33 17 34 24 43 18 39 29Q25 26 9 29Z M9 35Q24 32 39 35L38 38Q24 35 10 38Z"/>
 <g fill="#f8e2a4" stroke="#886333" stroke-width=".6"><circle cx="4" cy="17" r="2.2"/><circle cx="15.5" cy="16.5" r="1.7"/><circle cx="32.5" cy="16.5" r="1.7"/><circle cx="44" cy="17" r="2.2"/><circle cx="24" cy="9.5" r="3"/></g></svg>`;
const isEmperor=p=>p.king&&p.t?.some(([k,,,t])=>!['cons','reg'].includes(k)&&/皇帝|女皇/.test(t)&&!/未实际|主张存疑/.test(t));
const isMonarch=p=>p.king&&!['Q191003','Q354823'].includes(p.id);
const houseUrl=h=>'https://de.wikipedia.org/wiki/'+encodeURIComponent(heralds[h][1]);
let shieldCount=0;
function familyMark(h){
 const mark=heralds[h];if(!mark)return '';
 const id='arms'+(++shieldCount),shape='M4 5H76V47Q76 76 40 90Q4 76 4 47Z';
 const gold='#e7b947',silver='#fff7df',blue='#3979a1',red='#a92430',black='#272423';
 const field=color=>`<rect width="80" height="94" fill="${color}"/>`;
 const bands=(dark,light)=>field(light)+Array.from({length:5},(_,i)=>`<rect y="${4+i*16}" width="80" height="8" fill="${dark}"/>`).join('');
 const lion=`<g fill="${red}" stroke="#751b25" stroke-width=".9"><path d="M35 20L27 20 25 17 24 21 17 23 16 28 26 29 21 34 28 33 30 31 33 36 25 39 15 33 14 28 10 31 12 38 25 47 35 44 32 49 20 51 15 45 11 47 16 56 33 56 42 52 43 57 28 62 23 70 32 70 34 66 46 65 48 60 50 68 44 76 51 77 58 68 56 58 60 57 53 52 45 39 49 35 43 26 44 20Z"/><path fill="none" stroke="${red}" stroke-width="4" d="M52 56C73 60 54 28 64 25S60 14 64 12"/><path d="M58 21Q55 13 67 12L65 19Z"/><circle cx="27" cy="24" r="1.3" fill="#eee0ad"/></g>`;
 const pass=`<path d="M8 6L16 6 20 2 22 6 26 6 24 10Q31 7 45 8 58 10 56 5T47 4L42 2Q54 -4 60 4 65 14 49 12L54 18 59 19 58 21 48 21 43 15 36 21 29 21 31 18 35 16 25 16 21 21 12 21 15 18 19 18 20 13 13 15 6 13 4 10 14 12 17 9 9 10Z"/>`;
 const charges={
 zollern:field(silver)+`<path fill="${black}" d="M40 4H77V44H40ZM3 44H40V92H3Z"/>`,
 habsburg:field(gold)+lion+'<path fill="#365784" d="M24 19L21 11 28 15 33 9 37 15 44 11 42 19Z"/>',
 lux:bands(blue,silver)+lion+'<path fill="#ebbf49" stroke="#905614" d="M24 19L21 11 28 15 33 9 37 15 44 11 42 19Z"/>',
 lorraine:field(gold)+`<g transform="translate(1,15)scale(.41 .63)">${lion}</g><path fill="${red}" d="M28 3H52V90H28ZM52 10L77 35V57L52 32Z"/><path fill="${silver}" d="M28 33H52V54H28Z M53 22l5 3 1-4 2 4-4 5ZM61 30l5 3 1-4 2 4-4 5ZM69 38l5 3 1-4 2 4-4 5Z"/>`,
 bavaria:field(silver)+`<pattern id="${id}r" patternUnits="userSpaceOnUse" width="22" height="46" patternTransform="rotate(-36 40 44)"><path fill="${blue}" d="M11 0L22 23 11 46 0 23Z"/></pattern><rect width="80" height="94" fill="url(#${id}r)"/>`,
 stripes:bands(black,gold),
 saxony:bands(black,gold)+'<path d="M2 12L67 76" stroke="#43874d" stroke-width="9"/><path d="M8 9L72 72" stroke="#509651" stroke-width="11" stroke-dasharray="6 5"/>',
 staufer:field(gold)+[9,31,53].map((y,i)=>`<g fill="${black}" transform="translate(${i===2?12:5} ${y}) scale(${i===2?.84:1.07} .91)">${pass}</g>`).join(''),
 duo:field(red)+[16,43].map(y=>`<g fill="${gold}" transform="translate(6 ${y})">${pass}</g>`).join(''),
 antler:field(gold)+[9,32,55].map((y,i)=>`<path fill="${black}" transform="translate(${i===2?14:6} ${y}) scale(${i===2?.78:1} 1)" d="M6 20L2 13L8 14Q16 16 18 1Q22 4 20 13Q34 12 35 1Q40 4 37 11Q48 10 53 1L52 9L66 3Q60 15 6 20Z"/>`).join(''),
 horse:field(red)+`<path fill="${silver}" d="M11 29L20 17 19 10 25 15 30 12 37 18Q41 24 41 34L57 43Q64 40 66 33L68 23Q76 42 62 47L60 55 66 65 60 65 52 58 46 63 38 77 33 76 41 59 46 51 34 47 24 51 15 63 11 60 21 45 29 42 18 37 11 42 8 39 17 31 28 35 28 24 17 31Z"/>`
 };
 return `<svg class="arms" viewBox="0 0 80 94" role="img" aria-label="${esc(mark[0])}"><title>${esc(mark[0])}</title><defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})">${charges[mark[2]]}</g><path fill="none" stroke="#886933" stroke-width="2.6" d="${shape}"/><path fill="none" stroke="#f4ddb2" stroke-width="1" d="M6 7H74V47Q74 74 40 87Q6 74 6 47Z"/></svg>`;
}
function heraldGuide(){
 return `<details class="essay-sources"><summary>家族纹章与支系图案 · ${Object.keys(heralds).length} 种</summary><p>盾徽按纹章描述简绘，部分采用某一支系或领地的代表图案。个人完整纹章随头衔与年代变化。早于纹章制度的王朝不补绘家徽。</p><div class="sources">${Object.entries(heralds).map(([h,v])=>urlLink(houseUrl(h),h+' · '+v[0])).join('')}</div></details>`
}
