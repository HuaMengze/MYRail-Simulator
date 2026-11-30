import type { Locale } from '../locales/messages'

const copy = {
  en: ['Frame benchmark', 'Hold 72 km/h or above at 1× for 23 seconds.', 'Drive or ride to the terminus to see the journey report.'],
  ms: ['Penanda aras bingkai', 'Kekalkan kelajuan sekurang-kurangnya 72 km/j pada 1× selama 23 saat.', 'Pandu atau naik tren ke stesen akhir untuk melihat laporan perjalanan.'],
  'zh-CN': ['帧时间测试', '保持 1×，以至少 72 km/h 连续运行 23 秒。', '驾驶或乘车至终点以查看行程报告。'],
  'zh-TW': ['畫格時間測試', '維持 1×，以至少 72 km/h 連續行駛 23 秒。', '駕駛或乘車至終點以查看行程報告。'],
} satisfies Record<Locale, readonly [string, string, string]>

export function BenchmarkPanel({ locale, report, journey }: { locale: Locale; report: string | null; journey: boolean }) {
  const [title, cruiseHint, journeyHint] = copy[locale]
  return <aside className="frame-benchmark" aria-label={title}>
    <strong>{title}</strong>
    {report ? <pre tabIndex={0} data-testid="frame-benchmark-result">{report}</pre> : <div>{journey ? journeyHint : cruiseHint}</div>}
  </aside>
}
