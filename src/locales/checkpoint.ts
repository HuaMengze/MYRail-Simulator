import type { Locale } from './messages'

const en = {
  title: 'Saved run',
  empty: 'No saved run.', invalid: 'This saved run is damaged or from an unsupported version.',
  unavailable: 'Browser storage is unavailable.', writeError: 'Could not save the run. Check your browser storage settings.',
  save: 'Save current run', replace: 'Replace saved run', resume: 'Load saved run',
  saved: 'Run saved.', next: 'Next stop', loadHelp: 'Loading replaces the current run.',
  ended: 'Only an active run can be saved.',
}
type Copy = Record<keyof typeof en, string>

export const checkpointText: Record<Locale, Copy> = {
  en,
  'zh-CN': {
    title: '驾驶存档',
    empty: '暂无存档。', invalid: '存档已损坏或来自不受支持的版本。',
    unavailable: '浏览器存储不可用。', writeError: '未能保存本次驾驶，请检查浏览器存储设置。',
    save: '保存当前驾驶', replace: '覆盖驾驶存档', resume: '读取存档',
    saved: '已保存。', next: '下一站', loadHelp: '读取会替换当前进度。',
    ended: '只能保存尚未结束的驾驶。',
  },
  'zh-TW': {
    title: '駕駛存檔',
    empty: '尚無存檔。', invalid: '存檔已損毀或來自不支援的版本。',
    unavailable: '瀏覽器儲存空間無法使用。', writeError: '無法儲存本次駕駛，請檢查瀏覽器儲存設定。',
    save: '儲存目前駕駛', replace: '覆寫駕駛存檔', resume: '讀取存檔',
    saved: '已儲存。', next: '下一站', loadHelp: '讀取會取代目前進度。',
    ended: '只能儲存尚未結束的駕駛。',
  },
  ms: {
    title: 'Perjalanan tersimpan',
    empty: 'Tiada simpanan.', invalid: 'Fail simpanan rosak atau daripada versi yang tidak disokong.',
    unavailable: 'Storan pelayar tidak tersedia.', writeError: 'Perjalanan tidak dapat disimpan. Semak tetapan storan pelayar.',
    save: 'Simpan perjalanan semasa', replace: 'Ganti perjalanan tersimpan', resume: 'Muat perjalanan tersimpan',
    saved: 'Perjalanan disimpan.', next: 'Stesen seterusnya', loadHelp: 'Memuatkan simpanan menggantikan perjalanan semasa.',
    ended: 'Hanya perjalanan yang masih aktif boleh disimpan.',
  },
}
