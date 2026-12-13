# MYRail Simulator 架构

| 目录 | 职责与入口 |
| --- | --- |
| `src/engine` | `simulation.ts` 在 120 Hz 固定步长编排运行、信号与停车，`traffic.ts` 管理列车占用，`run-save.ts` 组装与恢复存档 |
| `src/physics` | `motion.ts` 计算牵引、阻力、坡度、制动与加速度变化，`controls.ts` 定义当前输入档位 |
| `src/routes` | `model.ts` 定义独立线路契约与校验，`erl.ts`、`track-data.ts` 和 `services.ts` 实现当前线路数据 |
| `src/trains` | 车辆性能、尺寸、编组、模型接口与 ERL 模型。渲染器接收外部注入的车队模型及可选客厢相机坐标 |
| `src/rendering` | Three.js 渲染、相机、分块场景与地图库渲染适配。`station-clearance.ts` 负责站台和洞口净空，`footprint-clearance.ts` 裁切重叠的架空通道，`train-placement.ts` 根据转向架采样计算车体姿态和连接。自由摄影位姿独立于列车运行，导出仅写入渲染画布。`train-headlight.ts` 根据车头与轨面计算灯束，镜头环境由 `atmosphere.ts` 管理 |
| `src/audio` | 声音播放、合成与车内广播 |
| `src/signalling` | 区间闭塞、信号灯与列车保护曲线 |
| `src/environment` | `weather-fronts.ts` 生成动态天气和湿度，`storm-lightning.ts` 计算闪电与雷声时序，`weather.ts` 混合天气与昼夜光照。环境时钟处理菜单暂停、倍速及 24 小时循环 |
| `src/gameplay` | 时刻表、练习、自动观光、停车评分和驾驶历史 |
| `src/ui` | 操作入口、HUD、视角和无障碍交互。运行配置草稿由 `run-setup.tsx` 管理，提交后交给现有运行入口 |
| `src/locales` | 简体中文、繁体中文、英语和马来语 |
| `tests` | 模块边界、独立线路与车辆、全线运行、存档与场景回归 |

`TrainSimulation` 接收 `RailRoute` 和 `VehicleSpec`。核心控制只读取线路距离、停站表、限速、信号、曲线和坡度，按注入的列车参数计算运动。测试用非 ERL 线路和两种车组验证了这条接入路径。渲染层通过 `FleetModels` 接收 Three.js 车厢组和编组尺寸，与运行时模型类型解耦。停车和评分由玩法模块维护。同一模拟状态供 HUD、渲染和音频使用。

网页先挂载 React 界面，再并行加载渲染器、车队和地图。切换线路时清理本次场景，过时的加载结果由界面丢弃。单文件打包使用 Vite 的 `portable` 模式内联动态导入，再嵌入地图、广播和许可文本。

界面使用 `styles.css` 定义全局颜色与可操作元素，`cab-layout.css` 负责驾驶视野与控件，`dialogs.css`、`photo.css`、`route-map.css` 分别负责菜单、摄影与地图。驾驶会话仍由 `app.tsx` 管理，菜单预览只读取运行草稿。见 [2.0 工程计划与回归](docs/ROADMAP.md)。

## 按任务定位

