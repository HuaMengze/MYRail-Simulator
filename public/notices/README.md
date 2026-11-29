# MYRail Simulator 第三方来源

项目根目录的 MIT 许可证适用于原创代码。本文列出的第三方数据和代码继续适用各自的许可。

本游戏的地图路线、建筑轮廓及其他地理要素包含 © OpenStreetMap contributors 的数据，按 Open Database License 1.0 使用。游戏使用随发布包提供的 `geography/corridor.json` 和 `geography/terrain.json`，并在源码的 `src/routes/track-data.ts` 中提供铁路轨迹。 [OpenStreetMap 数据许可](https://www.openstreetmap.org/copyright) · [Geofabrik 数据来源](https://download.geofabrik.de/asia/malaysia-singapore-brunei.html)

地形高程来源为 Mapzen Terrain Tiles。发布包中的网格是经过重采样的区域高程。 [地图高程来源及其上游数据](https://registry.opendata.aws/terrain-tiles/)

MRT Putrajaya 的 `geography/putrajaya-terrain.json` 使用同一数据集的 Skadi 瓦片 N02E101 和 N03E101。项目将两块高程数据重采样为 90 米网格。 [Terrain Tiles 资料及许可](https://registry.opendata.aws/terrain-tiles/) · [Tilezen 高程数据署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)

MRT 的 `geography/putrajaya-corridor.json` 由 OpenStreetMap 地图导出生成，包含 36 个运营站区的建筑轮廓、道路、人行道和部分地表要素。数据按 ODbL 1.0 使用。 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

MRT 班距和停靠时刻模板来自 data.gov.my 发布的 Rapid KL Rail 静态 GTFS。 [数据文档](https://developer.data.gov.my/realtime-api/gtfs-static)

报站文案是游戏演绎，语音由 eSpeak NG 离线合成。发布包提供 ERL 的 WAV 及 MRT 的 MP3 文件。 [eSpeak NG 项目](https://github.com/espeak-ng/espeak-ng) · [ERL 运营方线路资料](https://www.kliaekspres.com/products-fares/klia-transit/)

本目录的 `React.txt`、`React-DOM.txt`、`Three.js.txt` 和 `Lucide.txt` 来自相应发布依赖，保留其许可及版权说明。
