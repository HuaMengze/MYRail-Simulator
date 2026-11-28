import type { Locale } from './messages'

const en = {
  title: 'Saved run', pause: 'The simulation is paused while this panel is open.',
  empty: 'No run has been saved in this browser.', invalid: 'This saved run is damaged or from an unsupported version.',
  unavailable: 'Browser storage is unavailable.', writeError: 'Could not save the run. Check your browser storage settings.',
  save: 'Save current run', replace: 'Replace saved run', resume: 'Load saved run',
  saved: 'Run saved in this browser.', next: 'Next stop', loadHelp: 'Loading replaces the run currently on screen.',
  ended: 'Only an active run can be saved.',
}
type Copy = Record<keyof typeof en, string>

export const checkpointText: Record<Locale, Copy> = {
  en,
  'zh-CN': {
    title: '驾驶存档', pause: '此窗口打开时，模拟暂停。',
    empty: '此浏览器中还没有驾驶存档。', invalid: '存档已损坏或来自不受支持的版本。',
    unavailable: '浏览器存储不可用。', writeError: '未能保存本次驾驶，请检查浏览器存储设置。',
    save: '保存当前驾驶', replace: '覆盖驾驶存档', resume: '读取存档',
    saved: '本次驾驶已保存到此浏览器。', next: '下一站', loadHelp: '读取存档会替换当前画面中的驾驶进度。',
    ended: '只能保存尚未结束的驾驶。',
  },
  'zh-TW': {
    title: '駕駛存檔', pause: '此視窗開啟時，模擬會暫停。',
    empty: '此瀏覽器中還沒有駕駛存檔。', invalid: '存檔已損毀或來自不支援的版本。',
    unavailable: '瀏覽器儲存空間無法使用。', writeError: '無法儲存本次駕駛，請檢查瀏覽器儲存設定。',
    save: '儲存目前駕駛', replace: '覆寫駕駛存檔', resume: '讀取存檔',
    saved: '本次駕駛已儲存到此瀏覽器。', next: '下一站', loadHelp: '讀取存檔會取代目前畫面中的駕駛進度。',
    ended: '只能儲存尚未結束的駕駛。',
  },
  ms: {
    title: 'Perjalanan tersimpan', pause: 'Simulasi dijeda semasa panel ini dibuka.',
    empty: 'Tiada perjalanan disimpan dalam pelayar ini.', invalid: 'Fail simpanan rosak atau daripada versi yang tidak disokong.',
    unavailable: 'Storan pelayar tidak tersedia.', writeError: 'Perjalanan tidak dapat disimpan. Semak tetapan storan pelayar.',
    save: 'Simpan perjalanan semasa', replace: 'Ganti perjalanan tersimpan', resume: 'Muat perjalanan tersimpan',
    saved: 'Perjalanan telah disimpan dalam pelayar ini.', next: 'Stesen seterusnya', loadHelp: 'Memuatkan simpanan akan menggantikan perjalanan semasa.',
    ended: 'Hanya perjalanan yang masih aktif boleh disimpan.',
  },
}
