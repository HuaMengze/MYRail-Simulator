import type { Direction } from '../routes/erl'
import type { ServiceId } from '../routes/services'
import type { LessonOutcome } from './tutorial'
import type { RunBreakdown } from './run-assessment'

export interface RunRecord {
  id: string
  endMs: number
  service: ServiceId
  direction: Direction
  origin: string
  diagram: string | null
  departure: string | null
  outcome: 'complete' | 'overrun' | 'red'
  score: number | null
  punctuality: number | null
  energyKWh: number
  lesson?: LessonOutcome
  breakdown?: RunBreakdown
}
type Store = Pick<Storage, 'getItem' | 'setItem'>
const key = 'myrail-run-history-v1'
const maxRuns = 24

function isRunRecord(value: unknown): value is RunRecord {
  if (typeof value !== 'object' || value === null) return false
  const run = value as Partial<RunRecord>
  const validScore = (score: unknown) => score === null || typeof score === 'number' && Number.isFinite(score) && score >= 0 && score <= 100
  const part = run.breakdown
  const validPart = (score: unknown) => typeof score === 'number' && Number.isInteger(score) && validScore(score)
  return typeof run.id === 'string' && typeof run.endMs === 'number' && Number.isFinite(run.endMs) && Math.abs(run.endMs) <= 8.64e15
    && (run.service === 'express' || run.service === 'transit') && (run.direction === 'airport' || run.direction === 'city')
    && typeof run.origin === 'string' && (run.diagram === null || typeof run.diagram === 'string') && (run.departure === null || typeof run.departure === 'string' && /^\d{2}:\d{2}$/.test(run.departure))
    && (run.outcome === 'complete' || run.outcome === 'overrun' || run.outcome === 'red')
    && (run.lesson === undefined || run.lesson === 'incomplete' || (run.lesson === 'passed' && run.outcome === 'complete'))
    && validScore(run.score) && validScore(run.punctuality)
    && (part === undefined || (run.outcome === 'complete' && typeof part === 'object' && part !== null && validPart(part.precision)
      && validPart(part.safety) && validPart(part.comfort) && (part.efficiency === null || validPart(part.efficiency))))
    && typeof run.energyKWh === 'number' && Number.isFinite(run.energyKWh) && run.energyKWh >= 0
}

export function readRuns(storage: Store) {
  try {
    const entries: unknown = JSON.parse(storage.getItem(key) ?? '[]')
    return Array.isArray(entries) ? entries.filter(isRunRecord).slice(0, maxRuns) : []
  } catch { return [] }
}

export function storeRun(storage: Store, run: RunRecord, memory: readonly RunRecord[] = []) {
  const byId = new Map([...memory, ...readRuns(storage)].map(entry => [entry.id, entry]))
  byId.delete(run.id)
  const entries = [run, ...byId.values()].sort((a, b) => b.endMs - a.endMs).slice(0, maxRuns)
  try { storage.setItem(key, JSON.stringify(entries)) } catch { /* storage is optional */ }
  return entries
}
