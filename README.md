# MYRail Simulator

[2.0 工程计划、任务状态与浏览器测试](docs/ROADMAP.md)

在浏览器中驾驶马来西亚机场铁路 ERL 7。新安装默认使用英语。设置菜单依次显示英语、马来语、简体中文、繁體中文。

支持 KLIA Transit 和 KLIA Ekspres 双服务、KL Sentral 至 KLIA T2 全线双向运行、从沿线车站发车练习、马来语和英语车内广播，以及简体中文、繁體中文、English 和 Bahasa Melayu 界面。沿线场景由真实建筑轮廓、道路和开源地形高程驱动。

[打开网页版](https://huamengze.github.io/MYRail-Simulator/) · [游戏机制说明](GAMEPLAY.md) · [更新记录](UPDATE.md)

从驾驶菜单可选择 MRT Putrajaya Line 双向及中途发车站，使用自由驾驶或乘客观光，也可在 Putrajaya Sentral 停站时换乘机场线。布城线含独立地图、双语报站、公开班距生成的对向车流和简化车站模型。

Beta 6 合并本地 Beta 5 的改动，更新 MYRS 图标、驾驶室、车厢、轨道、站台与沿线场景。按 V 切换驾驶室、车尾跟随和客厢，拖动环视，双击回正。MRT 布城线停车对位范围为 ±0.5 米，机场线为 ±12 米。

Beta 4 收录 Alpha 38–66，新增布城线、综合路网、默认动态天气、双语女声报站和 KLIA T1 双向站厅修正。

Alpha 39 在乘客观光中加入 Putrajaya 换乘。停站时可转到另一条线路继续观光，换乘会开启新车次。

Alpha 40 为 MRT 全线加入 90 米采样间距的公开地形高程。轨面采用平滑的渲染基准和模拟的高架、隧道高度。

Alpha 41 为五个 MRT 站区加入基于 OpenStreetMap 的建筑、道路与地表轮廓，包括 Putrajaya Sentral 换乘中心、巴士总站与停车楼。

Alpha 42 将地图地景扩展到全部 36 个 MRT 运营站周边，双向共用建筑、道路与地表轮廓。

Alpha 43 为 Putrajaya Sentral 的 MRT 站房制作独立外观，按地图定位入口，参考实景照片增加金属屋檐、玻璃带、木色竖向格栅和入口雨篷。

Alpha 44 为 MRT Hyundai Rotem 车组加入独立车头模型、红银黄涂装、每节车每侧四组滑门和纵向客厢座椅。

Alpha 45 为 MRT 36 站加入离线双语语音。广播先播马来语，再播英语。

Alpha 46 根据 Rapid KL 公开的分时班距生成 MRT 对向列车，并为 Putrajaya 换乘站加入另一条线路的可见列车。右下角小地图加高，线路详情只列所选线路的车站。

Alpha 47 为 MRT 沿线和 Putrajaya 两侧股道增加植被净空，并补上道路急弯外角的裁切。场景测试用游戏地形采样逻辑检查双向全线生成的地图建筑和路面。

Alpha 48 修复 16 Sierra 站区地形侧缘越过净空底线的问题，布城线地形裁切随轨面坡度变化。已有程序化站盒的高架站停用重复的普通地图外壳。

Alpha 49 让布城线四节编组以地图站点为中心对齐站台，统一车头视角、信号和停车牌的渲染基准。运行里程和存档坐标沿用原值。

Alpha 50 为 16 Sierra 建模中央岛式站台。两侧股道逐渐分开，列车停稳后朝中央平台开门。

Alpha 51 将岛式站台扩展至 20 座经 MRT Corp 核实的布城线高架站，各站间距由双向地图轨迹估算。

Alpha 52 补齐 Kampung Selamat、Sri Damansara Sentral、Kentonmen 和 Sungai Besi 的双侧站台及相应桥面。

Alpha 53 为布城线六座地下站及半地下 Jalan Ipoh 加入中央岛式站台、展宽隧道和站台照明过渡。

Alpha 54 接入机场铁路自由驾驶的公开班表，优化 Putrajaya 换乘视野，并为三座布城线地下站补齐分层站台。右下角地图加高，大小地图都只显示当前服务的停靠站。

Alpha 55 加入全行程性能报告。从发车至终点结算采集长帧和渲染资源，支持中途发车、观光倍速及停站。启动参数和实测见 [性能测试](PERFORMANCE.md)。

Alpha 56 将 Putrajaya 换乘站邻线的轨道、桥面及站台按区段合批。邻线列车按班次出现时加载，离站后释放换乘场景资源。

Alpha 57 在行程报告中加入长帧里程、新生成的分块数量、场景准备耗时和绘制提交耗时。测试方法与结果见 [性能测试](PERFORMANCE.md)。

Alpha 58 统一机场铁路与 MRT 布城线地图版式，加入综合路网及 MRT Corp 官方图对照。

Alpha 59 将右下角小地图、单线图和综合图改为正方形，线路按轨迹范围居中。

Alpha 60 让仪表盘与方形小地图共用响应式宽度，左右边缘对齐。

Alpha 61 为机场铁路六站加入马来语和英语站台牌，显示站名、服务、方向及适用的换乘信息。

Alpha 62 默认启用动态天气，并为 ERL 与 MRT 的 138 段车内广播换用离线神经女声。
Alpha 63 让普通行车的双语广播依序播放，倍速观光优先播放停站与终点广播。

## 单文件网页版

下载 `MYRail-Simulator.html` 后，用支持 WebGL 2 的 Edge 或 Chrome 打开即可游玩。该文件内置游戏、地图与报站音频，可离线运行。源代码中运行 `pnpm build:portable` 可生成 `portable/MYRail-Simulator.html`。浏览器对本地文件的存档支持可能不同。

## 启动

使用 Node.js 20.19+（20.x）或 22.12+。在解压后含有 `package.json` 的目录运行：

```bash
npm install
npm run dev
```

打开终端显示的地址，通常是 `http://localhost:5173/`。使用 pnpm 时可运行 `pnpm install` 和 `pnpm dev`。浏览器需要 WebGL 2。

```bash
npm test
npm run build
npm run preview
```

交付包包含预构建的 `dist/`。它可以部署到静态文件服务器，也可以用 `python -m http.server 8080 --bind 127.0.0.1 --directory dist` 在本机运行。地图几何、地形高程和报站音频随项目提供，游戏运行无需后端、地图服务或在线语音 API。

版本历史、Beta 验收和后续维护步骤见 [更新记录](UPDATE.md)。原创项目代码采用 [MIT 许可证](LICENSE)。地图、高程、第三方代码和素材的条款见 [第三方来源和许可](public/notices/README.md)。静态构建在 `dist/notices/` 附带许可，单文件 HTML 在文件内附带相同说明。

## KLIA Ekspres

在「驾驶菜单」中选择 KLIA Ekspres。常规快车服务只停 KL Sentral、KLIA T1 和 KLIA T2，列车通过沿线其余三站，地图只显示这三个停靠站。两个方向使用独立的地图线路关系，并播放对应服务的马来语和英语广播。游戏中站间巡航段限速为 145 km/h，车型上限为 140 km/h。站口和信号保护仍可要求更低速度。 [ERL 常规服务资料](https://www.kliaekspres.com/products-fares/klia-ekspres/) · [机场方向地图关系](https://www.openstreetmap.org/relation/8119878) · [市区方向地图关系](https://www.openstreetmap.org/relation/8119879)

## 站序与里程

| 机场方向站序 | 距上一站 | 累计 |
| --- | ---: | ---: |
| KL Sentral | — | 0.00 km |
| Bandar Tasik Selatan | 9.14 km | 9.14 km |
| Putrajaya & Cyberjaya | 22.48 km | 31.62 km |
| Salak Tinggi | 15.18 km | 46.80 km |
| KLIA T1 | 9.52 km | 56.31 km |
| KLIA T2 | 2.44 km | 58.75 km |

站名和顺序经运营方线路表核对。模拟里程按 OpenStreetMap 两个方向的铁路轨迹，在各方向标注的停车点之间累计测得，未做游戏尺度压缩。返程使用其独立轨迹，约 58.74 km。表中各项分别舍入。运营方公布 KL Sentral 至 KLIA T1 的名义距离为 57 km，马来西亚国会报告所列 T1 至 T2 延伸工程长度为 2.2 km。地图停车点测距、官方公布的整段距离和延伸工程长度使用不同的测量口径。 [运营方站序](https://www.kliaekspres.com/products-fares/klia-transit/) · [运营方里程](https://www.kliaekspres.com/about-us/) · [国会延伸工程资料](https://www.parlimen.gov.my/pac/review/docs-80-78.pdf)

铁路轨迹关系为机场方向 `8119876` 和市区方向 `2082100`，由 Geofabrik 地区数据提取。以 KL Sentral 附近为原点，把经纬度投影到局部东、南坐标（米），沿轨道节点累计长度，再以首站停车点将里程归零。轨迹、停车点和部分隧道及桥梁标注属于 © OpenStreetMap contributors，使用 ODbL 1.0。站台细节、建筑立面与屋顶、轨道工程高程、车厢、限速区间及大部分站停时间为模拟设定。KLIA T1 的 2 分钟停站参考运营方时刻表。 [OpenStreetMap 版权与数据许可](https://www.openstreetmap.org/copyright) · [机场方向轨迹](https://www.openstreetmap.org/relation/8119876) · [市区方向轨迹](https://www.openstreetmap.org/relation/2082100) · [Geofabrik 数据包](https://download.geofabrik.de/asia/malaysia-singapore-brunei.html) · [官方时刻表及 T1 停站说明](https://kliaekspres.com/media/rojb45mf/kt-train-schedule_effective-21-mar-2026.pdf)

## 沿线地标与路况

| 区段 | 3D 场景中的地标 |
| --- | --- |
| KL Sentral 至 Mid Valley | Stesen Sentral、NU Sentral、单轨站、KTM Mid Valley 站台雨棚、Mid Valley Megamall 与 The Gardens。Mid Valley 为沿途地标，ERL 在此不停站。 [KL Sentral 开发方资料](https://www.klsentral.com.my/overview.aspx) · [Mid Valley 换乘图](https://midvalley.com.my/locate/by-train/) |
| Bandar Tasik Selatan | Terminal Bersepadu Selatan 长途巴士总站、步行天桥、ERL／KTM／LRT 站区。 [ERL 换乘图](https://www.kliaekspres.com/media/uznlush5/erl_kv-integrated-transit-map_updated-0726.pdf) · [Railway Assets Corporation 站区资料](https://rac.gov.my/sites/default/files/2025-12/12.%20PRESS%20STATEMENT%20RAC-%20LACK%20OF%20BASIC%20FACILITIES%20%28THE%20STAR%29.pdf) |
| Putrajaya & Cyberjaya | ERL 站、MRT 站及高架、停车楼、Putrajaya Sentral 巴士总站，以及按 OSM 标注区分的 Terminal A–D 设施。 [MRT Corp 站点](https://www.mymrt.com.my/projects/putrajaya-line/stations/putrajaya-sentral/) · [站区及邻近道路图](https://www.mymrt.com.my/wp-content/uploads/2019/05/MAKLUMAN-TERKINI-PELAN-PENGURUSAN-TRAFIK-UNTUK-PEMBINAAN-MRT-SSP-SEPANJANG-JALAN-KUALA-SELANGOR-DAN-JALAN-P7D_03Mei2019.pdf) · [PLANMalaysia 卫星底图，第 3.43 图](https://myplan.planmalaysia.gov.my/admin/uploads_publication/pdf_20240612103840_4.pdf) |
| Salak Tinggi | ERL 车站、Park & Ride 多层停车场，以及北侧的 Air-Rail Complex 车厂。 [ERL 停车资料](https://www.kliaekspres.com/help-centre/) · [ERL 维护中心资料](https://www.kliaekspres.com/careers/technicians/) |
| KLIA T1 | 主航站楼与模块化树形屋顶、卫星楼、东塔台、Sama-Sama 酒店及有盖天桥、Terminal Bunga Raya，以及部分跑道和停机坪。东塔台按 OSM 建筑分件的相对高度、轮廓和玻璃层拼合。 [航站楼建筑设计方](https://www.ajm.com.my/projects/airport/klia.html) · [Malaysia Airports 航站楼资料](https://airports.malaysiaairports.com.my/index.p/klia1/air-travel/facilities) · [酒店与天桥](https://www.samasamahotels.com/location-map/) · [马来西亚民航局机场资料](https://aip.caam.gov.my/aip/eAIP/2026-11-03/html/eAIP/WM-AD-2.WMKK-en-MS.html) |
| KLIA T2 | 主航站楼、J 与 K／L 登机指廊、卫星楼、gateway@klia2、交通换乘区、停车楼和部分机坪。 [J 指廊轮廓](https://www.openstreetmap.org/way/1033454803) · [K／L 指廊轮廓](https://www.openstreetmap.org/way/1033454802) · [WCT 项目资料](https://www.wct.com.my/our_businesses/engineering_and_construction/buildings/details.aspx?p=2&pj=56) · [Gateway 交通资料](https://gatewayklia2.com.my/directory/floors.aspx?c=5&f=2) |

场景数据包含 4,317 个建筑轮廓或分件，以及 4,356 段道路、支线铁路、天桥、河道及机场线形要素。道路按地图走向、层级和连通端点建模。弯道的路面、车道线和护栏沿同一断面转弯，高架与相连地面道路通过估算坡道衔接，分岔处留出标线空白。河湖、用地及周围地形也取自地图和高程资料，网格以约 70 米间距重采样。道路坡度、桥梁净空、未标注的建筑高度和立面细节采用程序化近似。巴士和飞机为静态场景道具。 [OpenStreetMap 数据与许可](https://www.openstreetmap.org/copyright) · [Mapzen/AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)

## 驾驶与报站

驾驶画面铺满窗口。右下角 HUD 显示速度、限速、信号与下一站，滑杆图标展开屏幕操作。按 `Esc` 或点左上角打开驾驶菜单，选择方式、发车站与班次后再按「开始运行」。关闭菜单可继续当前运行。地图、停站表和广播重播在 HUD 的线路按钮内，存档、驾驶记录及环境设置在驾驶菜单。

| 按键 | 操作 |
| --- | --- |
| W / ↑ | 提升牵引档位（P1–P4），同时缓解常用制动 |
| S / ↓ | 降低牵引档位，归零后惰行 |
| Q | 提升常用制动档位（B1–B5），同时切除牵引 |
| E | 降低常用制动档位 |
| D | 开关客室车门 |
| R | 在满足条件时确认并缓解保护制动 |
| 空格 | 施加紧急制动。停稳后再次按下，恢复到 B5 |
| V | 循环切换驾驶室、车尾跟随和客厢 |

在「驾驶菜单」中选择运行方向和发车站，再点击「开始运行」。要快速查看一处地标，选相邻车站发车并从驾驶室按两次 V。查看 KLIA T2 时可先切换到市区方向。每站在 STOP 停车标前后 12 米内停稳，保持至少一档制动后开门。中途站等待乘降倒计时结束再关门。逐站记录停车精度、限速遵守和平稳制动分，终点显示各站结果及平均分。

声音启用时，车内先播放马来语，再播放英语。欢迎、下一站、进站换乘提示、停稳开门和终点广播与驾驶事件联动，字幕可在静音时显示。线路详情提供上一条广播重播。广播稿参考公开实录中的报站场景及运营方换乘资料，文字为游戏改写。马来语由 Yati 合成，英语由 Kokoro 的 Emma 女声合成。游戏使用预制 MP3，并通过车内声场播放。 [KLIA Transit 报站实录](https://www.youtube.com/watch?v=U_O6CHkDhh4) · [Yati](https://huggingface.co/Suarify/kecil-tts-yati-v0.5.0) · [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M)

## 时刻表与驾驶记录

在「驾驶菜单」选择「时刻表」模式，再选服务、方向及班次。Transit 提供工作日双向 104 趟、周末及全国公共假日双向 83 趟，包含 Salak Tinggi 的 05:00 短线。Ekspres 提供双向 108 趟常规直达班次。两张表重复列出的 10 趟深夜联运，在 Transit 下按完整逐站时刻游玩。全部时刻离线可用。 [Transit 正班表](https://www.kliaekspres.com/media/rojb45mf/kt-train-schedule_effective-21-mar-2026.pdf) · [Ekspres 正班表](https://www.kliaekspres.com/media/14uietk1/train-schedule-08-dec-25-onwards-ke.pdf)

在时刻表模式，对向列车按公开班次出现，线路详情显示当前班次数。同向 AI 沿用原先的侧线和闭塞逻辑。对向站间运行和让行延时由游戏计算，Ekspres 玩家班次采用工作日背景车流。

终点结算和驾驶记录显示停车精度、安全驾驶、乘坐舒适度及能源效率。时刻表模式另外给出准点分。能源效率按相同线路、方向和停站范围的无车流自动驾驶牵引做功评定，参考用量得 85 分，每节省 1% 加 1 分，上限 100 分。能源效率单独展示，总分仍按停车、安全、舒适和准点计算。

模拟时钟从首班计划发车前 30 秒开始。起点及中途站首次实际移动时记发车，终点停准并开门时记到达。发车前仍须满足停站时长、车门及信号条件。下方表格显示公布时间、实际时间与偏差。时刻表总评分由驾驶评分占 75%、准点评分占 25% 组成。班次时刻取自公开资料，停车判定、AI 调度和评分使用模拟规则。

驾驶菜单里的「驾驶记录」可查看最近 24 次完成或失败的运行。记录保存于当前浏览器，包含总分、准点评分和牵引做功。牵引做功为模型估算的轮端输出，不含辅助耗电和制动能量回收。自由驾驶仍可选择沿线发车站。

## 新手教学

在顶部「驾驶模式」选择「新手教学」，或从「操作说明」启动。课程从 KLIA T1 出发，沿 KLIA Transit 行驶约 2.44 公里至 KLIA T2。依次练习缓解制动、施加牵引、惰行、常用制动、对标停车和开门。课程保留信号与列车保护，并移除 AI 列车，便于反复练习。

步骤会随实际操作和列车状态推进。停在 STOP 停车标前后 12 米内，保持至少 B1 并开门，完成六项练习即可通过。错过停车标或遗漏练习可从结束界面重新开始。教学支持四种界面语言、手动存档与驾驶记录。

## 乘客观光

在「驾驶模式」选择「乘客观光」。两项服务均可双向乘坐，并可选择服务停靠的任一发车站。自动司机通过常规牵引、制动和信号保护行车，到站后自动开关站台侧车门。观光可以用驾驶存档恢复。观光时可在左下方选择正常、1.5×、2×、4×、8×。各倍率使用同样的固定物理步长。

按 `V` 在驾驶室、车尾向前跟随、朝前客厢间切换。拖动空白处环视，双击回正。驾驶室左右各可转 90°。自动驾驶从驾驶室开始。进入客厢后使用左下角菜单选择四节车厢之一，按 `C` 或点击座椅按钮切换左窗、过道和右窗。手动驾驶中也可切换至客厢观察。

在过道视角可以看到马来语和英语的信息屏。信息屏跟随停站表，显示目的地、下一站、到站和终点。

## 驾驶操作与随车地图

使用键盘驾驶，或点击右下角仪表盘的滑杆图标展开屏幕按钮。触屏设备默认展开按钮。三维驾驶台采用原创布局，手柄、速度指针和指示灯随列车状态变化。

仪表盘正下方的缩略图按上北下南显示，实时标出列车和下一站。点击地图可查看当前服务的停靠站、里程和所选班次。切换到「综合路网」可叠看三项可驾驶服务，查看布城换乘和官方图。官方预览和大图需要联网。 [MRT Corp 官方线路图](https://www.mymrt.com.my/projects/travel-with-mrt/)

## 自由摄影

按 `P` 或点击相机图标，把行车暂停在当前时刻。拖动画面转向，`WASD` 或方向键移动，`Q/E` 降低或升高，滚轮调整视角。触屏可拖动镜头，并使用屏幕移动和变焦按钮。镜头可在停驻位置附近 165 米范围内移动。

按 `H` 隐藏或恢复控件，点击「下载 PNG」或按 `G` 导出不含界面的画面。按 `Esc` 或 `P` 返回原视角，列车、AI 和时刻表从原时刻继续。

## 画质

在「驾驶菜单 → 设置」选择低、中、高或极高。高档为默认设置。低档减少渲染像素、地景视距和雨粒子数量。画质设置在浏览器中单独保存。

## 驾驶音效

声音默认打开。浏览器在首次点击或按键后开始播放，可在驾驶菜单静音。驾驶时按 `H` 或点击屏幕控制区的鸣笛键。牵引电机的基频和谐波随车速和牵引档位变化，惰行仍有轮轨声。制动、车门和鸣笛也通过 Web Audio 程序化合成。隧道内增加短反射，驾驶室、客厢和车外视角分别混合运行声和车内广播。

## 昼夜与天气

新开游戏默认选择动态天气。在「驾驶环境」仍可选择晴天、阴天、暴雨或雾天。动态模式的天气转移概率与各阶段时长见 [游戏机制](GAMEPLAY.md#天气昼夜与湿轨)。雨停后道路和轨面逐渐变干，读档恢复当前天气。右上角显示 24 小时时钟，天气和时钟随行车、停站及观光倍速推进，菜单和拍照模式暂停。非时刻表模式可调整起始时间，时刻表模式以所选班次为起点。日照按近赤道的简化模型计算，傍晚转为暖色，夜间保留列车前灯和站台灯光。

暴雨中可看到挡风玻璃雨滴、雨刮扫过的区域、湿轨高光和远处云层闪光。开启声音后，雷声会在闪光之后传来，在驾驶室内和隧道里会变闷。系统开启「减少动态效果」时隐藏闪光。按 `F` 或使用雨刮器菜单在自动、开启及关闭之间切换。驾驶环境随手动存档恢复。

露天钢轨、枕木和道砟在雨中会变深，钢轨高光也会更集中。机场站厅内的变化较弱，往隧道里走时效果逐渐减轻。

湿轨会降低牵引和制动，监控速度及自动司机会按前方最湿的轨道提前减速。仪表的湿轨百分比表示相对干轨的有效牵引和制动系数，暴雨时露天为 80%、机场站厅内约为 93%，隧道深处约为 98%。这些是模拟参数，靠近洞口时平滑过渡，雨后的湿度随天气逐渐恢复。旧存档保留保存时的物理版本，开始新行程或更换天气后启用分区模型。

## 驾驶存档

从「驾驶菜单」打开「驾驶存档」即可暂停模拟。选择「保存当前驾驶」写入当前浏览器的一个手动存档位。刷新或重新打开游戏后，进入同一菜单，选择「读取存档」从保存点继续驾驶。已有存档时，「覆盖驾驶存档」用当前进度替换存档。读取时会替换当前画面中的驾驶进度。

存档适用于自由驾驶、时刻表、新手教学和乘客观光，保留位置、速度、控制档位、车门与停站倒计时、信号及 AI 列车、班次进度和报站触发状态。上一条广播仍可手动重播。存档绑定当前浏览器与网站地址，清除该站点的数据也会清除存档。

## 信号与列车保护

驾驶界面显示前方信号、距离和线路限速。绿灯表示区间可通行，黄灯提示下一架信号为红灯，红灯要求停车。发车及部分停站后，出站信号会短暂保持红灯，并显示调度倒计时。保护系统根据前方红灯和限速变化在后台计算制动曲线，超出容差会切除牵引并施加制动。速度恢复到许可范围后按 R 确认缓解，若停在红灯的限制区内，须等待信号开放。越过红灯会施加紧急制动并结束本次运行。

同向 AI 列车在主线上运行并占用闭塞，进侧线后须等整列车清空道岔才开放主线。对向列车沿平行股道运行。

信号位置、闭塞划分、出站等待时间和保护曲线采用游戏规则。侧线位置及 AI 行车为设计场景。程序化模型参考 ERL 公布的四节车组构成，车身细节采用原创简化建模。 [ERL 车辆资料](https://www.kliaekspres.com/happenings/news-events/express-rail-link-changchun-railway-ink-agreement-on-purchase-of-new-trains/)自动制动干预会计入本段安全扣分。

## 实现与验证

后续任务、优先级和验收条件见 [开发路线图](DEVELOPMENT.md#后续开发优先级)。

项目目录、依赖边界及新增线路和车型的方法见 [架构文档](ARCHITECTURE.md)。

生产构建和类型检查已通过。浏览器验证了双向换线、选择发车站、3D 场景和发车时的双语广播。自动测试完成两个方向各五次站停，检查停站倒计时、车门联锁、报站音频文件、逐站评分和冲站失败。在本次测试驾驶策略下，两个方向均约 36 分钟。场景测试在两个方向逐块生成地图几何，验证地标、道路、高架、跑道等要素以及坐标有效性。