| 改动 | 从这里读起 | 单独验证 |
| --- | --- | --- |
| 牵引、制动、坡度 | `physics/motion.ts`、`trains/rolling-stock.ts` | `pnpm test:line` |
| 湿轨与天气 | `routes/rail-cover.ts` 提供遮雨范围，`environment/weather.ts` 提供局部附着上限。新车次由 `physics/motion.ts` 限制超出附着上限的力并为 HUD 提供状态。保护与自动司机使用前方保守估计，渲染使用同一遮雨数据 | `pnpm test:line` |
| 风挡水珠和雨刷 | `rendering/rain-motion.ts` 计算摆动和积水，`rendering/windscreen.ts` 生成驾驶位雨刷及按角度记录清扫状态，`rendering/atmosphere.ts` 接入游戏时钟 | `pnpm test:line` 与暴雨驾驶视角 |
| 镜头天气遮蔽 | `rendering/weather-shelter.ts` 用站台屋顶与隧道横断面判断遮蔽。雨幕、雨声和隧道光照采样镜头位置，风挡和雨刮采样驾驶室位置 | `pnpm test:line`、`pnpm test:scenery` 与雨中切换视角 |
| 信号、AI、停车或观光 | `signalling/blocks.ts`、`engine/traffic.ts`、`engine/opposing-schedule.ts`、`gameplay/erl-traffic.ts`、`gameplay/stops.ts`、`gameplay/passenger.ts` | `pnpm test:line` |
| 新车站、线路或时刻表 | `routes/erl.ts`、`routes/erl-schedule-data.ts`、`gameplay/erl-timetable.ts` 及通用时刻计算 `gameplay/timetable.ts` | `pnpm test:line` |
| 多线路驾驶入口 | `gameplay/drive-catalog.ts` 登记线路与车型，MRT 线路、车型及地景分别在 `routes/putrajaya.ts`、`trains/putrajaya-stock.ts`、`rendering/putrajaya-scenery.ts` | `pnpm test:line` 与驾驶菜单 |
| 线路过弯、钢轨与相机 | `routes/alignment.ts` 按里程拟合平面线形，`route.trackFrame` 返回中心与法向。站台、地形、列车和驾驶相机复用这条线。正线、侧线与邻线共用 `rendering/continuous-rail.ts` | `pnpm test:scenery` 内含 `tests/check-alignment.mjs` |
| 站厅近景与贴图 | `rendering/station-finish.ts` 分批生成灯带与构件。`rendering/rail-surfaces.ts` 在单个视图内复用贴图，退出视图时释放 | `pnpm test:scenery` 与进出站检查 |
| KL Sentral 站厅和钢轨扣件 | `rendering/sentral-hall.ts`、`rendering/track-clips.ts` | 出站驾驶位和站台外观 |
| 城市窗格、夜间灯光、商场重叠外墙 | `rendering/city-facades.ts` 在净空裁切后投影窗格，`rendering/footprint-clearance.ts` 计算共享墙面高度，`rendering/railway-view.ts` 传入当前场景昼夜强度 | `pnpm test:scenery` 与 Mid Valley 日夜对照 |
| 热带植被和 Bandar 双线下穿 | `rendering/tropical-vegetation.ts`、`routes/bandar-crossing.ts`、`rendering/corridor-ground.ts` | `pnpm test:scenery` 和机场方向 7.74 km |
| 编组停车与分层站台 | `routes/platform-layout.ts`、`rendering/train-placement.ts`、`rendering/boarding-marks.ts`、`rendering/kwasa-damansara.ts`、`rendering/scene-batch.ts` | `pnpm test:scenery` |
| 孟沙站与连桥 | `rendering/bangsar.ts`、`rendering/structure-frame.ts`、`rendering/corridor-mesh.ts` | `pnpm test:scenery` |
| 越轨公路、Mid Valley 站厅与连廊 | `rendering/bridge-approach.ts`、`rendering/mid-valley.ts`、`rendering/corridor.ts` | `tests/check-mid-valley.mjs` 由 `pnpm test:scenery` 调用 |
| MYRS 图标及菜单插画 | `ui/myrs.svg`、`ui/rail-art.tsx`、`scripts/brand-icons.mjs` | 修改矢量原稿后运行 `pnpm icons`、`pnpm build` 和 `pnpm test:ui` |
| 站台穿模、桥面、植被或建筑 | `rendering/station-clearance.ts`、`rendering/corridor-ground.ts`、`rendering/corridor-terrain.ts`、`rendering/corridor-mesh.ts`、`rendering/road-surface.ts` | `pnpm test:scenery` |
| Salak Tinggi 站台与波浪棚 | `rendering/salak-platform.ts`、`rendering/railway-view.ts` 的站台入口 | `pnpm test:scenery` 与车站俯瞰 |
| 机场铁路站牌 | `routes/erl-wayfinding.ts` 根据停站表生成内容，`rendering/erl-platform-sign.ts` 绘制牌面，由车站生成逻辑布置 | `pnpm test:scenery` 与车窗观察 |
| KLIA T1 候车区 | `rendering/klia-t1-platform.ts` 按站厅范围合批铺装、盲道、吊顶和设施，由两种服务双向共用 | `pnpm test:scenery` 与站台摄影 |
| 岛式和侧式站台与对向股道 | `routes/putrajaya-platforms.ts`、`routes/platform-layout.ts`、`rendering/railway-view.ts`、`rendering/station-clearance.ts` | `pnpm test:scenery` 与停站开门 |
| 地下站洞体与照明 | `rendering/tunnel-shell.ts`、`rendering/tunnel-profile.ts`、`rendering/corridor-ground.ts` | `pnpm test:scenery` 与地下站实跑 |
| 换乘站邻线场景 | `rendering/putrajaya-interchange.ts` 分段合批邻线股道。由 `rendering/railway-view.ts` 分帧准备场景和按班表出现的邻线车，按距车站里程接入及释放。`rendering/putrajaya-platform.ts` 为两种视野提供同一套站台和顶棚尺寸 | `pnpm test:scenery` 与两侧摄影机位 |
| 车体、车厢、连接与停车对位 | `trains/emu-model.ts`、`trains/erl-running-gear.ts`、`trains/erl-cab-end.ts`、`rendering/train-exterior.ts`、`trains/erl-livery.ts`、`trains/passenger-coach.ts`、`rendering/train-placement.ts` | `pnpm test:line`、`pnpm test:scenery` |
| 车内信息屏 | `gameplay/passenger-display.ts`、`trains/onboard-display.ts` | `pnpm test:line` 与客厢过道视角 |
| 车内报站 | `audio/announcements.ts` 提供运行触发和文案，`audio/sound.ts` 管理播放与队列，`ui/app.tsx` 按实际音频时长显示字幕 | `pnpm test:line` 与短站间观光 |
| 邻车经过声 | `rendering/train-placement.ts` 按已定位车厢计算最近声源及声像，`audio/passing-trains.ts` 按距离、速度及听音位置混合声音 | `pnpm test` 与行程报告的 `passingTrainMix` |
| 站台广播 | `audio/station-announcements.ts` 提供 ERL 站台进站文案，`rendering/railway-view.ts` 提供车外镜头相对扬声器的位置，`audio/sound.ts` 独立混音 | `pnpm test:line` 与 1× 车外进站 |
| HUD、线路图、设置 | `ui/driver-hud.tsx`、`ui/geographic-map.tsx`、`ui/route-dialog.tsx`、`ui/drive-preferences.tsx` 按界面选读 | 构建与浏览器 |
| 驾驶台鼠标操作 | `rendering/cab-desk.ts` 定义可操作实体，`ui/cab-input.ts` 把拖动和点击映射到既有驾驶命令 | 浏览器拖动手柄，`pnpm test:line` 核对联锁 |
| 综合路网 | `ui/geographic-map.tsx` 在共用的东、南坐标系投影驾驶目录中的服务。换乘点来自 `routes/network.ts`，官方对照图由 `ui/route-dialog.tsx` 按需加载 | `pnpm test:line` 与地图浏览器复验 |
| 存档、记录、操作说明 | `ui/run-record-dialogs.tsx`、`ui/controls-dialog.tsx`。存档格式见 `engine/run-save.ts` | `pnpm test:line` 与浏览器 |
| 模块依赖 | `tests/module-boundaries.mjs` | `pnpm test:architecture` |
| 行车帧率与长帧 | `rendering/frame-benchmark.ts`、`rendering/journey-benchmark.ts`、`ui/benchmark-panel.tsx` | 本地生产预览加 `?benchmark=1` 测巡航，或 `?benchmark=journey` 测行程。见 [性能测试](PERFORMANCE.md) |

