import type { Locale } from './messages'

export const routeMapText = {
  en: { current: 'Current service', network: 'Network overview', stops: 'Stops', connection: 'Putrajaya interchange', official: 'Official Klang Valley map', enlarge: 'Open full official map (PDF)', unavailable: 'Map preview unavailable' },
  ms: { current: 'Perkhidmatan semasa', network: 'Peta rangkaian', stops: 'Hentian', connection: 'Pertukaran Putrajaya', official: 'Peta rasmi Lembah Klang', enlarge: 'Buka peta rasmi penuh (PDF)', unavailable: 'Pratonton peta tidak tersedia' },
  'zh-CN': { current: '当前线路', network: '综合路网', stops: '停靠站', connection: '布城换乘', official: '巴生谷官方轨道交通图', enlarge: '打开官方大图（PDF）', unavailable: '暂时无法加载预览' },
  'zh-TW': { current: '目前路線', network: '綜合路網', stops: '停靠站', connection: '布城轉乘', official: '巴生谷官方軌道交通圖', enlarge: '開啟官方大圖（PDF）', unavailable: '暫時無法載入預覽' },
} satisfies Record<Locale, Record<string, string>>
