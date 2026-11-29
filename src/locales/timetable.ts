import type { Locale } from './messages'

const en = {
  mode: 'Driving mode', free: 'Free drive', timetable: 'Timetable', working: 'Scheduled service',
  clock: 'Malaysia time', departure: 'Departure', arrival: 'Arrival', planned: 'Scheduled',
  actual: 'Actual', delta: 'Deviation', station: 'Station', event: 'Event', opensIn: 'Departure in',
  waitSchedule: 'Wait for the scheduled departure time before applying traction.',
  source: 'Published schedule', punctuality: 'Punctuality', history: 'Run history',
  empty: 'Completed and failed runs are listed here.', energy: 'Traction work', recent: 'Recent runs',
  completed: 'Completed', overrun: 'Stop missed', red: 'Red signal passed',
  serviceDay: 'Service day', weekday: 'Monday–Friday', weekend: 'Weekends and national public holidays', savedWorking: 'Saved schedule',
  opposingTraffic: 'Scheduled trains on the opposite track',
  breakdown: 'Score breakdown', stoppingScore: 'Stopping accuracy', safetyScore: 'Safety', comfortScore: 'Ride comfort', efficiencyScore: 'Energy efficiency',
}
type Copy = Record<keyof typeof en, string>
export const timetableText: Record<Locale, Copy> = {
  en,
  'zh-CN': {
    mode:'驾驶模式', free:'自由驾驶', timetable:'时刻表', working:'班次',
    clock:'马来西亚时间', departure:'发车', arrival:'到达', planned:'计划',
    actual:'实际', delta:'偏差', station:'车站', event:'事件', opensIn:'距计划发车',
    waitSchedule:'请等待计划发车时间，再施加牵引。', source:'公布时刻表',
    punctuality:'准点评分', history:'驾驶记录', empty:'完成或失败的运行会显示在这里。', energy:'牵引做功', recent:'最近的运行',
    completed:'已完成', overrun:'冲站', red:'冒进红灯',
    serviceDay:'运行日', weekday:'星期一至五', weekend:'周末及全国公共假日', savedWorking:'存档班次',
    opposingTraffic:'对向正班列车',
    breakdown:'评分明细', stoppingScore:'停车精度', safetyScore:'安全驾驶', comfortScore:'乘坐舒适度', efficiencyScore:'能源效率',
  },
  'zh-TW': {
    mode:'駕駛模式', free:'自由駕駛', timetable:'時刻表', working:'班次',
    clock:'馬來西亞時間', departure:'發車', arrival:'抵達', planned:'預定',
    actual:'實際', delta:'偏差', station:'車站', event:'事件', opensIn:'距預定發車',
    waitSchedule:'請等候預定發車時間，再施加牽引。', source:'公布的時刻表',
    punctuality:'準點評分', history:'駕駛紀錄', empty:'完成或失敗的行程會顯示於此。', energy:'牽引作功', recent:'最近的行程',
    completed:'已完成', overrun:'衝站', red:'冒進紅燈',
    serviceDay:'運行日', weekday:'星期一至五', weekend:'週末及全國公眾假期', savedWorking:'存檔班次',
    opposingTraffic:'對向正班列車',
    breakdown:'評分明細', stoppingScore:'停車精度', safetyScore:'安全駕駛', comfortScore:'乘坐舒適度', efficiencyScore:'能源效率',
  },
  ms: {
    mode:'Mod pemanduan', free:'Pandu bebas', timetable:'Jadual', working:'Perkhidmatan berjadual',
    clock:'Waktu Malaysia', departure:'Berlepas', arrival:'Tiba', planned:'Dijadualkan',
    actual:'Sebenar', delta:'Sisihan', station:'Stesen', event:'Acara', opensIn:'Masa sebelum berlepas',
    waitSchedule:'Tunggu waktu berlepas yang dijadualkan sebelum menambah daya tarikan.', source:'Jadual rasmi',
    punctuality:'Ketepatan masa', history:'Rekod perjalanan', empty:'Perjalanan yang selesai atau gagal disenaraikan di sini.', energy:'Kerja daya tarikan', recent:'Perjalanan terkini',
    completed:'Selesai', overrun:'Terlepas hentian', red:'Melepasi isyarat merah',
    serviceDay:'Hari perkhidmatan', weekday:'Isnin–Jumaat', weekend:'Hujung minggu dan cuti umum kebangsaan', savedWorking:'Jadual disimpan',
    opposingTraffic:'Tren berjadual di landasan bertentangan',
    breakdown:'Pecahan markah', stoppingScore:'Ketepatan berhenti', safetyScore:'Keselamatan', comfortScore:'Keselesaan', efficiencyScore:'Kecekapan tenaga',
  },
}
