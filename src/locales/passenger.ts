import type { Locale } from './messages'

const en = {
  mode: 'Passenger ride', passenger: 'Passenger coach', leftSeat: 'Left window', aisleSeat: 'Aisle', rightSeat: 'Right window',
  changeSeat: 'Change seat', automatic: 'Automatic driver', running: 'The driver follows signals, stops at stations and operates the doors.',
  speed: 'Playback speed', complete: 'Ride complete', failed: 'Ride interrupted', coach: 'Coach', transfer: 'Transfer to',
}
type Copy = Record<keyof typeof en, string>
export const passengerText: Record<Locale, Copy> = {
  en,
  'zh-CN': {
    mode: '乘客观光', passenger: '客厢视角', leftSeat: '左侧窗座', aisleSeat: '过道', rightSeat: '右侧窗座',
    changeSeat: '更换座位', automatic: '自动司机', running: '司机按信号行车，负责停站及车门操作。',
    speed: '观光倍速', complete: '观光行程结束', failed: '观光行程中断', coach: '车厢', transfer: '换乘',
  },
  'zh-TW': {
    mode: '乘客觀光', passenger: '客廂視角', leftSeat: '左側窗座', aisleSeat: '走道', rightSeat: '右側窗座',
    changeSeat: '更換座位', automatic: '自動司機', running: '司機按號誌行車，負責停站及車門操作。',
    speed: '觀光倍速', complete: '觀光行程結束', failed: '觀光行程中斷', coach: '車廂', transfer: '轉乘',
  },
  ms: {
    mode: 'Perjalanan penumpang', passenger: 'Koc penumpang', leftSeat: 'Tingkap kiri', aisleSeat: 'Lorong', rightSeat: 'Tingkap kanan',
    changeSeat: 'Tukar tempat duduk', automatic: 'Pemandu automatik', running: 'Pemandu mematuhi isyarat, berhenti di stesen dan mengendalikan pintu.',
    speed: 'Kelajuan main balik', complete: 'Perjalanan selesai', failed: 'Perjalanan terganggu', coach: 'Koc', transfer: 'Tukar ke',
  },
}
