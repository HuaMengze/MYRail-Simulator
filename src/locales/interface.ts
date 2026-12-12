import type { Locale } from './messages'

const en = {
  newRun: 'New run', sound: 'Sound', power: 'Power', brake: 'Brake', doors: 'Doors', wiper: 'Wipers',
  emergency: 'Emergency', release: 'Release', retry: 'Retry', follow: 'Follow train', progress: 'Trip progress',
}

export const interfaceText: Record<Locale, Record<keyof typeof en, string>> = {
  en,
  ms: {
    newRun: 'Perjalanan baharu', sound: 'Bunyi', power: 'Tarikan', brake: 'Brek', doors: 'Pintu', wiper: 'Pengelap',
    emergency: 'Kecemasan', release: 'Lepaskan', retry: 'Cuba lagi', follow: 'Ikut tren', progress: 'Kemajuan perjalanan',
  },
  'zh-CN': {
    newRun: '新行程', sound: '声音', power: '牵引', brake: '制动', doors: '车门', wiper: '雨刮',
    emergency: '紧急制动', release: '缓解紧制', retry: '重试', follow: '跟随列车', progress: '行程进度',
  },
  'zh-TW': {
    newRun: '新行程', sound: '音效', power: '牽引', brake: '煞車', doors: '車門', wiper: '雨刷',
    emergency: '緊急煞車', release: '解除緊煞', retry: '重試', follow: '跟隨列車', progress: '行程進度',
  },
}
