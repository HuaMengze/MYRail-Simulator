# MYRail Simulator 第三方来源

项目根目录的 MIT 许可证适用于原创代码。本文列出的第三方数据和代码继续适用各自的许可。

站台、草地和墙面用到 Poly Haven 的 CC0 贴图，作者、贴图名称及来源见 [材质清单](polyhaven.txt)。卫星图和实景照片仅用于观察外形，未打包到游戏中。

本游戏的地图路线、建筑轮廓及其他地理要素包含 © OpenStreetMap contributors 的数据，按 Open Database License 1.0 使用。游戏使用随发布包提供的 `geography/corridor.json` 和 `geography/terrain.json`，并在源码的 `src/routes/track-data.ts` 中提供铁路轨迹。 [OpenStreetMap 数据许可](https://www.openstreetmap.org/copyright) · [Geofabrik 数据来源](https://download.geofabrik.de/asia/malaysia-singapore-brunei.html)

地形高程来源为 Mapzen Terrain Tiles。发布包中的网格是经过重采样的区域高程。 [地图高程来源及其上游数据](https://registry.opendata.aws/terrain-tiles/)

MRT Putrajaya 的 `geography/putrajaya-terrain.json` 使用同一数据集的 Skadi 瓦片 N02E101 和 N03E101。项目将两块高程数据重采样为 90 米网格。 [Terrain Tiles 资料及许可](https://registry.opendata.aws/terrain-tiles/) · [Tilezen 高程数据署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)

MRT 的 `geography/putrajaya-corridor.json` 由 OpenStreetMap 地图导出生成，包含 36 个运营站区的建筑轮廓、道路、人行道和部分地表要素。数据按 ODbL 1.0 使用。 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

MRT 班距和停靠时刻模板来自 data.gov.my 发布的 Rapid KL Rail 静态 GTFS。 [数据文档](https://developer.data.gov.my/realtime-api/gtfs-static)

## Alpha 146 广播来源

- 布城线车内实录来自 [Kai Xian Wong](https://www.youtube.com/watch?v=5k1JOR72idY)，双向站台提示取自 [Sam Sam 的 PIS](https://pyl-mrt.pages.dev/)。原录音作者要求使用前获许可并署名。
- 两项机场服务的车内音频取自 [AAR Transit 的 KLIA Transit 实录](https://www.youtube.com/watch?v=U_O6CHkDhh4)。Ekspres 复用车站和换乘片段，欢迎、部分到站和终点提示经拼接。音频经剪辑、滤波、音量调整和 MP3 转码。字幕根据录音整理，未获运营方校订。
- 上述实录未取得再发布授权，不适用本项目 MIT 许可证。网页构建和单文件构建均包含录音。录音权利归相关权利人所有。

四条机场线站台提示合用上述 AAR Transit 录音中的铃声、目的地及 Sam Sam 的 PIS 中的候车提示。通用终到站台提示取自上述布城线实录中的下车提示，使用机场线铃声。以上均为模拟剪辑。

本目录的 `React.txt`、`React-DOM.txt`、`Three.js.txt` 和 `Lucide.txt` 来自相应发布依赖，保留其许可及版权说明。

## LRT Kelana Jaya Line

- 站序、中心线、线路色和对向车班距使用 [马来西亚政府 Rapid Rail GTFS](https://developer.data.gov.my/realtime-api/gtfs-static) 的 KJ 数据。轨道曲线经过平滑和里程重算。地形使用上述 Mapzen Terrarium 高程，沿线建筑、道路、水体采用上述 OpenStreetMap 数据。
- 37 站下一站语音来自 [RapidKL LRT Kelana Jaya Line Train Announcement](https://www.youtube.com/watch?v=q-jL4tRRFY4)，按铃声剪辑并调整音量。候车、下车及车门方向使用上述布城线通用实录。未取得录音再发布授权。
- 列车参考 [RailTravel Station 实车照片](https://railtravelstation.com/kelana-jaya-line-bombardier-innovia-metro-300/)，站台参考 [KLCC](https://www.klia2.info/rail/rapidkl-lrt/kelana-jaya-line/klcc/) 和 [Putra Heights](https://www.klia2.info/rail/rapidkl-lrt/kelana-jaya-line/putra-heights/)。Esri World Imagery 仅供站区观察。网页不包含站台照片和卫星图。

## KTM Komuter · Alpha 152

- [KTMB 线路](https://www.ktmb.com.my/komuter-lembah-klang/) 和 [马来西亚 GTFS](https://developer.data.gov.my/realtime-api/gtfs-static) 提供车站、线路色、站间运行及对向车流参考。GTFS 范围为 2026-08-18 至 2026-12-25，非实时服务。
- © OpenStreetMap contributors，ODbL 1.0。线路关系 [9985624](https://www.openstreetmap.org/relation/9985624)、[9984969](https://www.openstreetmap.org/relation/9984969)，沿线建筑和道路取自马来西亚地区数据。高程使用 AWS Terrain Tiles Terrarium。
- [RailTravel Station 实景](https://railtravelstation.com/ktm-komuter-klang-valley-sector-2033dn-batu-caves-kl-sentral/) 用于观察 SCS09、黑风洞站及 KL Sentral，未打包照片。
- 录音剪辑来源为 AAR Transit 的 [黑风洞](https://www.youtube.com/watch?v=P8CmunIBy6A)、[Seputeh 至 Kampung Batu](https://www.youtube.com/watch?v=umA92Plh5JE)、[Bandar Tasik Selatan](https://www.youtube.com/watch?v=ya-E_HnLIBI)、[Kepong](https://www.youtube.com/watch?v=ZnM0xm0l8uE)，[Explore Malaysia 巴生港线](https://www.youtube.com/watch?v=_r5kKl2aZ10) 及 [LYK Rails 芙蓉线](https://www.youtube.com/watch?v=74jHOPMIR5s)。录音不属于原创代码许可范围，未取得公开再发布许可。

## LRT Ampang / Sri Petaling · Alpha 153

- [马来西亚公共交通 GTFS](https://developer.data.gov.my/realtime-api/gtfs-static) Rapid Rail 的 AG、PH 线路、班距和站点。沿线地物 © OpenStreetMap contributors，ODbL 1.0，参考关系 [4466552](https://www.openstreetmap.org/relation/4466552) 和 [3374384](https://www.openstreetmap.org/relation/3374384)。
- [CRRC 安邦延长线车辆参数](https://www.crrcgc.cc/en/2016-08/02/article_C4CF04D0428A4305856936D1CA4D208C.html) 与 [陈秀连站照片及站台资料](https://www.klia2.info/rail/rapidkl-lrt/ampang-line/chan-sow-lin/) 用作建模参考。
- 广播剪辑自 JAYSEN LIEW 0501 的 [LRT Ampang/Sri Petaling Lines 2023 Version](https://www.youtube.com/watch?v=ZQRot18MdtA)。SP1 为同一来源内的站名和致谢拼接。录音不属于项目原创代码许可范围，未获得公开再发布授权。

## KL Monorail

MR1–MR10 来自 [AAR Transit](https://www.youtube.com/watch?v=K9YwuA7U6Lw)，MR11 来自 [JAYSEN LIEW 0501](https://www.youtube.com/watch?v=RC14iQCLmws)。未取得再发布许可，后者明确限制重新采样。剪辑区间见开发记录 Alpha 149。线路与班距使用上述 Rapid KL Rail 静态 GTFS。

## MRT Kajang

站点、线色、轨迹和班距来自 [Rapid Rail 静态 GTFS](https://developer.data.gov.my/realtime-api/gtfs-static)，地景来自上述 OSM 数据。[MRT Corp 加影线](https://www.mymrt.com.my/projects/kajang-line/) 提供站数、隧道长度与编组参考。站名广播剪辑自 JAYSEN LIEW 0501 的 [MRT Kajang Line 2026 Version](https://www.youtube.com/watch?v=5YpjvMTLz3M)，作者保留所有权利，未取得再发布授权。

## Skypark Link 与 Shah Alam Line

10 号线主干共用 KTM 地图，支线取自 OpenStreetMap，按 [KTMB 2022 年表第 3 页](https://www.ktmb.com.my/assets/pdf/2022/skyparklink-new-fare-2022.pdf) 模拟 15 班去程、17 班回程。11 号线使用 Rapid Rail GTFS 的 SA 数据。轨迹平滑、坡度、站台结构和车辆性能均有估计。

- [KTMB Skypark Link Train Announcement](https://www.youtube.com/watch?v=Wn_Uzrvg7Kg) 的 51.45–58.75 秒用于 KL Sentral，69.5–83 秒为线路致谢。Subang Jaya 自 Alpha 174 改用下列实录。
- [RailTravel Station 行车实录](https://www.youtube.com/watch?v=Wck8USXRtNU) 用于 SA2 至 SA26 的 19 个停靠点。Bandar Utama 使用上述加影线同名站录音。录音未获得公开再发布授权。

## Alpha 172 · 本地音频剪辑

以下片段与既有实录均不属于开源代码许可。尚未取得再发布授权。

- [Kepong Sentral](https://www.youtube.com/watch?v=o08xB2trYDo) 0–9.51 秒。KTM Class 92 [小心脚下](https://www.youtube.com/watch?v=Eij2pl_XAqY) 3.53–9.55 秒。
- KTM 复用 Taman Wahyu 的报站前缀，拼入 [Tanjung Malim](https://www.youtube.com/watch?v=mgIEujPDzpA)、[Pelabuhan Klang](https://www.youtube.com/watch?v=9587H56-IpA) 和 [ETS 3 的 Pulau Sebang/Tampin](https://www.youtube.com/watch?v=LrdHHtLvPnc) 站名。Sungai Buloh 与 Serdang 来自布城线站名片段。Kajang 2 取加影线与机场线的词段。Terminal Skypark 取 Skypark Link、机场线和原致谢片段。
- [加影线](https://www.youtube.com/watch?v=5YpjvMTLz3M) 左右提示分别来自 1299–1310 和 1181–1192 秒的马英词段。[莎阿南线](https://www.youtube.com/watch?v=Wck8USXRtNU) 左右提示来自 1065–1075、1828–1839 秒。

## Alpha 173 · 车门与 KTM 站名实录

以下片段取自第三方行车视频，未取得再发布许可。时间为原片秒数。开门时的提示、机械声与车内外环境声可能同时存在。非厂商独立音轨。

| 开门文件 | 原片 | 秒 |
| --- | --- | --- |
| class-92.mp3 | [视频](https://www.youtube.com/watch?v=kQqpAyu4zEU) | 7.55–10.83 |
| amy.mp3 | [视频](https://www.youtube.com/watch?v=XCclLCnmS_c) | 109.67–113.95 |
| kelana.mp3 | [视频](https://www.youtube.com/watch?v=bo2e6nI06RY) | 316.28–320.8 |
| desiro.mp3 | [视频](https://www.youtube.com/watch?v=3SvxEBRNzig) | 1043.6–1047.24 |
| sutra.mp3 | [视频](https://www.youtube.com/watch?v=UiyccMqfhro) | 25.23–28.83 |
| kajang.mp3 | [视频](https://www.youtube.com/watch?v=5YpjvMTLz3M) | 532.35–535.12 |
| class-83.mp3 | [视频](https://www.youtube.com/watch?v=rl_S18F4-Lw) | 623.78–625.81 |
| shah-alam.mp3 | [视频](https://www.youtube.com/watch?v=Wck8USXRtNU) | 1104.39–1107.82 |
| putrajaya.mp3 | [视频](https://www.youtube.com/watch?v=E8ODpVAVyPI) | 78.13–81.27 |

| 双语下一站 | 原片 | 秒 |
| --- | --- | --- |
| Rawang · KTM17800 | [视频](https://www.youtube.com/watch?v=-P-iw3RKqg4) | 580.32–590.04 |
| Serendah · KTM17300 | [视频](https://www.youtube.com/watch?v=-P-iw3RKqg4) | 784.7–794.98 |
| Batang Kali · KTM16500 | [视频](https://www.youtube.com/watch?v=-P-iw3RKqg4) | 1021.64–1032 |
| Rasa · KTM16300 | [视频](https://www.youtube.com/watch?v=-P-iw3RKqg4) | 1125.07–1135.02 |
| Kuala Kubu Bharu · KTM16100 | [视频](https://www.youtube.com/watch?v=-P-iw3RKqg4) | 1232.19–1243.46 |
| Senawang · KTM22900 | [视频](https://www.youtube.com/watch?v=X0WOzZOGkp8) | 72.57–82.38 |
| Sungai Gadut · KTM23100 | [视频](https://www.youtube.com/watch?v=X0WOzZOGkp8) | 387.41–397.22 |
| Kuang · KTM18100 | [视频](https://www.youtube.com/watch?v=yNydUyjcRDs) | 568.08–577.04 |
| Labu · KTM22000 | [视频](https://www.youtube.com/watch?v=R9qRo4GNA60) | 43.86–53.46 |
| Rembau · KTM23900 | [视频](https://www.youtube.com/watch?v=08YIdSfVzgA) | 682.44–692.18 |

## Alpha 174 · 开门前后车内实录核对

以下为抽样查证，未听到常规左右门提示。仅最后一项新增游戏音频，未取得再发布许可。

- 3 号线 [Pandan Jaya 至 Cahaya](https://www.youtube.com/watch?v=xXGnj8Q_z8k&t=103s) 103–123 秒，4 号线 [Awan Besar 至 Sri Petaling](https://www.youtube.com/watch?v=lfxn2cza_Y0&t=138s) 138–162 秒。共线段另查 [Masjid Jamek 至 Chan Sow Lin](https://www.youtube.com/watch?v=XCclLCnmS_c&t=96s) 96–114、339–362 秒。
- 5 号线 [KLCC 至 Ampang Park](https://www.youtube.com/watch?v=gXLzPaQS3Zo&t=70s) 70–90 秒及 [Taman Melati 至 Sri Rampai](https://www.youtube.com/watch?v=bo2e6nI06RY&t=301s) 301–322 秒。
- 8 号线 [KL Sentral 至 Titiwangsa](https://www.youtube.com/watch?v=J1wTfBgPV-U&t=259s) 259–284、650–672、753–771 秒。
- 10 号线 [Skypark Link EMU33，2022 年 7 月 16 日](https://www.youtube.com/watch?v=XvG_E_h_d6k&t=748s) 728–801 秒。next-KS02.mp3 取 751.07–761.68 秒，保留前后提示音及马英站名。该样本来自往 KL Sentral 方向。[反向 EMU30](https://www.youtube.com/watch?v=GYPWD3QoM3w&t=1313s) 1295–1353 秒可听到相同的双语站名及提示音。
