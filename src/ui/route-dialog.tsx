import { Clock3, Play, Route as RouteIcon, X } from 'lucide-react'
import type { CSSProperties, RefObject } from 'react'
import type { Snapshot } from '../engine/simulation'
import { formatServiceClock, timetableCalls } from '../gameplay/timetable'
import { timetableSourceFor } from '../gameplay/erl-timetable'
import type { TimetableDiagram } from '../gameplay/timetable'
import { lineText, messages } from '../locales/messages'
import type { Locale } from '../locales/messages'
import { timetableText } from '../locales/timetable'
import type { DriveRoute } from '../gameplay/drive-catalog'
import { formatClock, formatDistance } from './format'
import { GeographicMap } from './geographic-map'
import { putrajayaRoutes } from '../routes/putrajaya'
import { networkTransfer } from '../routes/network'

export function RouteDialog({ routeRef, route, state, locale, startIndex, diagram, canReplay, replay }: {
  routeRef: RefObject<HTMLDialogElement | null>; route: DriveRoute; state: Snapshot; locale: Locale; startIndex: number
  diagram?: TimetableDiagram; canReplay: boolean; replay(): Promise<void>
}) {
  const t = messages[locale], line = lineText[locale], schedule = timetableText[locale]
  const lastScore = state.scores.at(-1)
  const mrt = route.serviceId === 'mrt-putrajaya'
  return <dialog className="help-dialog route-dialog" ref={routeRef} aria-label={t.route} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
    <div className="help-content">
      <div className="section-line"><div className="panel-heading"><RouteIcon size={20} /><h2>{t.route}</h2></div>
        <button className="header-button icon-only" onClick={() => routeRef.current?.close()} aria-label={t.close}><X size={19} /></button></div>
      <section className={mrt ? 'route-panel mrt-route-preview' : 'route-panel'}>
        <div className="elapsed"><Clock3 size={14} /> <span>{t.elapsed}</span> <strong>{formatClock(state.elapsed)}</strong></div>
        <div className="full-route">
          <GeographicMap route={route} position={state.position} locale={locale} />
          <div className="line-detail">
            <div className="line-meta"><span><strong>{formatDistance(route.length, locale)}</strong> · {line.stationCount(route.stations.length)}</span>
            </div>
            {mrt && <p>{networkTransfer.mrt.name} ↔ {networkTransfer.erl.name} · KLIA Transit</p>}
            <ol className="station-list" style={{ '--station-count': route.stations.length } as CSSProperties}>
              {route.stations.map((station, index) => <li key={station.id} className={!route.calls.includes(index) ? 'bypassed' : index >= startIndex && (index < state.stationIndex || state.scores.some(score => score.stationIndex === index)) ? 'served' : index === state.stationIndex ? 'target' : ''} aria-current={index === state.stationIndex ? 'step' : undefined}>
                <span className="station-node" aria-hidden="true" />
                <strong>{station.name}</strong>
                <small title={index === 0 ? t.start : line.segment + ' · ' + formatDistance(station.position - route.stations[index - 1].position, locale)}>{!route.calls.includes(index) ? line.passThrough : index === 0 ? '0 km' : formatDistance(station.position, locale)}</small>
              </li>)}
            </ol>
            <a className="osm-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
          </div>
        </div>
      </section>

      {!mrt && <details className="route-panel mrt-route-preview">
        <summary>12 · MRT Putrajaya Line · {line.stationCount(putrajayaRoutes.southbound.stations.length)}</summary>
        <p>{networkTransfer.mrt.name} ↔ {networkTransfer.erl.name} · KLIA Transit</p>
        <GeographicMap route={putrajayaRoutes.southbound} locale={locale} />
        <ol>
          {putrajayaRoutes.southbound.stations.map(station => <li key={station.id}>{station.name}</li>)}
        </ol>
      </details>}

      {diagram && state.timetable && <section className="route-panel schedule-sheet">
        <div className="section-line"><div className="panel-heading"><Clock3 size={17} /><h2>{schedule.timetable}</h2></div>
          <a className="osm-credit" href={timetableSourceFor(diagram)} target="_blank" rel="noreferrer">{schedule.source}</a></div>
        {state.traffic?.scheduledOpposing && <p data-testid="opposing-count">{schedule.opposingTraffic} · <strong>{state.traffic.trains.filter(train => train.direction === -1).length}</strong></p>}
        <table className="schedule-table"><thead><tr><th>{schedule.station}</th><th>{schedule.event}</th><th>{schedule.planned}</th><th>{schedule.actual}</th><th>{schedule.delta}</th></tr></thead>
          <tbody>{timetableCalls(route, diagram).map(call => {
            const actual = state.timetable?.timings.find(item => item.stationIndex === call.stationIndex)
            return <tr key={call.stationIndex}><td>{route.stations[call.stationIndex].name}</td><td>{schedule[call.kind]}</td><td>{formatServiceClock(call.planned)}</td>
              <td>{actual ? formatServiceClock(actual.actual, true) : '—'}</td><td>{actual ? (actual.delay > 0 ? '+' : actual.delay < 0 ? '−' : '') + formatClock(Math.abs(actual.delay)) : '—'}</td></tr>
          })}</tbody>
        </table>
      </section>}
      {lastScore && <p>{route.stations[lastScore.stationIndex].name} · {lastScore.total}/100 · {t.precision} {lastScore.error.toFixed(1)} m</p>}
      <button className="header-button" onClick={() => void replay()} disabled={!canReplay}><Play size={15} />{line.replay}</button>
    </div>
  </dialog>
}