入口路径以 `src/` 为基准。界面弹窗接收状态和回调，`ui/app.tsx` 统一持有驾驶会话、输入、音频和场景生命周期。提交前运行完整的 `pnpm test`。

## 导入线路与车型

1. 在 `routes` 用 `defineRoute` 注册各方向的轨迹、站点、停站表、限速及坡度。距离和轨迹使用米。需要自定义闭塞时提供线路的信号数组。
2. 在 `trains` 提供车辆质量、牵引、制动、阻力和编组参数。模型按 `TrainModel` 暴露车组根节点、逐节车厢及门动画，位置和转向由渲染层处理。
3. 在应用组装入口接入线路、列车和可用模式。新增服务的本地化、地景、广播和时刻表归对应内容模块。当前 ERL 使用 `gameplay/erl-catalog.ts` 登记线路和车型，`trains/erl-fleet.ts` 创建车队，界面负责组合地景来源和四语资料。其他铁路可通过自己的内容目录和 `ScenerySource` 接入。独立线路和车型已通过模拟测试，尚无通用 MOD 安装入口。
4. 按 `pnpm build`、`pnpm test` 和浏览器运行路径验证。可在 `tests/check-line.mjs` 参考独立线路和车型的验证案例。无需修改核心运行或运动计算。

## 场景美术

[近景材质与验收](docs/SCENE-ART.md) 记录地表、住宅和样板站的精度及复现命令。`landscape-materials.ts` 与 `rail-surfaces.ts` 按视图管理贴图，`city-facades.ts` 投影房间，`residential-details.ts` 构建实体附件与屋面。换乘建筑由 `bandar-interchange.ts` 根据地图坐标生成，`bandar-platform.ts` 沿轨道生成站棚，`station-lighting.ts` 复用太阳、天气和画质级别，控制全线镜头附近的日照与环境反光。`verge-grass.ts` 实现草地分级，`canopy-leaves.ts` 构建枝叶贴图及几何，`continuous-rail.ts` 生成钢轨和 ERL 主线的连续道床。
