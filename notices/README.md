# MYRail Simulator 第三方来源

项目根目录的 MIT 许可证适用于原创代码。本文列出的第三方数据和代码继续适用各自的许可。

站台、草地和墙面用到 Poly Haven 的 CC0 贴图，作者、贴图名称及来源见 [材质清单](polyhaven.txt)。卫星图和实景照片仅用于观察外形，未打包到游戏中。

本游戏的地图路线、建筑轮廓及其他地理要素包含 © OpenStreetMap contributors 的数据，按 Open Database License 1.0 使用。游戏使用随发布包提供的 `geography/corridor.json` 和 `geography/terrain.json`，并在源码的 `src/routes/track-data.ts` 中提供铁路轨迹。 [OpenStreetMap 数据许可](https://www.openstreetmap.org/copyright) · [Geofabrik 数据来源](https://download.geofabrik.de/asia/malaysia-singapore-brunei.html)

地形高程来源为 Mapzen Terrain Tiles。发布包中的网格是经过重采样的区域高程。 [地图高程来源及其上游数据](https://registry.opendata.aws/terrain-tiles/)

MRT Putrajaya 的 `geography/putrajaya-terrain.json` 使用同一数据集的 Skadi 瓦片 N02E101 和 N03E101。项目将两块高程数据重采样为 90 米网格。 [Terrain Tiles 资料及许可](https://registry.opendata.aws/terrain-tiles/) · [Tilezen 高程数据署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)

MRT 的 `geography/putrajaya-corridor.json` 由 OpenStreetMap 地图导出生成，包含 36 个运营站区的建筑轮廓、道路、人行道和部分地表要素。数据按 ODbL 1.0 使用。 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

MRT 班距和停靠时刻模板来自 data.gov.my 发布的 Rapid KL Rail 静态 GTFS。 [数据文档](https://developer.data.gov.my/realtime-api/gtfs-static)

## Beta 7 广播来源

- 布城线车内实录来自 [Kai Xian Wong](https://www.youtube.com/watch?v=5k1JOR72idY)，双向站台提示取自 [Sam Sam 的 PIS](https://pyl-mrt.pages.dev/)。原录音作者要求使用前获许可并署名。
- 两项机场服务的车内音频取自 [AAR Transit 的 KLIA Transit 实录](https://www.youtube.com/watch?v=U_O6CHkDhh4)。Ekspres 复用车站和换乘片段，欢迎、部分到站和终点提示经拼接。音频经剪辑、滤波、音量调整和 MP3 转码。字幕根据录音整理，未获运营方校订。
- 上述实录未取得再发布授权，不适用本项目 MIT 许可证。网页构建和单文件构建均包含录音。录音权利归相关权利人所有。

四条机场线站台提示及通用终到站台提示沿用游戏配音。马来语 MP3 使用 Suarify 的 Kecil TTS Yati v0.5.0 合成，其模型和代码采用 CC BY 4.0。英语使用 Hexgrad 的 Kokoro v1.0 神经合成模型和 Emma 女声，模型采用 Apache 2.0。音频进行了音量调整，加入语言间停顿并编码为 MP3。发布包包含生成后的音频。 [Yati 模型与致谢](https://huggingface.co/Suarify/kecil-tts-yati-v0.5.0) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Kokoro 模型与致谢](https://huggingface.co/hexgrad/Kokoro-82M)

本目录的 `React.txt`、`React-DOM.txt`、`Three.js.txt` 和 `Lucide.txt` 来自相应发布依赖，保留其许可及版权说明。
