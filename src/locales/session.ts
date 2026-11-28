import type { Locale } from './messages'

export const sessionText: Record<Locale, { menu: string; launch: string; resume: string; panels: string; controls: string; horn: string }> = {
  en: { menu: 'Drive menu', launch: 'Start run', resume: 'Resume', panels: 'Settings', controls: 'Screen controls', horn: 'Horn' },
  'zh-CN': { menu: '驾驶菜单', launch: '开始运行', resume: '继续运行', panels: '设置', controls: '屏幕操作', horn: '鸣笛' },
  'zh-TW': { menu: '駕駛選單', launch: '開始運行', resume: '繼續運行', panels: '設定', controls: '螢幕操作', horn: '鳴笛' },
  ms: { menu: 'Menu pemanduan', launch: 'Mula perjalanan', resume: 'Sambung', panels: 'Tetapan', controls: 'Kawalan skrin', horn: 'Hon' },
}
