# 资料、方法与署名

[回到项目说明](../README.md) · [人物图像清单](images.csv) · [地图与装饰清单](illustrations.csv)

## 从一个人开始查证

在站内按 `/`，输入 `Q33550` 可找到腓特烈二世。打开“史料与图像”能看到对应的 [Wikidata 实体](https://www.wikidata.org/wiki/Q33550)、[《德意志传记》索引](https://www.deutsche-biographie.de/pnd118535749.html)、图像文件及相关时代资料。[《德意志传记》对继任者的记述](https://www.deutsche-biographie.de/pnd11869362X.html)列有父亲奥古斯特·威廉、伯父腓特烈大帝和 1786 年 8 月 17 日的继位日期。专题阅读和政体概览提供背景，不足以单独证明某条亲属关系。

| 记录 | 收录与呈现方式 |
| --- | --- |
| 人物 | 3,957 个 `Q` 编号指向 Wikidata，另有 15 个 `B` 编号只在本项目内使用。姓名可能存在多个译名。 |
| 生平 | 561 人有专写小传。其余档案按已有身份、亲属和日期组合简述。缺失的生卒年保留问号，推定年份保留“约”。 |
| 亲缘 | 父母和配偶记录构成主要连线，子女由父母记录反查。三代家谱可以分批展开子女。祖谱中同一人可能经不同支系重复出现。 |
| 公职 | 831 段原始头衔任期。继承线按地区和公职排列，合并同一人在同一职系首尾相接的任期，保留王号变动。摄政和代理另作标记。1918 年后的德国公职按其实际头衔列出。 |
| 同时代人物 | 以主要任期重叠为依据，选取其他地区的代表人物。只重合一个年份时，两人未必实际同时在任。路易十五的 1715–1774 年任期引自[凡尔赛宫](https://www.chateauversailles.fr/decouvrir/histoire/grands-personnages/louis-xv)，仅作对照，未计入本地人物和任期总数。 |

亲缘事实和部分日期来自 [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) 的 CC0 结构化数据。可按档案中的 GND 编号查阅[《德意志传记》](https://www.deutsche-biographie.de/)。[德国史文献与图像](https://germanhistorydocs.org/)与[哈布斯堡家族谱表](https://www.habsburger.net/en/family-tree)可用于延伸阅读。其他王表、文献、档案链接见站内“阅读指南与史料”。

## 地图的两个年份

**查询年份**筛选当年有记录的统治者、公职、政体和纪事。缺少当年纪事时显示时代背景。**参考疆界**写明屏幕上这幅底图所属的时期。地图按离散截面切换，未按年份推算中间的边界。

以普鲁士为例，查询 1715 年时默认选取分区更详细的 1714 年图，也可以改用 1715 年概图。对照 1815 年与 1871 年时，左、右两图可以互换。选择同一地区后，图例从早到晚着色。红色为仅在早图出现的范围，绿色为仅在晚图出现的范围，金色为两者重叠的范围。结果受选区、投影、简化与原图误差影响，不能直接用于计算领土转让面积。

36 个截面使用欧洲等积方位投影 EPSG:3035。图层保存在 [`atlas.js`](../dist/atlas.js) 的 `geo.borders` 中，可以读取和修改 SVG 路径。

地形起伏使用项目已有的本地晕渲图层，并通过原创 SVG 渐变增加柔和方向光。本次视觉更新未新增地图图像、PDF 或第三方底图素材。光影仅用于视觉层次，不表示疆界、面积或政治控制。

- [André Ourednik 的 Historical Basemaps](https://github.com/aourednik/historical-basemaps) 提供部分历史底图。筛选、合并、简化和重投影后的相关数据沿用 [GPL-3.0](../dist/licenses/Historical-Basemaps.txt)。
- [地图与装饰清单](illustrations.csv) 列出 17 份 Wikimedia Commons 历史图源和 5 份装饰图像。历史图源可能只覆盖一幅地图的某个区域，同一文件也可能用于多个年代。各图层经配准、重描、选区、简化和中文标注，沿用对应条目的授权条件。
- [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) 提供公有领域的海岸线、水系与地形参考。地图地点标示政治、巡行、加冕或选举中心，不能据此推定固定首都。
- README 的对照图中，1815 年普鲁士轮廓来自 Alphathon，德意志邦联轮廓来自 TRAJAN 117，相关改编图层按 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) 共享。1871 年德意志帝国轮廓来自 Milenioscuro，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。文件名、底图作者与出处见[地图与装饰清单](illustrations.csv)。

## 肖像与纹章

[人物图像清单](images.csv) 中每行对应一份人物图像记录。同一幅群像可能分别裁取多人，所以 2,549 份记录对应 2,542 个不同的 Commons 文件名。小图经过裁切、缩放、WebP 转码，部分作锐化或色调调整。27 幅额外的大图来自同一来源的公版完整画幅。相框、王冠和帝冠是本站界面元素。未收录图像时显示剪影。

2026 年 12 月 15 日，经 Commons 公开的 MediaWiki API 查询，清单所列 2,564 个不同文件均可定位，返回的 `LicenseShortName` 与清单的许可标示一致。此次比对覆盖文件名与许可字段，无法据此独立判定全部著作权归属或画中人物身份。

再使用时，请同时保留图名、作者或来源、文件页链接、许可版本与改动说明。CC BY-SA 图像的改编版本沿用相应版本的相同方式共享条款。CC0、Public domain 和 No restrictions 是不同的权利标示，其中 [No restrictions](https://www.flickr.com/commons/usage/) 表示来源机构未发现已知版权限制。文件页与所在法域的具体条件仍需核对。

部分历史图像没有完整作者资料。以下两份采用 CC BY-SA 3.0 的文件页缺少原作者姓名，清单保留转存或修整者的实际角色。

- [Boleslav-II-Bohemian.jpg](https://commons.wikimedia.org/wiki/File:Boleslav-II-Bohemian.jpg) 对应 `Q456174`，Berlingo 转存，DrJunge 修整图像。
- [Stephan II. (Bayern).jpg](https://commons.wikimedia.org/wiki/File:Stephan_II._%28Bayern%29.jpg) 对应 `Q63178`，Gogafax 初传至英语维基百科，Wuzur 转存至 Commons。

家族代表图案按纹章描述简绘，部分取自某一时期的支系或领地。各家族的参考条目见[纹章代码](../dist/heraldry.js)和站内“家族纹章与支系图案”。同一人的完整纹章可能随身份和时代变化。

## 字体、代码和勘误

随附字体为 [Noto Serif SC](../dist/licenses/Noto-Serif-SC.txt)、[Cinzel](../dist/licenses/Cinzel.txt) 和 [Cormorant Garamond](../dist/licenses/Cormorant-Garamond.txt)，适用 SIL Open Font License 1.1。项目使用了字形子集。代码与中文撰写内容按 [GNU GPL 第 3 版](../LICENSE) 发布。第三方素材遵循各自的授权。

[提交勘误](https://github.com/Abbbbyyyy/deutsche-dynastien/issues/new)时，请注明人物编号、涉及的关系或任期、当前文字和建议改法，并附可查证的页码或链接。地图问题请同时写出查询年、参考疆界和选中地区。涉及图像时，请附清单中的原始文件名。请勿在公开反馈里附带本机文件路径或私人账号信息。
