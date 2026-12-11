# MYRail Simulator 开发记录

## MRT Putrajaya Line · 线路数据与路网预览

使用现有 `defineRoute` 导入 OSM 两条有向关系 [11313578](https://www.openstreetmap.org/relation/11313578) 和 [11313577](https://www.openstreetmap.org/relation/11313577)。导入器验证轨道节点连续及 36 个站点的顺序。现有线路详情分别显示 ERL 行车图和 MRT 预览图，由独立换乘关系提供文字标示。

- [MRT Corp 线路和走向](https://www.mymrt.com.my/projects/putrajaya-line/)用于核对站数、地下区间和线路范围。[官方车站目录与参考照片](https://www.mymrt.com.my/projects/putrajaya-line/stations/)用于逐站建模。Putrajaya Sentral 优先对照 MRT 侧的高架引入、玻璃和金属站房、带棚人行道，以及 ERL 侧的站台棚、巴士及停车设施。[MRT 外观照片](https://commons.wikimedia.org/wiki/File:PY41_Putrajaya_Sentral_MRT_Exterior_20260216_145501.jpg) · [ERL 与换乘中心航拍](https://www.klia2.info/rail/klia-transit/putrajaya-cyberjaya-station/)
- MRT 双向线路按 OSM 高架、地下标签使用估算纵断面，合并同类连续区段，洞口和高架过渡连续。高程为相对名义地面的模拟值，实测轨面标高及 DEM 地面尚未接入。试用站台长度和限速仍需核对。
- Hyundai Rotem 车型参数通过 `VehicleSpec` 接入固定步长引擎。四节编组和 100 km/h 上限来自 [MRT Corp 技术资料](https://www.mymrt.com.my/projects/putrajaya-line/technical-information/)，尺寸、质量、功率及制动参数为模拟估值。
- Alpha 38 从现有驾驶菜单进入双向自由驾驶和观光，沿用存档与历史。地图按所运行的线路独立绘制。MRT 使用第三轨、简化车体和程序化站台，报站先提供马来语与英语字幕。逐站照片建模、DEM 地形与建筑、可步行换乘、真实车流和录音待完成。
- Alpha 39 的观光模式在 Putrajaya 停站开门后提供换乘操作，使用各线路的现有发车流程开始新车次。
- Alpha 40 用 Mapzen Skadi 瓦片生成覆盖双向全线的 90 米地形网格。MRT 场景按需加载本地资产，复用既有的地面插值和轨面渲染基准平滑。物理坡度仍来自线路的模拟纵断面，实测轨面标高和沿线建筑数据待接入。
- Alpha 41 导入 357 个建筑轮廓、1057 条道路及步道、59 个地表轮廓。MRT 使用自己的里程锚点调用现有分块地景、道路和净空渲染。Putrajaya Sentral 导入站房、巴士总站和停车楼。模型高度优先使用地图高度或层数，其余采用估值，屋面和立面保留程序化形态。
- Alpha 42 增至 14,428 个建筑轮廓、10,134 段道路及步道、398 个地表轮廓。回归逐站检查双向地图建筑和交通要素是否可从相应分块读取。站区间尚有数据空档，站房立面和内部仍采用简化建模。
- Alpha 43 按 OSM 站房轮廓和 Pintu 1 位置，为 Putrajaya Sentral 的 MRT 站房替换通用屋面及外立面。平屋顶、灰色层叠屋檐、玻璃带、木色竖格栅和入口雨篷参考照片建模。高度和细节为估值，双向净空及入口标牌均有回归。 [站房实拍](https://commons.wikimedia.org/wiki/File:Putrajaya_Sentral_MRT_station.jpg) · [MRT Corp 站务资料](https://www.mymrt.com.my/projects/putrajaya-line/stations/putrajaya-sentral/)
- Alpha 44 在 `trains/putrajaya-body.ts` 为 MRT 构建倾斜车头、深色面罩和斜置车灯。银灰车身、红色上沿与金黄色滑门按照片估色。车厢根据线路设计文件使用每侧四对滑门，加入纵向座椅与独立窗座镜头。车门动画、编组和行车状态由原有接口驱动。驾驶台仍为通用模型。 [MRT 实拍](https://commons.wikimedia.org/wiki/File:The_MRT_Putrajaya_Line_Train_With_Its_Rolling_Stock.jpg) · [SSP 线路设计报告第 3 节](https://govdocs.sinarproject.org/documents/ministry-of-natural-resources-and-environment/eia-reports/projek-mass-rapid-transit-laluan-2-sg-buloh-serdang-putrajaya-detailed-environmental-impact-assessment/201504161511560-section-3.pdf)
- Alpha 45 加入 112 段 MRT 马来语及英语广播。文案和字幕共用游戏内数据，初版使用 eSpeak NG 1.52。短站间的接近提示提前量按距离缩短，避免紧接下一站提示触发。
- Alpha 46 从 Rapid KL 静态 GTFS 导入 Putrajaya Line 双向、工作日及周末的班距与停站模板。用 `node scripts/import-putrajaya-gtfs.mjs <解压后的 GTFS 目录>` 更新数据。对向车次由班距生成，停站补时和最小车距由游戏计算。Putrajaya 站区共用原有列车模型与调度，按两线实际平面走向并以估算标高绘制另一线的股道与车流，摄影模式在站台区默认取双线合景。MRT 站型采用 9 座地下、Jalan Ipoh 半地下、25 座普通有围护高架站及一座独立建模的高架终点。沿线地图建筑和路面共用轨道净空裁切，地下段增加全宽净空。 [Rapid KL 静态 GTFS](https://developer.data.gov.my/realtime-api/gtfs-static) · [MRT Corp 线路资料](https://www.mymrt.com.my/projects/putrajaya-line/) · [Jalan Ipoh 站型](https://www.mymrt.com.my/wp-content/uploads/2017/06/MR_150617_MRT-CORP-AWARDS-STATION-WORK-PACKAGE-TO-IJM_eng.pdf)

- Alpha 47 用既有净空体积约束 MRT 沿线和 Putrajaya 换乘站的树冠、棕榈叶和灌木，并补齐道路折角外扩的查询范围。场景测试复用游戏地形采样来生成双向地图网格，检查每个建筑和路面三角形的顶点及中心。场景视觉检查仍分区进行。
- Alpha 48 抽出实际地形网格生成函数，沿固定股道每 1.25 米对双向网格做垂直采样，站台和隧道同时检查两侧。16 Sierra 站区的侧缘地形原先高出预留底线最多约 12 厘米。地形裁切复用轨道净空的横向范围，垂向随轨面坡度连续变化，并保留切边的顶点颜色。已生成站盒的普通高架站保留地图轮廓作为地表和植被遮罩，关闭同名普通建筑的重复外壳。测试覆盖已生成的地形，场景逐段目视仍待完成。
- Alpha 49 通过线路的 `positionReference` 统一布城线玩家、对向车和 Putrajaya 邻线车的停车参考。原里程视为编组中心，实际车头按车型长度定位。驾驶室、车灯、停车牌、限速牌和信号实体一起采用车头参考，物理里程、信号判定和存档沿用原值。站台视觉长度暂按 112 米估算，覆盖四节车门和允许的停车误差。横向站型仍需逐站核实，16 Sierra 的官方站型为岛式站台。 [MRT Corp 16 Sierra](https://www.mymrt.com.my/projects/putrajaya-line/stations/16-sierra/)
- Alpha 50 把 16 Sierra 改为岛台。股道在站中心的间距由双向地图轨迹估为 15.4 米，模拟两端各 160 米渐变。轨道、桥面、第三轨、对向车和净空共用股道偏移。双向玩家列车停站后向中央平台开右侧门。月台高度及建筑横断面为模拟值，其他站的岛式和分层布局需逐站核实。 [MRT Corp 16 Sierra](https://www.mymrt.com.my/projects/putrajaya-line/stations/16-sierra/)
- Alpha 51 把已核实的普通高架岛式站扩展至 20 座，分类集中在 `routes/putrajaya-island-stations.ts`。股道间距由两条 OSM 方向轨迹的站点投影估算。双向逐站检查相邻股道位置、桥面及地形净空，浏览器检查了 Kuchai 和 Serdang Raya Utara 实际到站开门。其他侧式、地下分层及换乘总站的独立站型仍待建模。 [MRT Corp 车站目录](https://www.mymrt.com.my/projects/putrajaya-line/stations/) · [Kuchai](https://www.mymrt.com.my/projects/putrajaya-line/stations/kuchai/) · [Serdang Raya Utara](https://www.mymrt.com.my/projects/putrajaya-line/stations/serdang-raya-utara/)
- Alpha 52 将站型表迁至 `routes/putrajaya-platforms.ts`，按 MRT Corp 资料为 Kampung Selamat、Sri Damansara Sentral、Kentonmen、Sungai Besi 补齐双侧站台。轨道间距按双向地图轨迹推估，站台宽度及标高采用游戏建模值。桥面向两外侧延伸，地形和地图网格净空测试覆盖对向站台。南向实跑到 Sungai Besi，北向实跑到 Kentonmen，确认车门朝外侧站台开启。 [Kampung Selamat](https://www.mymrt.com.my/projects/putrajaya-line/stations/kampung-selamat/) · [Sri Damansara Sentral](https://www.mymrt.com.my/projects/putrajaya-line/stations/sri-damansara-sentral/) · [Kentonmen](https://www.mymrt.com.my/projects/putrajaya-line/stations/kentonmen/) · [Sungai Besi](https://www.mymrt.com.my/projects/putrajaya-line/stations/sungai-besi/)
- Alpha 53 按地下线路参考设计为 Sentul Barat、Titiwangsa、Hospital Kuala Lumpur、Raja Uda、Conlay 和 Chan Sow Lin 建模同层岛台，并按 MRT Corp 站务资料建设 Jalan Ipoh 半地下岛台。隧道墙、疏散步道、照明和净空随股道渐变展宽。站台高度、洞室断面及灯光为模拟值。Ampang Park、Persiaran KLCC 和 Tun Razak Exchange 的分层站型仍待建模。 [Arup 与 MRT Corp 地下参考设计图 1](https://ph01.tci-thaijo.org/index.php/SEAGS_AGSSEA_Journal/article/download/259086/173219/984425) · [MRT Corp Jalan Ipoh](https://www.mymrt.com.my/projects/putrajaya-line/stations/jalan-ipoh/)

- Alpha 54 将 ERL 自由驾驶和观光的对向列车接入机场铁路公开班表。MRT 车流根据 Rapid KL 静态 GTFS 的班距及停站模板生成。Putrajaya 站区的邻线模型同时模拟两个方向，使用各自的班表。工作日 08:24 从 ERL 侧和 08:52 从 MRT 侧可在自由摄影中复验邻线车流。大小地图只列当前服务的停靠站，Transit 6 站、Ekspres 3 站、MRT 36 站。 [ERL 公开班表](https://www.kliaekspres.com/media/rojb45mf/kt-train-schedule_effective-21-mar-2026.pdf) · [Rapid KL 静态 GTFS](https://developer.data.gov.my/realtime-api/gtfs-static)
- Ampang Park、Persiaran KLCC 和 Tun Razak Exchange 采用南向上层、北向下层。布城线模拟高差为 9 米，以估算坡道连接。Tun Razak Exchange 的 Kajang Line 股道及车流待接入。 [Arup 与 MRT Corp 地下参考设计图 1](https://ph01.tci-thaijo.org/index.php/SEAGS_AGSSEA_Journal/article/download/259086/173219/984425) · [TRX 站楼层资料](https://city.trx.my/trx-mrt-station)

在 OpenStreetMap API 的 `/api/0.6/map.json?bbox=` 下载下列范围，另外 31 站按 `src/routes/putrajaya-track.json` 南向停车点的经纬度各加减 0.0036 度获取。把 36 份文件传给 `node scripts/import-putrajaya-corridor.mjs`。范围采用西、南、东、北顺序。

| 站区 | 下载范围 |
| --- | --- |
| Putrajaya Sentral | `101.6658,2.9285,101.6760,2.9360` |
| Cyberjaya Utara | `101.6537680,2.9454412,101.6613680,2.9530412` |
| Cyberjaya City Centre | `101.6619303,2.9351340,101.6695303,2.9427340` |
| Kwasa Damansara | `101.5686098,3.1724262,101.5762098,3.1800262` |
| Tun Razak Exchange | `101.7162311,3.1391063,101.7238311,3.1467063` |

## 公开里程碑 · Beta 4

Beta 4 从 Alpha 66 构建并收录 Alpha 38–66，通过既有 GitHub Pages 站点分发。包含 MRT 布城线、综合路网、动态天气默认值、双语女声报站和机场站区修复。 [游戏机制说明](GAMEPLAY.md) · [更新记录](UPDATE.md)

## 上一公开里程碑 · Beta 3

Beta 3 收录 Alpha 30–37，通过现有 GitHub Pages 地址发布。玩家说明见 [游戏机制说明](GAMEPLAY.md)，历次 Alpha 和 Beta 按时间排列在 [更新记录](UPDATE.md)。

KLIA Transit 与常规 KLIA Ekspres 均有机场方向和市区方向。两条服务有独立的 OpenStreetMap 线路关系、发车站与停站表，沿线场景共用同一地理坐标系。Ekspres 驶经三座中途站，线路地图、开门、广播、停站倒计时和成绩均使用实际停站表。

物理引擎使用独立的列车参数对象。当前两项服务共用同一组 ERL 模拟参数，在 120 Hz 固定步长中限制加速度变化率，停车后才解锁车门。参数、游戏限速与轨道纵断面属于模拟设定。

已接入可见的区间信号和速度保护。渲染、HUD 和物理使用同一信号状态。出站等待、区间占用、预警和自动制动、确认缓解及冒进处置均有回归测试。信号配置与保护参数为游戏模拟。同向 AI 车的车头与车尾控制闭塞和道岔。AI 接近道岔时锁定侧线进路，驶入并清空限界后开放主线，另有对向 AI 车独立运行。加入程序化四节编组、头尾灯、转向架、车外追踪和车门滑动动画。车辆外观和场景侧线为简化模拟。

时刻表模式提供 ERL 两条服务的常规公开班次，Transit 可切换工作日或周末及全国公共假日。模拟时钟和发车门控由固定步长推进。记录中途实际发车及终点到达、准点分和牵引做功。浏览器历史保存最近 24 次完成或失败的结果。

1.7 按地图建筑轮廓和公开设施资料细化城市换乘区、巴士总站、车辆段和机场。新增 Mid Valley、Sama-Sama、东塔台分件与两座航站楼的卫星楼或指廊细节。道路在弯道共用横断面，具备跨渲染分块的桥面与坡道接缝。公路竖向设计采用地图层级、地形和游戏轨道净空推估。

1.8 加入一个浏览器手动存档位。保存分版号，恢复固定步长余量、列车物理、信号与 AI、时刻表和报站进度；变更线路、班次或模拟状态的兼容契约时需更新存档版号。打开存档窗口暂停模拟，读取后以原运行编号继续，最终成绩沿用现有驾驶记录的去重规则。

1.9 加入 KLIA T1 至 T2 的六步教学。课程通过实际列车状态判定进度，复用日常驾驶的物理、停车、开门与速度保护。存档继续兼容 1.8，并可额外保存教学的惰行和制动练习进度。驾驶记录显示该次教学是否通过。

1.10 接入昼夜光照、独立环境状态、四类天气和可重复的平滑天气变化。时刻表共享班次时钟，驾驶环境跟随存档恢复，旧版本存档读取默认天气。天气渲染包含动态云、夜空、前灯、雾、降雨遮蔽、风挡雨滴和雨刮，以及润湿表面的粗糙度与颜色变化。雨声基于程序化滤波噪声。

1.11 落实模块边界。线路通过独立契约注入固定步长引擎，牵引和制动为独立运动计算，车型具有独立参数、编组和模型。渲染器接收车队和地景来源。旧存档仍按原格式读取。新增架构说明与模块依赖检查，防止核心重新依赖具体 ERL 内容或 UI。

1.12 在架构版上接回乘客观光。自动司机按固定步长旁路 UI，复用物理、闭塞、制动距离和车门联锁，乘客视角由车组模型提供。新增一节有开窗、座椅、车门及顶灯的客厢，并为窗座和过道配置相机。观光存档保留自动驾驶模式。

1.13 加入暂停式自由摄影，可拖动转向、移动升降、变焦和隐藏控件。暂停期间相机独立运行，采集 PNG 只取 3D 画布。退出摄影后沿用原列车与原视角。

1.14 将三维场景铺满窗口，把速度、信号、下一站及档位收进角落 HUD。菜单暂停行车，运行配置只有提交后才开启新运行。线路详表、存档、记录与环境设置按需打开。任务系统按当前优先顺序暂缓。

1.15 增加可操作的三维驾驶台。实体按钮复用键盘和触屏的模拟操作，数字仪表读取实际运行状态。原地理线路图和右下角随车缩略图共用地图组件，缩略图随行车位置和方向更新，点击打开线路详情。

Beta 1 整合站台净空、窄屏布局和非交互式实体驾驶台。驾驶台读取模拟快照以更新手柄、速度指针和指示灯，输入由键盘和屏幕控件处理。完整版本演进见 [更新记录](UPDATE.md)。

单文件交付使用 `scripts/build-portable.mjs` 从同一次生产构建内联样式、程序和本地资源。资源读取同时支持单文件和静态部署。

画质设置已加入开发版，默认高档。渲染像素比、可视距离、当前线路分块预加载范围和雨粒子绘制量独立于物理及存档。低档缩小天空网格并加深远处雾效，遮蔽缩短的视距。

新增合成鸣笛、车门马达及锁止声和制动声。音效消费驾驶快照，与线路和车门互锁逻辑分离。驾驶室、客厢和车外视角的车辆声采用不同音量和滤波。

Alpha 16 参照 PLANMalaysia 的 Putrajaya 站区卫星底图与 MRT Corp 航拍资料，复核站区相邻建筑和连廊。架空通道按建筑轮廓和高度分段，站区沿线隧道口共用净空逻辑。地景仍使用 OSM 轮廓和现有地形高程，屋面与连接细节属于模拟。车厢姿态由两个转向架在同一轨道采样，风挡外观及车辆物理未改。

观光可选 1.5×、2×、4×、8×，默认正常速度。加速增加每帧处理的固定步数，同一段运行的信号、停站及成绩按模拟时间推进。

ERL 模拟车型和站间巡航上限按当前游戏设定统一为 140 km/h。最高速度控制采用牵引调节和加速度变化率限制。马来语 HUD、仪表和监控限速使用 `km/j`。驾驶音频默认开启，首次输入事件解锁 Web Audio。

Alpha 16 验收通过生产构建和全线回归。浏览器复查了 Putrajaya 站区俯瞰、机场方向出站、返程视角、线路详情桌面与窄屏布局、马来语限速单位和默认声音开关。8× 观光实跑 KLIA T1 至 T2，显示 140 km/h 巡航限速并正常结算、重开。

Alpha 17 调整观光自动司机的巡航控制。许可速度达到车型上限时，由车辆调速器接管牵引控制。限速下降和进站仍使用监控速度及停车逻辑。

车型牵引力和功率采用模拟值，使最短的 KLIA T1–T2 区间在信号许可时也能达到表显 140 km/h。生产构建和双服务、双方向回归通过。自动化验证覆盖有前车时的红灯停车，以及区间空闲时每站之间的实际巡航速度。浏览器实跑从 KLIA T1 至 KLIA T2，速度表达到 140 km/h，终点停车并完成观光行程。

Alpha 18 将游戏内站间巡航限速设为 145 km/h，保留车型 140 km/h 物理上限。短区间遇到前车占用时，观光自动司机在发车点等候，直到到站前的占用解除。信号保护和进站停车仍按实际运行状态工作。自动化回归覆盖双服务、双方向各站间在默认 AI 车流和空闲两种情况下的达速。

另从全部 14 个可选发车配置逐一运行至下一站，均达到表显 140 km/h 并停车。最短区间的未取整峰值为 139.83–139.98 km/h。浏览器实跑 T2 → T1，核实前车占用提示、表显实速 140 与限速 145、T1 停车和双语到站广播。

每次交付时打开当前 Alpha 的本地浏览器预览，便于直接试玩。

Alpha 19 将三维运行时、车组和地图加载移出网页入口。生产构建中，首屏 JavaScript 由 1,031.37 kB 降到 451.65 kB，gzip 后由 316.43 kB 降到 159.55 kB，三维资源仍在首屏后按需下载。浏览器在三维文件延迟 11 秒的测试中可打开菜单，切换后的 Ekspres 市区方向可正常进入客厢。单文件构建约 19.4 MiB，浏览器验证了画布、切换视角及 26 段内联广播。文件体积依据 Vite 构建输出。

Alpha 20 把路线详情、驾驶设置、存档记录与说明从运行会话入口拆出。地景测试从全线回归拆为独立命令，完整回归仍运行架构、全线和地景三套检查。开发按架构文档的任务索引定位模块，避免把完整界面和生成数据一起读入。

Alpha 20 通过构建和完整回归，浏览器复核了画质设置、六站路线图、保存与读取、驾驶记录和操作说明。性能脚本草案在自动启动浏览器时未稳定进入移动采样，暂无可报告的帧率数据。

Alpha 21 调速器按照 120 Hz 固定步长和车型加速度变化率限制计算每步的牵引余量。双服务、双方向的全线观光回归，在默认车流和空闲两种情况下均要求每站之间在限速 145 km/h 时实际达到 140 km/h 并保持至少 1 秒。默认车流下另从全部 14 个可选发车配置分别验证达速和停车。浏览器行车帧时间采样与实测条件见 [性能测试](PERFORMANCE.md)。

Alpha 22 为玩家列车的四节车厢加入可进入的客厢。复用一组实例化内饰和材质，AI 车继续使用低细节车壳。两种服务沿用各自配色，车厢设有车门、座椅、行李架、扶手、顶灯与透明侧窗。座席数量与摆放为程序化近似，行李架和扶手参考运营方公开说明。[KLIA Transit 车内设施](https://www.kliaekspres.com/products-fares/klia-transit/) · [KLIA Ekspres 车内设施](https://www.kliaekspres.com/products-fares/klia-ekspres/)

Alpha 23 为绿色 Transit 与粉色 Ekspres 加入双侧车身字样。独立游戏时钟控制 HUD 和日照，跨午夜循环，观光同步倍率，车站停靠继续，菜单及拍照暂停。班次评分仍由固定步长时钟计算。新存档额外记录场景时钟，旧存档用原班次时间或原起始时间加模拟用时恢复。浏览器实测 8× 从 23:59 跳至 00:00、KLIA T1 站停计时、黄昏及夜景。

Alpha 24 通过模拟快照派生双语车内屏内容，四节车厢共用一张动态纹理，只在站名或行程阶段改变时更新。浏览器跑通 KLIA Transit 的 T1 → T2，检查了待发目的地、第四节客厢的下一站及终点显示。屏幕样式与文字格式为模拟设计。

Alpha 25 以 2025 年拍摄的长客 Equator T2-05 和 X2-09 为外观参考。原先的绿色车身改为照片所示的粉白涂装。两种服务都有深色窗带、白色车门和窗上方铭牌。Ekspres 用原创几何彩纹表现 Songket 特征。色值为照片估色，模型与纹样为简化设计。[Transit 实拍](https://commons.wikimedia.org/wiki/File:(MYS-Selangor)_KLIA_Transit_CRRC_Changchun_Equator_T2-05_%40_KLIA_T2_2025-01-30_-_1.jpg) · [Ekspres 实拍](https://commons.wikimedia.org/wiki/File:(MYS-Selangor)_KLIA_Ekspres_CRRC_Changchun_Equator_X2-09_%40_KLIA_T2_2025-01-27.jpg) · [ERL 涂装发布](https://kliaekspres.com/happenings/news-events/erl-unveils-new-klia-ekspres-train-with-songket-livery/)

Salak Tinggi 依据站台侧拍与航拍重建双波浪棚。银灰屋面包含起伏剖面、卷翘端部、板缝、采光带和檐边，增加列柱、平台座椅、铺装和标志。跨线连廊保留原地理锚点，棚体预留通道，接触网支柱移入棚体净空之外。站内尺寸为程序化近似。[站台照片与航拍](https://www.klia2.info/rail/klia-transit/salak-tinggi-station/) · [波浪棚实拍](https://commons.wikimedia.org/wiki/File:Salak_Tinggi_ERL_station_distinctive_wave-shaped_roof_canopy_and_platform_(250508).jpg)

Alpha 27 将远观固定镜头限制在车头进入站台至驶离站台期间。音频新增独立的广播声路、隧道短反射、分层电机和轮轨声。合成音色参考电动车组的工作状态，属于游戏近似。

Alpha 28 的远观镜头以第一节车厢前端的模型坐标为目标。站内机位由站台边界决定，镜头按车头距离调整视场。站外机位从前侧跟车，隧道内适当降低。

Alpha 29 按 ERL 官方站列提取两份 PDF。逐条验证时刻递增、午夜换日、唯一班次和运行日数量。用 Ekspres 表的起终站及 KLIA T1 时刻对照 Transit 表，确认 10 趟深夜联运重复列出，游戏采用 Transit 表的完整停站时刻。旧样本 ID 保留原时刻供存档回读。[ERL 官方时刻表入口](https://www.kliaekspres.com/schedule)

Beta 2 的时刻表模式接入对向多列车。调度按服务日和班次确定运行，站间使用连续的加速、巡航及减速曲线。没有超车股道数据时，通过顺延发车保持同轨间距。自由驾驶和观光使用原交通，同向侧线仍由既有闭塞管理。当前对向计划使用玩家线路的平行轨道，站间速度、停站时长和顺延属于模拟。新存档按模拟时钟确定对向车位，旧存档保留原交通设定。

Alpha 30 精简驾驶存档和操作说明的四语提示。继续提供存档反馈、错误原因、按键及停车开门规则。

Alpha 31 把每站既有精度、安全和舒适分换算为独立百分制，并加入能源效率。能效以两种服务及两个方向的清线自动驾驶逐段牵引做功为参考，从中途发车只比较实际覆盖的后续区间。测试重跑并校验每段基准。驾驶总分公式保持兼容，记录格式通过可选明细字段兼容旧记录。

Alpha 32 动态天气使用每次运行保存的种子生成天气阶段，并单独计算地面湿度。动态模式的云量、雾、雨量和湿度继续驱动现有渲染和声音。旧动态天气存档没有种子时使用默认序列，固定天气选项沿用现有数值。

Alpha 33 根据天气种子生成连续阵风。渲染器在模拟时间上积分雨滴位移，并单独计算玻璃残留雨量和雨刮相位。跑新行程或读档时，玻璃效果从当前环境重建。测试覆盖速度瞬变、进隧道挡雨及雨刮归位。

Alpha 34 从天气种子和行程时钟重建远处闪光和雷声。灯光使用单次衰减，响应系统减少动态效果设置。雷声通过原创 Web Audio 低频噪声合成，隧道内衰减，静音和暂停时淡出。闪光与雷声属于程序化天气效果。

Alpha 35 按固定步长读取天气湿度，并以 80% 至 100% 的游戏系数缩放牵引和制动，列车保护与自动司机采用同一系数。HUD 显示湿轨提示。存档通过可选标记继续同一物理模型，旧存档保留干轨参数。模型暂以全线统一湿度计算。

Alpha 36 将渲染和物理使用的隧道范围与机场站厅宽度移入线路模块。物理按当前位置应用轨面系数，保护和自动停站按制动范围采用保守系数，即使列车仍在隧道内，也能按出口外的湿轨提前减速。存档区分干轨、全线湿轨及分区湿轨。

Alpha 37 将相同的遮雨系数写入各段轨道的实例属性。天气变化只更新各批次的湿度 uniform，颜色与粗糙度由着色器按轨段计算。

## 后续开发优先级

以 Beta 4 为基线。表中是待办，按组内顺序推进。能阻断行车、损坏存档或导致网页无法启动的问题立即列入 P0。

### P0 · 下轮 Alpha 优先处理

| 顺序 | 待办 | 验收依据 |
| --- | --- | --- |
| 1 | 动态天气视觉巡检 | Alpha 64 已覆盖 Transit 和 Ekspres 双向全线、1× 与 8×、午夜换日、开门停站读档与湿轨附着。结合现有测试核对旧存档、雷声、雨刮和隧道湿轨。继续在浏览器逐站核对雨效消退、车窗及地表湿度、站厅与洞口过渡。 |
| 2 | 全线净空与车厢姿态巡检 | 先查 Putrajaya 双向出站、KLIA T1–T2 隧道、KL Sentral 至 Bandar Tasik Selatan 跨线桥，再巡检其余车站。KLIA T1 双向已使用 Level 1 站厅类型，后续需核实洞口实测位置及 A、B 两站台的分配和股道。用驾驶室和车外视角确认轨道净空、坡段车厢连接和站台镜头，复现的问题加入针对性回归。 |
| 3 | 网页性能与长时间运行基线 | 完成 RTX 3050 级设备的 1080p 中画质实测。记录晴天、暴雨夜景、繁忙车站和双向全线的帧时间、长帧及内存变化。覆盖反复换线、重新发车和读档，报告注明实际硬件、浏览器及画质。 |

### P1 · 完善 ERL 驾驶体验

| 顺序 | 待办 | 验收依据 |
| --- | --- | --- |
| 4 | 同向正班调度与折返 | 把已有 ERL 班次数据接入同向车流，验证站台占用、进路冲突、让行、短线、跨午夜及终点折返。继续标明游戏推算的站间运行和调度参数。 |
| 5 | 线路与六站地景精修 | 按可核实资料逐站细化站台、建筑、标识及换乘节点，再完善高架、洞口和道岔。用相同机位对照资料与游戏画面，记录来源和推估尺寸，新增模型通过双向净空检查。 |
| 6 | ERL 车体、驾驶室及四节客厢精修 | 优先完善车头比例、窗门、转向架、车厢连接和内饰，再调整实体手柄、仪表、灯光及显示屏。界面沿用精简 HUD、键盘及屏幕控制。实体控件后续按实际操作需要逐项评估，并覆盖四类常用视角。 |
| 7 | 湿轨滑移和视听细节 | 在现有附着系数基础上验证牵引打滑、制动滑行及保护介入，同时复核自动司机和停车距离。依据性能基线逐项评估局部积水反射、动态阴影、雨声与隧道声场。 |

### P2 · 正式发行前的内容与打磨

| 顺序 | 待办 | 验收依据 |
| --- | --- | --- |
| 8 | 界面与上手体验 | 实测四语、键盘、触屏和窄屏，检查 HUD、地图、存档、教学、菜单与可访问性。提高关键状态可读性，控制提示文字和面板占用。 |
| 9 | 动态场景与扩展玩法 | 在画质预算内加入站台旅客、公路车流。职业任务、天气挑战、延误挑战与成就在基础行车和调度稳定后排期，复用现有评分及存档。 |
| 10 | 发行验收 | 按浏览器、画质和模式复测发车、停站、结算、重开与存档恢复。整理性能结果、静态构建、玩家手册、素材来源和许可证，发布后复查线上资源与完整行程。 |

### P3 · 新线路与 MOD

| 顺序 | 待办 | 验收依据 |
| --- | --- | --- |
| 11 | 扩展线路与车型的数据契约 | 整理线路、停站、信号、车组、地景、音频和本地化格式，提供最小示例及数据校验。用独立内容验证接入，继续复用核心物理、调度和界面。 |
| 12 | 以真实资料制作第二条线路 | ERL 稳定后，根据开放数据和可用素材选择一小段 KTM、MRT 或 LRT 验证导入流程，再扩展线路和 MOD 安装能力。 |

每个完成的稳定阶段提交 Git 并更新 [更新记录](UPDATE.md)。下一次公开发布使用 Beta 5。玩家可见规则变更同步到 [游戏机制说明](GAMEPLAY.md)。

## 已验证与待测

- `pnpm test` 驾驶 Transit 和 Ekspres 的四种服务与方向组合，覆盖经过站车门联锁、逐站评分、双语音频资源、冲站处置、固定步长和加速度变化率。
- `pnpm test` 跑通四种服务与方向组合的时刻表全程，验证提前发车限制、各站发车时间、终点到达、跨午夜及历史存储异常。
- `pnpm test` 验证全部 14 个发车起点的 AI 进线、道岔锁定、车尾清空、对向通过与模型几何。
- `pnpm test` 为四种服务与方向组合生成沿线分块场景，检验顶点、塔台分件、弯道断面和跨分块桥面接缝。用实际浏览器检查了 TBS、Putrajaya、KLIA T1 与 T2 的俯瞰画面。
- 35 个全线存档点覆盖准备、运行、停站和 AI 道岔锁定。独立测试覆盖保护制动、紧急制动、300 次不同步长的继续运行对比及损坏存档。浏览器实测运行中保存、刷新恢复，以及跨服务、方向和模式读取。
- `pnpm test` 完成六步教学，在惰行、制动及停稳时读档，验证遗漏练习、冒进、旧存档和教学结果记录。浏览器实测从模式菜单进入并开完六步，在 KLIA T2 停稳开门得 87 分，停车误差 3.4 米，驾驶记录显示教学通过。另一轮教学在刷新后恢复原步骤。
- 驾驶界面实测从菜单选择 T1 发车，观光抵达 T2 后播报并显示结算，随后可重新发车。另核对取消草稿、旧存档恢复、屏幕牵引、线路图与反向班次表。
- 自由摄影回归验证镜头移动、旋转与变焦边界。浏览器实测行车时进入摄影，速度、距离与计时冻结。隐藏控件后导出 2002 × 1321 PNG，退出后原视角继续行车。
- 观光回归跑通 Transit 和 Ekspres 的四种服务与方向组合。覆盖红灯等待、各站开门、途中存档和只移动站台一侧车门。Alpha 22 验证两种车型各四节客厢的门叶、透明侧窗与材质复用。动态乘客仍待交付。
- 架构回归覆盖跨模块依赖、静态运行时循环及独立线路和两种车组。浏览器实测 Ekspres 切换至市区方向并查看 KLIA T2 地景。
- 环境测试覆盖动态天气循环、午夜换日、班次时间、雨刮、隧道挡雨、湿表面和存档回读。浏览器实测清夜、暴雨、雾天、雨刮开关以及时刻表和天气设置刷新恢复。
- 动态阴影、镜面反射、道路车流与乘客仍待交付。润湿效果使用材质颜色与粗糙度调整，车轮滑行保护待细化。
- 现有细节以地图库与程序化建模为主。同向正班调度、终点折返、高保真车型与车厢资产、实景道岔调查和完整菜单仍待交付。
- Alpha 55 已接入全行程的 JS 堆内存和 Three.js 渲染资源采样。RTX 3050 中画质的阶段实测和剩余验收范围见 [性能测试](PERFORMANCE.md)。
- Alpha 56 复用轨道实例化路径生成 Putrajaya 邻线，每段最多 145 米，保留按段视锥剔除。距站 420 米以内可见，超过 600 米释放几何、材质及邻线车。已从两侧在浏览器复验邻线视野，并从 MRT 侧驶离 600 米后重新发车，确认场景恢复。
- Alpha 57 的性能报告保留 P95/P99 汇总，并将长帧关联到该帧起点的线路里程、轨道分块数量、场景更新和绘制提交。只在开发者开启行程采样时测量这些阶段。固定 1080p 实测见 [性能测试](PERFORMANCE.md)。
- KLIA T1 至 T2 的长帧在 1× 和 8× 均出现在距 KL Sentral 约 57.33 km，且都伴随新分块生成。另一热点位于 Putrajaya 站前约 420 米。后续优先控制分块生成的单帧工作量，并单独量测邻线列车创建。
- Alpha 58 移除驾驶菜单里的地图按钮，地图从仪表下方打开。单线地图使用统一的北向投影、版式和可滚动站序。综合页复用驾驶目录，使用紫色虚线区分与 Transit 共线的 Ekspres，并通过原有换乘数据标注布城。对照图由 MRT Corp 提供，使用其外链 JPEG 和原版 PDF。浏览器核对 Transit、Ekspres、MRT 返程、400 像素窄屏以及官方预览。 [MRT Corp 官方线路图](https://www.mymrt.com.my/projects/travel-with-mrt/)
- Alpha 59 让随车小地图、单线图和综合图使用等宽高的视口，并按轨迹外接范围居中。浏览器核对三项服务的桌面图框、400 像素窄屏和官方图预览。
- Alpha 61 为机场铁路六站绘制双面站牌，按线路停站表区分 Transit 与 Ekspres，终点牌显示到达。KL Sentral、Bandar Tasik Selatan 和 Putrajaya 显示对应的换乘信息。Salak Tinggi 的双站台分别显示两个方向。字体、尺寸和安装位置采用游戏设计，服务与换乘按公开资料核对。 [ERL 服务资料](https://www.kliaekspres.com/products-fares/klia-transit/) · [MRT Corp 路网资料](https://www.mymrt.com.my/projects/travel-with-mrt/) · [MRT Corp 布城换乘](https://www.mymrt.com.my/projects/putrajaya-line/stations/putrajaya-sentral/)
- Alpha 62 默认启用动态天气。初始运行和新发车生成种子，启动时同步设置轨面附着模型。读档使用存档天气和种子，早期缺少环境字段的存档按旧默认晴天恢复。ERL 及 MRT 音频统一为 MP3，播放路径继续由报站 ID 构造。
- Alpha 63 在音频模块保留一条待播广播。正常速度播放完当前音频，待播进站提示会让位给到站提示，已失效的下一站或进站提示直接丢弃。倍速下，到站与终点优先于当前的自动行进提示，语音速度保持 1×。字幕使用实际音轨时长，静音时仍可读。手动重播立即播放，静音、换车次、读档和拍照入口清空队列。
- Alpha 64 新增八次 ERL 动态天气全程模拟。使用与观光入口相同的对向列车调度和分区附着模型，以同一随机种子对照双向 1× 与 8×。在 8× 的首个中途站开门后通过实际存档入口恢复列车、报站、天气与时间。检查降雨、残余积水逐渐干燥、午夜换日、停车误差及信号遵守，并比对到站位置、运行时间和每站评分。
- Alpha 65 将雨效遮蔽改为镜头位置判定。两线的隧道切面和标准站台屋顶与建模共用尺寸，机场站厅屋顶在洞口处与洞体衔接。自由摄影按实际位置判断是否在屋檐、洞壁或洞顶之外。覆盖近处雨幕、雨声、驾驶窗雨滴和隧道光照。车窗已有水膜继续按原逻辑排水。浏览器在固定暴雨下对照了 KLIA T1 站厅内外及 Conlay 地下站内和地面。远处雨幕及 Salak 的独立波浪棚仍待专门建模。
- Alpha 66 修正 ERL 市区方向穿过 KLIA T1 的 5.54 公里过长隧道标签。两种服务双向复用 Level 1 站厅及局部湿轨规则，T2 侧保留各方向独立的 OSM 洞口。处理只涉及线路构造时解释结构标签，存档中的线路 ID、长度和停车点可继续使用。洞口、站厅尺寸和轨面高度仍是游戏估算。 [ERL 站务资料](https://www.kliaekspres.com/products-fares/klia-transit) · [马来西亚国会议会公账委员会资料](https://www.parlimen.gov.my/pac/review/docs-80-78.pdf#page=128) · [IJM 承建商站区照片](https://www.ijm.com/wp-content/uploads/2026/02/IJM-Construction_CorporateProfile_Final_June2023.pdf#page=68)
- Alpha 67 完善触屏和键鼠 HUD。手机竖屏和短横屏以地图按钮代替随车大图，牵引、制动、车门、喇叭、雨刷和紧急制动按钮至少 44 像素高。桌面地图保持与仪表等宽，可按 M 打开。浏览器检查 320 与 390 像素竖屏、844 × 390 横屏及桌面键鼠。
- Alpha 68 为实体驾驶台增加游戏化信号复示器，显示地面限速、监控速度及保护制动，现有机械表针和手柄继续联动。ERL 两种车组的客厢补齐行李架挡边、门边防滑踏面和窗边小桌。仪表布局及客厢新增尺寸为模拟设定。
- Alpha 69 将 Salak Tinggi 双波浪棚的宽度、波高和中央开口同时用于建模与镜头遮雨。棚面材质随天气变湿，股道处仍为露天。车站范围内进入自由摄影时从棚下站台看列车。 [站台实拍](https://commons.wikimedia.org/wiki/File:Salak_Tinggi_ERL_station_distinctive_wave-shaped_roof_canopy_and_platform_(250508).jpg)
- Alpha 70 支持在驾驶室用鼠标拖动实体牵引、制动手柄，点击门控、保护确认、喇叭与紧急制动。场景命中后调用同一套行车输入，切换摄影、观光或菜单会禁止驾驶台操作。物理联锁由既有引擎处理。
- Alpha 71 依据 KLIA T1 实拍为双向候车区建模分色铺装、触感条、条板吊顶及筒灯、圆柱、浅色墙面和紫红座椅。吊牌和站台牌按服务显示 Ekspres A、Transit B，并保持各方向目的地。设施尺寸为模拟值，地面轨迹沿用原数据。实际站台屏蔽门与 A/B 股道运营仍需独立核实及实现。 [站台实拍](https://commons.wikimedia.org/wiki/File:KLIA_ERL_Station_platform_(211128)_01.jpg) · [站台 A/B 导向实拍](https://www.klia2.info/rail/klia-transit/klia-erl-station/)
- Alpha 72 在 120 Hz 步长中对湿轨牵引和制动力按实际请求限制。低档请求低于上限时保留原力，超限时 HUD 提示牵引或制动受限。湿轨最大制动力与现有前方制动估计匹配，旧存档可恢复分区或全线比例模型。当前属于游戏化的整车力上限，逐轮转速和防滑控制尚未模拟。
- Alpha 73 让观光自动司机在湿轨进站时前瞻停车点前的下坡，每 20 米采样一次，并用较保守的低速运行阻力估计制动距离。增加先在较干隧道、后进入湿轨陡坡的模拟夹具。既有信号保护仍使用前方附着，晴天进站与旧比例模型保留原制动估计。
- Alpha 74 用制动可用距离的实际高程变化估算重力做功，扣除制动力建立与控制延迟。制动仍采用前方较低的附着和低速阻力估计。相对于旧比例模型，同一模拟陡坡的提前量从 638 米收敛至 311 米，仍在洞内开始制动，并在容差内停稳。数值来自专用测试线路。
- Alpha 75 为 ERL 增加 5 段离线双语女声站台广播，覆盖 Transit、Ekspres 双向进站和终点。车外视角按扬声器位置衰减并改变声像，车内广播继续独立播放。观光在 1× 时触发站台广播，换车次和暂停后清理当前站台音频。文案为原创，MRT 站台与 AI 列车进站广播仍待实现。 [ERL 运营资料](https://www.kliaekspres.com/plan-your-trip/plan/faq-on-airport-transfer-by-train-to-kuala-lumpur-city)

- Alpha 76 将动态天气端到端模拟回归扩至 ERL 和 MRT 的全部六种服务及方向组合。每种组合以固定天气种子分别跑 1× 和 8×，核对逐站停靠顺序、停车精度、湿轨、跨午夜、开门存档恢复与终点结算。回归按两小时模拟时间设上限，覆盖 MRT 的较长行程。此项证据来自模拟引擎，正式网页全程、渲染性能及实机触屏仍待验收。
- Alpha 77 为地表覆盖查询加入 128 米网格索引，地形着色和植物避让共用原有覆盖优先级。行程报告可定位分块内的地形、轨道、植被、地图要素和结构生成耗时。机场区间的浏览器对照与查询抽样见 [性能测试](PERFORMANCE.md)。
- Alpha 78 依据 KLIA T2 地图分块的 CPU 剖析，将建筑、路面与水面的顶点批次直接写入 Float32 缓冲区，并减少逐三角形净空裁切的临时数组。用相同输入比对旧、新输出缓冲区。 [性能测试](PERFORMANCE.md)
- Alpha 79 将同一套槽形地形用于 ERL 隧道。布城机场方向约 32.116 km 处，隧道右侧内部原先有最高约 0.48 米的地形侵入。按 1.25 米间隔抽样验证两股道与洞壁内侧，覆盖 ERL 三个重点区段双向。浏览器检查了布城机场方向出站驾驶室画面，并用前窗视角从 KLIA T1 经隧道到 KLIA T2，确认到站结算。此处高程为模拟数据。
- Alpha 80 让地图跨线桥使用主线和对向股道的净空，并让桥墩避开两条股道。补齐 MRT 分层站楼板底面，遮住上层道床伸进下层天花板的部分。回归检查 9 米高差的桥面与桥墩，以及 Ampang Park、Persiaran KLCC、Tun Razak Exchange 双向楼板高度。浏览器对比 TRX 北向站内天花板，实跑至 Conlay 停站。ERL 从 KL Sentral 实跑至 Bandar Tasik Selatan。净空尺寸采用模拟值。

- Alpha 81 让时刻表车流和旧车流按车型复用已有车组，省去首批同车型 AI 列车的重复创建。切换线路时释放旧 WebGL 上下文，行程报告单列换乘静态场景、邻线列车更新和本线 AI 模型创建的耗时。 [性能测试](PERFORMANCE.md)
- Alpha 82 将布城换乘区当日双向班次预计算移到线路加载阶段，减少首次进站时的运算。调度编算只比较可能同时在线的前车，运行区间使用二分查找。 [性能测试](PERFORMANCE.md)
- Alpha 83 为跨越多个净空区段的大建筑和道路建立局部索引。单个三角形位于同一网格时只查该格，跨网格的三角形保留原裁切顺序。地图网格位置直接写入已有 Float32 缓冲区。 [性能测试](PERFORMANCE.md)
- Alpha 84 在加载画面期间生成并提交新线路的首帧，等待 GPU 准备后恢复游戏时钟。加载被换线取消时释放尚未启用的场景。用独立端口重复 MRT 到 ERL 的跨线读档，另记录刷新页面后剩余的冷恢复长帧。 [性能测试](PERFORMANCE.md)
- Alpha 85 将同线路读档纳入首帧准备流程，复用原 WebGL 上下文。刷新后从默认 KL Sentral 场景立即读回 KLIA T1 出站存档，两次均正常恢复和结算。 [性能测试](PERFORMANCE.md)
- Alpha 86 在行程报告增加逐站资源采样，对照停站里程与资源变化。只有开启行程诊断时才采样，换车次或读档会清空旧行程样本。 [性能测试](PERFORMANCE.md)
- Alpha 87 将布城两线站台改为各自使用同一套本线与邻线模型。ERL 补上对向站台、雨棚、黄线、照明和方向牌，MRT 岛台与顶棚按现有 112 米站台长度连续建模。模型采用现有模拟尺度和股道布局。建筑净空延伸到站台端部，ERL 站内接触网立柱移到两股道之间。 [MRT Corp 布城中央站](https://www.mymrt.com.my/projects/putrajaya-line/stations/putrajaya-sentral/)
- Alpha 88 修复桌面按 Escape 打开驾驶菜单时，浏览器又用同一次按键关闭菜单的问题。实际验证首次按键打开、菜单内时钟冻结、再次按键关闭。浏览器视口模拟验证 390 × 844 的线路地图和 844 × 390 的屏幕制动操作。手机真机验收仍待完成。
- Alpha 89 验证同一页面从 1280 × 720 切到 390 × 844 后自动显示屏幕驾驶控件，并在 844 × 390 下换制动档、打开及关闭线路图。驾驶员手动收起控件后，切换方向仍保持收起。
- Alpha 90 将 MRT Putrajaya Sentral 上层站房绑定到双轨和岛台的局部坐标。下层站厅保留地图轮廓，高度限制在轨面以下。两端各留两个轨道开口，自动测试检查开口净空和两侧玻璃连续性。立面与结构尺寸由实拍估算。 [承建方外观照片](https://mmcgamudamrt.com.my/media/elevated-december-2020/) · [设计方站内照片](https://www.ong-ong.com/projects/civic/mrt-putrajaya-line-phase-two-malaysia/)
- Alpha 90 加入 MRT 南北向站台双语女声，南向终点车内广播重复机场换乘提示。换乘服务依据运营方资料。 [机场换乘说明](https://www.kliaekspres.com/plan-your-trip/plan/mrt-to-airport/)
- Alpha 91 按地图轮廓和卫星影像重建 Putrajaya 公共站厅及巴士连廊。两条线路在同一世界坐标使用同一站区模型。层高、支撑和内部交通位置依据照片与游戏轨面估算。 [Esri 站区影像](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=101.6689,2.9298,101.6731,2.9334&bboxSR=4326&imageSR=3857&size=1050,900&format=jpg&f=image) · [MRT 出入口实拍](https://commons.wikimedia.org/wiki/File:PY41_Putrajaya_Sentral_MRT_Entrance_B_20260216_113401.jpg)
- Alpha 92 在浏览器以 8× 实跑 Cyberjaya City Centre → Putrajaya Sentral 后接机场方向 Transit，以及 Salak Tinggi → Putrajaya & Cyberjaya 后接北向 MRT。核对了开门时的换乘入口、两语提示、接续站和时钟。换乘继承天气时间和种子，回归测试核对风雨、湿轨附着和存档恢复。
- Alpha 93 的邻线调度使用本线模拟秒数和当前车次的运营班次起点。选周末班表时以周六为代表日，选工作日或无日期班表时以周一为代表日。自动检查覆盖星期五跨到星期六、午夜后尾班车、同一视图重新发车和按服务切换邻线车组。浏览器切到 MRT Putrajaya Sentral 后，在游戏时钟 09:15:39 的摄影视角确认 Ekspres 经过 ERL 股道。
- 1.0 全程浏览器验收从 Alpha 93 的 Transit 机场方向开始。以动态天气、1080p、中画质和 8× 观光从 KL Sentral 至 KLIA T2，逐站记录五次到站，终点显示结算与双语字幕。Alpha 94 增加测速和停车偏差字段，并在浏览器重跑 T1 → T2。下一轮仍需覆盖机场线其余方向与服务、MRT 双向全程以及常速稳定性。 [行程记录](PERFORMANCE.md#alpha-94--机场方向全程验收)

1.0 发布前优先检查模型悬空、车体与墙体穿模及车站通行。先查 KL Sentral 及市中心区间，再复验机场隧道、布城换乘两侧和其余可复现的模型问题。性能保留构建与正常运行检查。

### 1.0 全程浏览器验收

| 服务与方向 | 浏览器全程观光 |
| --- | --- |
| KLIA Transit · KL Sentral → KLIA T2 | Alpha 93，8×，五次到站并结算 |
| KLIA Transit · KLIA T2 → KL Sentral | Alpha 96，8×，五次到站、16 条自动广播并结算 |
| KLIA Ekspres · KL Sentral → KLIA T2 | Alpha 95，8×，只停 T1 和 T2，正常结算 |
| KLIA Ekspres · KLIA T2 → KL Sentral | Alpha 96，8×，只停 T1 和 KL Sentral，七条自动广播 |
| MRT Putrajaya Line · Kwasa Damansara → Putrajaya Sentral | Alpha 94，8×，35 次到站并结算 |
| MRT Putrajaya Line · Putrajaya Sentral → Kwasa Damansara | Alpha 97，8×，35 次到站、106 条自动广播并结算 |

在生产预览加上 `?benchmark=journey&buffer=1080p`。每趟对照线路站序核对所有开门停站、终点结算和报站字幕。以 8× 覆盖流程，再以 1× 采样稳定性。实际设备、画质和逐站指标见 [性能与行程报告](PERFORMANCE.md)。

六个服务与方向组合的倍速流程均已通过。常速性能验收先复测北向 14.742、33.306 和 35.490 km 的地图分块。 [MRT 北向采样](PERFORMANCE.md#alpha-98--mrt-北向全程验收)

Alpha 99 在 UPM 北向常速复现 14.742 km 的地图长帧。优化重复高度查询及带棚步道的建筑筛选后，三个热点分块的离线网格哈希一致。浏览器首次复测中该分块的动画帧间隔从 72.60 降至 42.30 ms。 [采样记录](PERFORMANCE.md#alpha-99--mrt-地图网格构建)

Alpha 100 以 1× 从 Persiaran KLCC 行驶 2800 米，确认北向 33.306、34.944 和 35.490 km 分块仍有超过 50 ms 的长帧，地图网格和地形生成是主要成本。 [常速采样](PERFORMANCE.md#alpha-100--mrt-市中心常速分块采样)

Alpha 101 把前方一块地形和地图网格放在不同的帧生成，并在原边界接入。检查首次加载、逐帧准备、信号挂接和跨段跳转清理。相同 MRT 区段常速复测中，三个热点均低于 50 ms。 [常速复测](PERFORMANCE.md#alpha-101--前方分块分帧构建)

Alpha 102 按卫星影像核对 Putrajaya Sentral 的西侧巴士总站、停车楼、横跨 ERL 的公共站厅和东侧 MRT 接驳关系。共用连廊增设宽台阶、侧坡道、盲道和木格栅吊顶，并在地图站房西墙切出开口。停车楼短连廊采用开敞栏杆。平面位置以地图轮廓为基准，室内标高、坡道尺寸和结构细节根据公开实拍估算。回归覆盖 MRT 门洞、坡道与落脚平台、停车楼连廊和双线列车净空。 [Esri 卫星图](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=101.6689,2.9298,101.6731,2.9334&bboxSR=4326&imageSR=3857&size=1050,900&format=jpg&f=image) · [换乘通道实拍](https://travellinggizzard.com/kl-city-to-airport-by-klia-transit/) · [MRT Corp 航拍](https://www.mymrt.com.my/project-updates/putrajaya-sentral-43/)

浏览器从两线摄影机位复核站区。以 8× 观光从 Cyberjaya City Centre 到 Putrajaya Sentral 后，确认两语到站提示及双向换乘入口，实际接续前往 KLIA T2 的 Transit 车次，下一站显示 Salak Tinggi。

Alpha 103 将换乘区静态模型提前至距站 560 米以内的空闲分块帧建立，按班表可见的邻线车在后续帧逐列建立。仍在 420 米以内接入、600 米以外释放。直接在站内发车时立即补齐必要场景。自动回归覆盖分块与换乘区构建错峰、预载列车的显示与调度、跳过进站区间后的即时接入，以及放弃进站时回收未挂接模型。 [进站帧时间](PERFORMANCE.md#alpha-103--布城换乘区常速接入)

Alpha 104 在地形净空裁切中复用索引桶，按原索引顺序处理跨桶的候选截面。分配裁切多边形前先检查高度、平面范围和截面各侧。13 块地形在改动前后的坐标、颜色、法线及索引哈希一致，现有 MRT 和 ERL 双向净空回归通过。 [离线及浏览器结果](PERFORMANCE.md#alpha-104--地形净空裁切)

Alpha 105 复用相邻 3 米轨道节段的坐标和对向线偏移，第三轨随钢轨构建。碎石的随机偏移采样直接取轨道坐标，静态合批直接写入实例矩阵。11 个分块的轨道实例变换、颜色和雨水遮蔽哈希一致。 [构建及行车报告](PERFORMANCE.md#alpha-105--轨道实例构建)

Alpha 106 将同线路发车、重开和恢复存档放入同一个首帧准备流程。浏览器先有机会绘制加载提示，再更新现有场景并等待 GPU 首帧，期间暂停时钟及驾驶指令。切换线路仍会按线路资源加载新场景，过时请求会停止更新。浏览器实测 KL Sentral 换到 KLIA T1 发车并保存，跳到 Putrajaya 后同线路读档，再换到 MRT 后跨线读档。两次恢复均回到 T1，并保留观光模式和存档时钟。跨线恢复后以 8× 到达 T2，正常结算并能重开。 [测试记录](PERFORMANCE.md#alpha-106--发车与读档复测)

Alpha 107 将风挡和雨刮的雨量与镜头雨幕分开。现有遮蔽判定同时服务车头和镜头各自的位置。站棚雨声降低频段与增益，隧道内直接雨声淡出。回归覆盖镜头和车头分处洞口两侧，以及长步长跨过雨刮归位时的残水更新。浏览器以高画质、暴雨、2× 从 KLIA T1 跑到 T2。观察到站棚下风挡干燥、露天区起雨、进洞后雨幕退去而残水渐淡。切换车外视角再返回驾驶室后，列车在 T2 标前 6.27 米停稳并结算。雨声音频参数由自动测试核对。

Alpha 108 从已定位的邻车车厢计算移动声源，车头经过后声源沿车厢向后移动。Web Audio 最多同时混合两列最明显的车，按距离、速度和当前听音位置调节增益、滤波与声像，停车、离开听音范围、暂停及静音时淡出。采用现有程序合成噪声。自动测试核对车尾附近的空间位置、左右声像、声源数量和车内衰减。4× 浏览器实跑 KLIA T1 → T2 及 Cyberjaya City Centre → Putrajaya Sentral，分别记录 74 和 76 次邻车混音采样，均抵站结算。

另以 09:12 从 Putrajaya Sentral 北向发车，2× 采样前 421 米，记录 59 次混音采样。同一时刻的 MRT 对向车按班表始终距 MRT 终点至少 1148 米。这段样本确认附近的 Ekspres 经过布城时也进入混音。

Alpha 109 按两方向实际地形网格排查 KL Sentral 起约 3.5 公里。确认站周楼体及约 1.25 公里处的楼群有悬空墙脚，并发现一对重合的停车楼与住宅轮廓。地基深度留出双向地形采样的落差，主站楼补齐落地墙体，街边雨棚补支撑。地图建筑与跨线设施在 KL Sentral 至 Bandar Tasik Selatan 共用双股道净空。另将 ERL 停车牌移到车体范围外。回归以实际地形和地图建筑网格相交检查地基，并校验净空及重复外壳。

Alpha 110 修复固定长度桥墩在 KL Sentral 出站高架下留下的悬空缝隙。桥墩底部按现有地形采样确定，双向场景测试以实际地形三角面逐个检查桥墩底部四角。限速牌改放本线外侧，牌柱落到地面或桥面，回归检查双向牌面及里程。

生产预览用 KLIA Transit 观光模式试跑 KL Sentral 与 Bandar Tasik Selatan 之间的两个方向。确认 Bandar 正常停站，反向抵达 KL Sentral 后正常结算，所观察的市区高架与站区未见新的明显悬空或股道穿模。

Alpha 111 用实际地形三角面复测 KLIA 航站楼和附近建筑。T1 最明显的墙脚缝隙约 6.4 米，T2、酒店和 Pier J 也有落空。机场区落地建筑复用已有的地基下延，按机场地形留出埋深，带离地高度的架空体按地图数据布置。双向场景回归检查外墙触地和双股道净空，生产预览双向通过 T1 与 T2 之间的隧道，T2 正常结算、T1 正常停站。

Alpha 112 复查 ERL 与 MRT 的布城换乘站区。共享连廊的东侧柱脚在 ERL 视图中最大离地约 3 米，巴士总站和北侧连廊也有较小缝隙。柱脚按站区地形增加埋深，ERL 电梯出口取当前显示的 ERL 站台标高。四个行车方向均检查柱脚触及实际地形及电梯出口与站台铺面齐平。浏览器从 Cyberjaya City Centre 进入 MRT 终点站，并在结算界面换乘前往 KL Sentral 的 KLIA Transit。

Alpha 113 沿 ERL 双向对地图道路桥墩做地形射线扫描，市中心最明显处柱脚距渲染地面约 4.4 米。桥墩四面封闭，柱脚在地图地面采样以下预留埋深。修复后同一轮采样未再检出超过 0.35 米的离地缝隙。场景回归锁定两处原有问题点，检查近地面的四个柱面。生产预览从 KL Sentral 驶过跨线高架并在 Bandar Tasik Selatan 正常停站。

Alpha 114 用程序生成的植被实例顶点复查 ERL 双向全线，修改前分别在 63 和 62 个渲染分块发现侵入净空的顶点。将两股道净空连续建到线路两端，所有植被生成分块走既有的尺寸检查。复扫未检出原有侵入。地图建筑及路面复用连续净空，MRT 宽站台和隧道横断面继续使用各自的补充范围。生产预览自 Salak Tinggi 经热带植被区到 KLIA T1 正常停站。

Alpha 115 对车外镜头与车头间的视线做网格射线复查，复现 KLIA T1 进站俯瞰被站房挡住、MRT 布城终点固定镜头穿过棚顶以及追踪镜头过门框时遮挡。进出站俯瞰向股道平滑收拢，布城终点固定机位移到棚内，追踪机位临近轨道门洞时向股道收拢。双向自动检查覆盖 KLIA T1 和 MRT 布城终点的两种机位。浏览器验证 Cyberjaya City Centre 至 Putrajaya Sentral、KLIA T2 至 KLIA T1 均能在站台内使用固定俯瞰并正常停站。

Alpha 116 在 KLIA T1 进出站位置测得原车轮踏面最高比轨顶高约 6 厘米。转向架从缩放后的车厢网格独立出来，按各自两根轮轴取样轨道，并按主线与换乘邻线的轨顶高度放置。KLIA T1 同一测量中误差降至 1 毫米内。回归覆盖 ERL 与 MRT 的双向车轮接触，浏览器验证 KLIA T1 至 T2、Cyberjaya City Centre 至 Putrajaya Sentral 均正常结算。

Alpha 117 复验发布构建。静态包与单文件包的 149 个地图和报站资源逐字节匹配，均附项目的 MIT 许可及第三方说明。静态包以部署子目录启动，在独立浏览器来源的 KLIA Ekspres 行程中以 37 km/h 存档，刷新后恢复相同速度、站距和观光模式，抵达 KLIA T2 后正常结算并可重新发车。单文件完成构建与内容校验，本次浏览器会话无法直接打开本地文件协议。

Alpha 118 在 568 × 240 的浏览器模拟横屏复现 MRT 终到字幕遮住前往 KL Sentral 的换乘按钮。字幕移入同一滚动容器并排在操作之后。复测四个结算操作均为 44 像素高，终到字幕显示期间成功从 MRT 换乘 ERL。

浏览器检查了 KL Sentral 出站后的跨线桥和股道，从 Bandar Tasik Selatan 反向跑到 KL Sentral 并正常结算，再在站外摄影机位复核站楼侧墙和街道。

### 重新生成车内广播

在独立工具目录安装 `@huggingface/transformers@3.8.1` 和 `kokoro-js@1.2.1`。将 [Yati v0.5.0 对应版本](https://huggingface.co/Suarify/kecil-tts-yati-v0.5.0/tree/543e692f1eda4dadd153c34bee19c71464dd9ce4) 的 `config.json`、`js/` 与 `onnx/model_quantized.onnx` 放在工具目录的 `yati/` 下。脚本第一次运行需要获取 Kokoro ONNX 权重。模型和推理依赖只供开发时使用，玩家端加载已编码音频。

```text
node scripts/build-announcements.mjs <工具目录> <FFmpeg 可执行文件> <输出目录> [单条广播 ID]
```

脚本读取实际线路停站表及报站文案。可用 `--shard=1/4` 至 `--shard=4/4` 并行生成同一批音频，也可用 `--platform` 只重建站台广播。全量为 145 个 MP3，包括 138 段车内广播和 7 段站台广播。写入 `public/pa` 后运行构建和回归。马来语先播，静音停顿 0.48 秒后播英语。

