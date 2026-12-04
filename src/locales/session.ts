import type { Locale } from './messages'

export const platformAnnouncementText: Record<Locale, string> = {
  en: 'Platform announcement', 'zh-CN': '站台广播', 'zh-TW': '月台廣播', ms: 'Pengumuman platform',
}

export const sessionText: Record<Locale, { menu: string; launch: string; resume: string; panels: string; controls: string; horn: string; cabMouse: string }> = {
  en: { menu: 'Drive menu', launch: 'Start run', resume: 'Resume', panels: 'Settings', controls: 'Screen controls', horn: 'Horn', cabMouse: 'In the cab, drag the left handle up for power and the right handle down for braking. Click the marked cab buttons to use them.' },
  'zh-CN': { menu: '驾驶菜单', launch: '开始运行', resume: '继续运行', panels: '设置', controls: '屏幕操作', horn: '鸣笛', cabMouse: '在驾驶室用鼠标向上推左手柄增加牵引，向下拉右手柄增加制动。可直接点击驾驶台上有标记的按钮。' },
  'zh-TW': { menu: '駕駛選單', launch: '開始運行', resume: '繼續運行', panels: '設定', controls: '螢幕操作', horn: '鳴笛', cabMouse: '在駕駛室用滑鼠向上推左手柄增加牽引，向下拉右手柄增加煞車。可直接點擊駕駛台上有標記的按鈕。' },
  ms: { menu: 'Menu pemanduan', launch: 'Mula perjalanan', resume: 'Sambung', panels: 'Tetapan', controls: 'Kawalan skrin', horn: 'Hon', cabMouse: 'Di kabin, seret tuil kiri ke atas untuk daya tarikan dan tuil kanan ke bawah untuk brek. Klik butang kabin yang berlabel.' },
}
