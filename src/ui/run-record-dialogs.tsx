import { HardDrive, History, Play, X } from 'lucide-react'
import { useMemo } from 'react'
import type { RefObject } from 'react'
import type { RunSlot } from '../engine/run-save'
import type { RunRecord } from '../gameplay/run-history'
import { checkpointText } from '../locales/checkpoint'
import { lineText, messages } from '../locales/messages'
import type { Locale } from '../locales/messages'
import { passengerText } from '../locales/passenger'
import { timetableText } from '../locales/timetable'
import { tutorialText } from '../locales/tutorial'
import { driveServices, findDriveRoute } from '../gameplay/drive-catalog'
import { formatClock, formatDistance } from './format'
import { RunBreakdownRows } from './run-breakdown'

export function CheckpointDialog({ checkpointRef, locale, slot, slotFeedback, ended, saveCheckpoint, resumeCheckpoint }: {
  checkpointRef: RefObject<HTMLDialogElement | null>; locale: Locale; slot: RunSlot
  slotFeedback: 'saved' | 'writeError' | null; ended: boolean
  saveCheckpoint(): void; resumeCheckpoint(): void
}) {
  const t = messages[locale], checkpoint = checkpointText[locale], training = tutorialText[locale]
  const riding = passengerText[locale], schedule = timetableText[locale]
  const saved = slot.status === 'ready' ? slot.run : null
  const savedState = useMemo(() => saved?.sim.state, [saved])
  return <dialog className="help-dialog checkpoint-dialog" ref={checkpointRef} aria-labelledby="checkpoint-title" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
    <div className="help-content">
      <div className="section-line"><div className="panel-heading"><HardDrive size={20} /><h2 id="checkpoint-title">{checkpoint.title}</h2></div>
        <button className="header-button icon-only" onClick={() => checkpointRef.current?.close()} aria-label={t.close}><X size={19} /></button></div>
      {saved && savedState ? <>
        <div className="checkpoint-card">
          <div><strong>{saved.sim.route.service}</strong><span>{saved.sim.route.stations[saved.identity.startIndex].name} → {saved.sim.route.stations.at(-1)!.name}</span>
            <span>{savedState.doors ? lineText[locale].stopped : t.next} · {saved.sim.route.stations[savedState.stationIndex].name}</span></div>
          <div><strong>{formatDistance(savedState.position, locale)}</strong>
            <span>{saved.lesson ? training.mode : saved.passenger ? riding.mode : saved.identity.diagramId ? schedule.timetable : schedule.free} · {formatClock(savedState.elapsed)}</span>
            <time dateTime={new Date(saved.savedAt).toISOString()}>{new Date(saved.savedAt).toLocaleString(locale)}</time></div>
        </div>
        {!ended && <p>{checkpoint.loadHelp}</p>}
      </> : <p role="status">{checkpoint[slot.status === 'ready' ? 'empty' : slot.status]}</p>}
      {ended && <p>{checkpoint.ended}</p>}
      {slotFeedback && <p role="status">{checkpoint[slotFeedback]}</p>}
      <div className="checkpoint-actions">
        <button className={saved ? 'header-button' : 'primary'} onClick={saveCheckpoint} disabled={ended || slot.status === 'unavailable'}>{saved || slot.status === 'invalid' ? checkpoint.replace : checkpoint.save}</button>
        {saved && <button className="primary" onClick={resumeCheckpoint}><Play size={14} />{checkpoint.resume}</button>}
      </div>
    </div>
  </dialog>
}

export function HistoryDialog({ historyRef, locale, history }: {
  historyRef: RefObject<HTMLDialogElement | null>; locale: Locale; history: readonly RunRecord[]
}) {
  const t = messages[locale], schedule = timetableText[locale], training = tutorialText[locale]
  return <dialog className="help-dialog history-dialog" ref={historyRef} aria-labelledby="history-title" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
    <div className="help-content">
      <div className="section-line"><div className="panel-heading"><History size={20} /><h2 id="history-title">{schedule.history}</h2></div><button className="header-button icon-only" onClick={() => historyRef.current?.close()} aria-label={t.close}><X size={19} /></button></div>
      {history.length === 0 ? <p>{schedule.empty}</p> : <ol className="history-runs">
        {history.map(entry => <li key={entry.id}>
          <div><strong>{driveServices[entry.service]}</strong><small>{entry.origin} → {findDriveRoute(entry.service, entry.direction)?.stations.at(-1)?.name}</small><small>{entry.lesson ? training.mode + ' · ' + training[entry.lesson] : entry.departure ?? schedule.free} · {new Date(entry.endMs).toLocaleDateString(locale)}</small>
            {entry.breakdown && <details className="history-breakdown"><summary>{schedule.breakdown}</summary>
              <dl><RunBreakdownRows breakdown={entry.breakdown} locale={locale} /></dl>
            </details>}
          </div>
          <div><strong>{entry.score === null ? schedule[entry.outcome === 'complete' ? 'completed' : entry.outcome] : entry.score + ' / 100'}</strong>
            <small>{entry.energyKWh.toFixed(1)} kWh</small>{entry.punctuality !== null && <small>{schedule.punctuality} {entry.punctuality} / 100</small>}</div>
        </li>)}
      </ol>}
    </div>
  </dialog>
}
