# 德意志王朝志 · Deutsche Dynastien

1786 年，腓特烈大帝去世，普鲁士王位传给了[侄子腓特烈·威廉二世](https://www.deutsche-biographie.de/pnd11869362X.html)。沿家谱可以找到他们的共同祖先，沿王位继承线可以查到两人的交接。把地图切到同一年，还能看到当时的皇帝和其他邦国的统治者。

《德意志王朝志》是一部可以离线阅读的中文历史图谱。主线从查理曼到 1945 年，另收部分早期家族。**Galerie 3.1** 收录 3,972 位人物、2,549 份图像档案、561 篇小传、831 段头衔任期、20 篇历史专题和 36 个地图截面。

**[下载完整项目 ZIP](https://github.com/Abbbbyyyy/deutsche-dynastien/archive/refs/heads/main.zip)** · [资料与署名](docs/SOURCES.md) · [报告勘误](https://github.com/Abbbbyyyy/deutsche-dynastien/issues/new)

解压 ZIP 文件，双击 **`dist/index.html`** 即可阅读。保留整个 `dist` 目录，图像、地图和字体都在里面。无需安装软件或注册账号，打开外部史料链接时才需要联网。

![腓特烈·威廉一世的三代家谱，双线表示婚姻，金线连接亲子](docs/family.webp)

## 从三个问题开始

| 想查什么 | 在图谱中如何找到 |
| --- | --- |
| 腓特烈大帝的侄子是哪位王子的儿子？ | 按 `/` 搜索 `Q33550`，打开“任期与头衔”中的普鲁士王位继承线。点击两任君主之间的“兄弟之子”，查看经由奥古斯特·威廉的亲缘路径。 |
| 维多利亚女王与威廉二世隔了几代？ | 搜索 `Q9439`，点“查找亲缘”，选择威廉二世。沿维多利亚长公主这一支向下读，再查 `1888` 年的德意志帝国，查看三位皇帝的任期。 |
| 为什么查 1715 年的普鲁士，会看到 1714 年的地图？ | 从首页进入“历史地图”。查询年份决定人物、政体与纪事，参考疆界标出底图年代。保留 1715 年的查询，试着在 1714 年详图和 1715 年概图之间切换。 |

**比较疆域时**，选择 1871 年，再调出 1815 年对照图。拖动分界线核对同一地点，或选择普鲁士，查看两期图面上各自独有和共有的区域。轮廓差异也可能来自制图精度、选区和投影。站点不会在两个截面之间插算逐年疆界。

![1815 年与 1871 年的普鲁士，三色图例区分两期的疆界差异](docs/atlas.webp)

## 在人物、家族与年代之间切换

- **家族谱系**有三代家谱、血缘追溯、完整家族树、王位继承线和政治联姻五种视图。悬停或用键盘聚焦肖像，可同时追踪相关人物和连线。祖谱最多显示五代，左右拖动可看旁侧分支。
- **人物档案**支持两种读法。桌面上打开右侧快速档案，仍能点选左侧家谱。展开完整传记，可以比较同时代统治者的任期，再从纪事年份进入地图。27 位人物另附完整画幅。
- **多轨年表**在同一时间刻度上分列政体、王朝、任职者和事件。把时间范围改为 400 年，即可看到普鲁士王国与神圣罗马帝国的并存时期。

![手机视图依次显示夜间家谱、腓特烈二世的传记和同时代人物任期](docs/reading.webp)

按 `/` 查姓名、人物编号、家族、事件或年份。使用方向键平移，按 `0` 复位，按 `Esc` 收起传记或关闭面板。触屏支持双指缩放，拖动档案顶部短线可以调整高度。离线版的复制按钮只复制人物编号，粘贴到另一份图谱的检索框即可定位。

收藏和日夜主题由当前浏览器保存，最近查看只保留在本次页面中。下载版与托管版各自保存。项目没有内置账户、云端同步或访问分析。

## 查证与再使用

本图谱适合查阅和比较。任期按年记录，同年交接、共治及有争议的头衔需要结合史料判断。家谱留空表示本版缺录，跨家族婚配记录本身无法证明政治动机。早期人物的后世绘像也不能用作本人容貌的直接证据。

代码与中文撰写内容沿用 [GPL-3.0](LICENSE)。图像、地图、字体和数据各有许可。复用前请核对[人物图像清单](docs/images.csv)、[历史图层与装饰清单](docs/illustrations.csv)及[来源说明](docs/SOURCES.md)。反馈史实时，请附人物编号或查询年份、对应视图、建议修正和能查证的文献页码或链接。

<details>
<summary><strong>开发、测试与打包</strong></summary>

静态入口是 `dist/index.html`，脚本按文档中的顺序加载。可以直接打开文件，也可以在项目根目录运行以下命令，访问 [本机预览](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

| 路径 | 内容 |
| --- | --- |
| `dist/atlas.js`、`dist/gallery/` | 人物、亲缘、地图、出处和 18 卷图集 |
| `dist/catalog.js`、`dist/art/portraits/` | 图集索引、首屏缩略图与完整画幅 |
| `dist/FILES.sha256` | 除清单自身之外的静态文件摘要 |
| `tests/` | 数据、浏览器交互、触控、资源失败、可访问性和 WebKit 测试 |
| `tools/credits.cjs` | 从站内数据生成两份署名清单 |
| `tools/release.py` | 生成静态 ZIP、离线 HTML 及可选增量包 |

开发检查使用 Node.js 20 或更高版本及 Python 3.9 或更高版本。

```sh
npm ci --ignore-scripts
npx playwright install chromium
npm test
npm run test:a11y
CHECK_MANIFEST=1 npm run test:catalog
```

设置 `CAPTURE_DIR` 可在交互测试时保存截图，`CHROME_TEST` 可指定 Chromium 可执行文件。安装了 macOS 开发工具的设备还可运行 `swift tests/WebKitProbe.swift "$PWD/dist/index.html"`。WebKit 检查使用桌面引擎，触摸操作由 Chromium 模拟。

更改署名后，运行 `npm run credits` 更新 CSV。运行 `npm run release` 重新生成静态文件清单和 `release/` 内的两份成品。再运行 `CHECK_MANIFEST=1 npm test` 检查新清单、署名与交互。部署静态文件时把包含 `index.html` 的 `dist/` 作为根目录。托管平台单独管理访问权限。

如需增量包，运行 `npm run release -- --previous /path/to/previous/dist`。先在旧版的副本上覆盖增量、核对全部文件摘要。旧版缺少对应文件时请使用完整包。

</details>

<details>
<summary><strong>English overview</strong></summary>

Deutsche Dynastien is a Chinese-language, offline atlas of royal families, offices and historical territories in Central Europe. It follows the main story from Charlemagne to 1945. Download the ZIP, extract it and open `dist/index.html` in a browser. Search for `Q33550` to start with Frederick the Great. The selected year determines officeholders and events. The map shows the date of its source boundaries separately.

See [sources and credits](docs/SOURCES.md), [portrait records](docs/images.csv) and [map and illustration records](docs/illustrations.csv) for the terms that apply to individual assets.

</details>
