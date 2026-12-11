import type { Locale } from './messages'

const en = {
  title: 'Photo mode', close: 'Return to ride', capture: 'Download PNG', clean: 'Hide controls', show: 'Show controls',
  view: 'Photo camera', hint: 'Drag to look · WASD move · Q/E height · Scroll zoom',
  touchHint: 'Drag to look. Use the on-screen buttons to move and zoom.',
  forward: 'Move forward', back: 'Move back', left: 'Move left', right: 'Move right', rise: 'Rise', sink: 'Descend',
  wider: 'Wider lens', tighter: 'Narrower lens', failed: 'The image could not be saved.',
}
type Copy = Record<keyof typeof en, string>
export const photoText: Record<Locale, Copy> = {
  en,
  'zh-CN': {
    title: '自由摄影', close: '返回行车', capture: '下载 PNG', clean: '隐藏控件', show: '显示控件',
    view: '摄影镜头', hint: '拖动转向 · WASD 移动 · Q/E 升降 · 滚轮变焦',
    touchHint: '拖动调整取景，用屏幕按钮移动、升降和变焦。',
    forward: '向前移动', back: '向后移动', left: '向左移动', right: '向右移动', rise: '升高', sink: '降低',
    wider: '增大视角', tighter: '缩小视角', failed: '未能保存图片。',
  },
  'zh-TW': {
    title: '自由攝影', close: '返回行車', capture: '下載 PNG', clean: '隱藏控制項', show: '顯示控制項',
    view: '攝影鏡頭', hint: '拖曳轉向 · WASD 移動 · Q/E 升降 · 滾輪變焦',
    touchHint: '拖曳調整取景，用螢幕按鈕移動、升降和變焦。',
    forward: '向前移動', back: '向後移動', left: '向左移動', right: '向右移動', rise: '升高', sink: '降低',
    wider: '增大視角', tighter: '縮小視角', failed: '無法儲存圖片。',
  },
  ms: {
    title: 'Mod foto', close: 'Kembali ke perjalanan', capture: 'Muat turun PNG', clean: 'Sembunyikan kawalan', show: 'Tunjukkan kawalan',
    view: 'Kamera foto', hint: 'Seret untuk menukar pandangan · WASD untuk bergerak · Q/E untuk naik atau turun · Tatal untuk zum',
    touchHint: 'Seret untuk menukar pandangan. Gunakan butang pada skrin untuk bergerak dan zum.',
    forward: 'Bergerak ke hadapan', back: 'Bergerak ke belakang', left: 'Bergerak ke kiri', right: 'Bergerak ke kanan', rise: 'Naik', sink: 'Turun',
    wider: 'Lebarkan sudut', tighter: 'Sempitkan sudut', failed: 'Imej tidak dapat disimpan.',
  },
}
