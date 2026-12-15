# 德意志王朝志 · Deutsche Dynastien

**Galerie 3.1** 覆盖查理曼至 1945 年的德意志王权、跨国婚姻及各邦领地，另收部分早期人物。馆藏包括 3,972 人、2,549 份图像档案、561 篇小传、831 段头衔、20 篇历史专题和 36 个地图截面。

![腓特烈·威廉一世的三代家谱](docs/family.webp)

## 三条阅读路线

- **亲属与继承**　从腓特烈大帝转到普鲁士王位继承线。点击他与腓特烈·威廉二世之间的标记，可以看见王位传给了侄子。家庭关系和公职先后各有记录。
- **跨国婚姻**　用“查找亲缘”比较维多利亚女王与威廉二世。通过维多利亚长公主查看两代关系，进入 1888 年地图对照德意志三位皇帝。
- **领土与时间**　打开 1715 年普鲁士。可在 1714 年详图和 1715 年概图之间切换。对照 1815 年和 1871 年时，可先拖动分界线，再选择普鲁士察看两张图上的轮廓差异。多轨年表将政体、王朝、任职者及事件置于同一时间刻度。

![1815 与 1871 年普鲁士图面差异](docs/atlas.webp)

## 使用

直接打开 `dist/index.html`，或使用 `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist` 在本机预览。静态文件、字体、地形与图像可以离线运行，出处链接需要网络。没有服务器端账户、分析脚本或云存储。托管方负责访问控制。

按 `/` 查人物、年份、家族或事件。指向肖像追踪亲缘，点肖像切换档案。触屏支持平移、双指缩放与拖动底部抽屉。按 `Esc` 返回，按 `0` 重置图谱。收藏保存在当前浏览器的 `deutsche-dynastien:favourites:v1`，主题保存在 `dynasties.theme`。浏览历史只在本次页面中保存。

## 文件与再现

| 路径 | 内容 |
| --- | --- |
| `dist/index.html` | 静态入口，脚本顺序也是依赖顺序 |
| `dist/atlas.js`、`dist/gallery/` | 人物、亲缘、地图、出处和 18 卷原始图集 |
| `dist/catalog.js`、`dist/art/portraits/` | 卷索引、首屏图像与 27 张完整画幅 |
| `dist/FILES.sha256` | 除清单自身之外的所有静态文件摘要 |
| `tests/` | 数据完整性、浏览器交互、触控、资源失败、可访问性与 WebKit 检查 |
| `tools/release.py` | 生成完整 ZIP、离线 HTML，以及可选的增量 ZIP |

测试使用 Node.js 20 或更新版、Python 3.9 以上。运行站点本身无需安装依赖。

```sh
npm ci --ignore-scripts
npx playwright install chromium
npm test
npm run test:a11y
npm run release
CHECK_MANIFEST=1 npm run test:catalog
```

设置 `CAPTURE_DIR` 可在交互测试时保存截图，设置 `CHROME_TEST` 可指定 Chromium 可执行文件。在安装了 macOS 开发工具的设备上，还可运行 `swift tests/WebKitProbe.swift "$PWD/dist/index.html"`。WebKit 检查使用桌面引擎，触摸操作由 Chromium 模拟。

`npm run release` 在 `release/` 内生成可部署的站点包与双击可用的单文件。要制作增量包，另传 `-- --previous /path/to/previous/dist`。部署前将增量叠加到旧版副本，核对全部文件摘要。若旧版缺少所需文件，请使用完整包。发布根目录是包含 `index.html` 的 `dist/`，已有项目的访问设置由平台单独保留。

## 阅读边界与许可

任期按整年呈现，全年交接、短期代行、异议选举与重叠职权须结合史料判断。王室联姻记录只证明记载中的婚配关系。地图来自不同时点和精度的历史图稿，不进行逐年插值。叠加中的“新增、丧失、保留”仅按图面范围计算，制图方法和选区也会造成差异。人物来源可在相应档案及阅读指南中核对。

代码和中文撰写内容沿用 GPL-3.0。图像、字体与历史图层各有许可。详见 [资料说明](dist/README.txt)、[许可证目录](dist/licenses) 和每位人物的“史料与图像”。路易十五的在位对照引自[凡尔赛宫资料](https://www.chateauversailles.fr/decouvrir/histoire/grands-personnages/louis-xv)，未作为新人物加入原始家谱。
