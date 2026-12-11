import type { Locale } from './messages'

export const platformAnnouncementText: Record<Locale, string> = {
  en: 'Platform announcement', 'zh-CN': '站台广播', 'zh-TW': '月台廣播', ms: 'Pengumuman platform',
}

export const sessionText: Record<Locale, { menu: string; launch: string; resume: string; panels: string; controls: string; horn: string; cabHelp: string }> = {
  en: { menu: 'Drive menu', launch: 'Start run', resume: 'Resume', panels: 'Settings', controls: 'Screen controls', horn: 'Horn', cabHelp: 'Use touch or the mouse in the cab. Drag the left handle up for power and the right handle down for braking. Tap or click the marked buttons.' },
  'zh-CN': { menu: '驾驶菜单', launch: '开始运行', resume: '继续运行', panels: '设置', controls: '屏幕操作', horn: '鸣笛', cabHelp: '用手指或鼠标向上推驾驶室左手柄增加牵引，向下拉右手柄增加制动。可直接点按驾驶台上有标记的按钮。' },
  'zh-TW': { menu: '駕駛選單', launch: '開始運行', resume: '繼續運行', panels: '設定', controls: '螢幕操作', horn: '鳴笛', cabHelp: '用手指或滑鼠向上推駕駛室左手柄增加牽引，向下拉右手柄增加煞車。可直接點按駕駛台上有標記的按鈕。' },
  ms: { menu: 'Menu pemanduan', launch: 'Mula perjalanan', resume: 'Sambung', panels: 'Tetapan', controls: 'Kawalan skrin', horn: 'Hon', cabHelp: 'Di kabin, gunakan sentuhan atau tetikus. Seret tuil kiri ke atas untuk menambah daya tarikan dan tuil kanan ke bawah untuk menambah brek. Ketik atau klik butang berlabel.' },
}
