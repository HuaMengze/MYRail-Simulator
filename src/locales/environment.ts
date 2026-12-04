import type { Locale } from './messages'

const en = {
  panel: 'Cab environment', weather: 'Weather', clear: 'Clear', overcast: 'Overcast', storm: 'Heavy rain',
  fog: 'Fog', dynamic: 'Changing weather', start: 'Start time',
  wipers: 'Wipers', auto: 'Auto', on: 'On', off: 'Off',
  wetRail: 'Wet rail', tractionLimited: 'Grip limits traction', brakeLimited: 'Grip limits braking',
}
type Copy = Record<keyof typeof en, string>
export const environmentText: Record<Locale, Copy> = {
  en,
  'zh-CN': {
    panel: '驾驶环境', weather: '天气', clear: '晴天', overcast: '阴天', storm: '暴雨',
    fog: '雾天', dynamic: '动态天气', start: '起始时间',
    wipers: '雨刮器', auto: '自动', on: '开启', off: '关闭',
    wetRail: '湿轨', tractionLimited: '牵引受附着限制', brakeLimited: '制动受附着限制',
  },
  'zh-TW': {
    panel: '駕駛環境', weather: '天氣', clear: '晴天', overcast: '陰天', storm: '暴雨',
    fog: '霧天', dynamic: '動態天氣', start: '起始時間',
    wipers: '雨刷', auto: '自動', on: '開啟', off: '關閉',
    wetRail: '濕軌', tractionLimited: '牽引受附著限制', brakeLimited: '煞車受附著限制',
  },
  ms: {
    panel: 'Persekitaran kabin', weather: 'Cuaca', clear: 'Cerah', overcast: 'Mendung', storm: 'Hujan lebat',
    fog: 'Kabus', dynamic: 'Cuaca berubah', start: 'Waktu mula',
    wipers: 'Pengelap', auto: 'Auto', on: 'Hidup', off: 'Mati',
    wetRail: 'Rel basah', tractionLimited: 'Cengkaman mengehadkan daya tarikan', brakeLimited: 'Cengkaman mengehadkan brek',
  },
}
