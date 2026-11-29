import type { RunBreakdown } from '../gameplay/run-assessment'
import type { Locale } from '../locales/messages'
import { timetableText } from '../locales/timetable'

export function RunBreakdownRows({ breakdown, locale }: { breakdown: RunBreakdown; locale: Locale }) {
  const copy = timetableText[locale]
  return <>
    <div><dt>{copy.stoppingScore}</dt><dd>{breakdown.precision} / 100</dd></div>
    <div><dt>{copy.safetyScore}</dt><dd>{breakdown.safety} / 100</dd></div>
    <div><dt>{copy.comfortScore}</dt><dd>{breakdown.comfort} / 100</dd></div>
    {breakdown.efficiency !== null && <div><dt>{copy.efficiencyScore}</dt><dd>{breakdown.efficiency} / 100</dd></div>}
  </>
}
