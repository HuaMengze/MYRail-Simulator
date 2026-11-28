import type { Locale } from '../locales/messages'

const copy = {
  en: ['Frame benchmark', 'Hold 72 km/h or above at 1× for 23 seconds.'],
  ms: ['Penanda aras bingkai', 'Kekalkan kelajuan sekurang-kurangnya 72 km/j pada 1× selama 23 saat.'],
  'zh-CN': ['帧时间测试', '保持 1×，以至少 72 km/h 连续运行 23 秒。'],
  'zh-TW': ['畫格時間測試', '維持 1×，以至少 72 km/h 連續行駛 23 秒。'],
} satisfies Record<Locale, readonly [string, string]>

export function BenchmarkPanel({ locale, report }: { locale: Locale; report: string | null }) {
  const [title, waiting] = copy[locale]
  return <aside className="frame-benchmark" aria-label={title}>
    <strong>{title}</strong>
    {report ? <pre data-testid="frame-benchmark-result">{report}</pre> : <div>{waiting}</div>}
  </aside>
}
