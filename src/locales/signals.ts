import type { Locale } from './messages'

const en = {
  next: 'Next signal', clear: 'Clear', caution: 'Caution', danger: 'Stop',
  occupied: 'Train ahead occupying block', dispatch: 'Dispatch hold', supervised: 'Supervised speed', intervention: 'Automatic brake applied', warning: 'Reduce speed',
  acknowledge: 'Acknowledge', signalHold: 'Stop short of the red signal and wait for clearance.',
  protectionWait: 'Acknowledge once within the supervised speed and clear to proceed.',
  protectionReset: 'Automatic braking released. Select traction to continue.',
  signalPassed: 'Red signal passed', signalFailed: 'Emergency braking applied after passing a red signal.',
}
type SignalCopy = Record<keyof typeof en, string>
export const signalText: Record<Locale, SignalCopy> = {
  en,
  'zh-CN': {
    next:'前方信号', clear:'通行', caution:'注意', danger:'停车',
    occupied:'前车占用区间', dispatch:'出站等待', supervised:'监控速度', intervention:'自动制动已施加', warning:'请减速', acknowledge:'确认并缓解',
    signalHold:'请在红灯前停车，等待信号开放。', protectionWait:'速度符合监控要求且信号允许通行时，可确认缓解。',
    protectionReset:'自动制动已缓解。重新施加牵引可继续运行。', signalPassed:'冒进红灯', signalFailed:'列车越过红灯，已施加紧急制动。',
  },
  'zh-TW': {
    next:'前方號誌', clear:'通行', caution:'注意', danger:'停車',
    occupied:'前車佔用區間', dispatch:'出站等待', supervised:'監控速度', intervention:'已施加自動煞車', warning:'請減速', acknowledge:'確認並緩解',
    signalHold:'請在紅燈前停車，等待號誌開放。', protectionWait:'速度符合監控要求且號誌允許通行時，可確認緩解。',
    protectionReset:'已緩解自動煞車。重新施加牽引可繼續行駛。', signalPassed:'冒進紅燈', signalFailed:'列車越過紅燈，已施加緊急煞車。',
  },
  ms: {
    next:'Isyarat di hadapan', clear:'Laluan bebas', caution:'Berwaspada', danger:'Berhenti',
    occupied:'Blok di hadapan masih diduduki tren', dispatch:'Menunggu pelepasan', supervised:'Had laju dipantau', intervention:'Brek automatik diaktifkan', warning:'Kurangkan kelajuan', acknowledge:'Sahkan',
    signalHold:'Berhenti sebelum isyarat merah dan tunggu kebenaran.', protectionWait:'Sahkan selepas kelajuan selamat dan laluan dibenarkan.',
    protectionReset:'Brek automatik dilepaskan. Tambah daya tarikan untuk meneruskan perjalanan.',
    signalPassed:'Tren melepasi isyarat merah', signalFailed:'Brek kecemasan digunakan selepas tren melepasi isyarat merah.',
  },
}
