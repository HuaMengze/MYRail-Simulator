import { Clock3, LocateFixed, ExternalLink, Play, Route as RouteIcon, X } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import type { Snapshot } from '../engine/simulation'
import { formatServiceClock, timetableCalls } from '../gameplay/timetable'
import { timetableSourceFor } from '../gameplay/erl-timetable'
import type { TimetableDiagram } from '../gameplay/timetable'
import { lineText, messages } from '../locales/messages'
import type { Locale } from '../locales/messages'
import { timetableText } from '../locales/timetable'
import { interfaceText } from '../locales/interface'
import { routeMapText } from '../locales/route-map'
import { driveServices } from '../gameplay/drive-catalog'
import type { DriveRoute } from '../gameplay/drive-catalog'
import { formatClock, formatDistance, stopHeading } from './format'
import { GeographicMap, NetworkMap } from './geographic-map'

const officialSource = 'https://www.mymrt.com.my/projects/travel-with-mrt/'
const officialImage = 'https://www.mymrt.com.my/wp-content/uploads/2026/07/Network-Alignment-Map-2026.jpeg'
const officialPdf = 'https://www.mymrt.com.my/wp-content/uploads/2026/07/Network-Alignment-Map-2026.pdf'

function NetworkComparison({ route, position, locale }: { route: DriveRoute; position: number; locale: Locale }) {
  const [failed, setFailed] = useState(false)
  const map = routeMapText[locale]
  return <div className="map-comparison">
    <section>
      <h3>{map.network}</h3>
      <NetworkMap route={route} position={position} locale={locale} />
      <div className="map-legend">{Object.entries(driveServices).map(([id, name]) =>
        <span key={id} data-map-service={id}><i aria-hidden="true" />{name}</span>)}</div>
      <a className="osm-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
    </section>
    <section>
      <h3>{map.official}</h3>
      <a className="official-preview" href={officialPdf} target="_blank" rel="noreferrer" aria-label={map.enlarge}>
        {failed ? <span>{map.unavailable}</span> : <img src={officialImage} alt={map.official} referrerPolicy="no-referrer" onError={() => setFailed(true)} />}
      </a>
      <a className="header-button official-map-link" href={officialPdf} target="_blank" rel="noreferrer"><ExternalLink size={15} />{map.enlarge}</a>
      <a className="osm-credit" href={officialSource} target="_blank" rel="noreferrer">MRT Corp</a>
    </section>
  </div>
}

export function RouteDialog({ routeRef, open, onClose, route, state, locale, startIndex, diagram, canReplay, replay }: {
  routeRef: RefObject<HTMLDialogElement | null>; open: boolean; onClose(): void; route: DriveRoute; state: Snapshot; locale: Locale; startIndex: number
  diagram?: TimetableDiagram; canReplay: boolean; replay(): Promise<void>
}) {
  const t = messages[locale], line = lineText[locale], schedule = timetableText[locale]
  const map = routeMapText[locale]
  const [view, setView] = useState<'current' | 'network'>('current')
  const [selectedStop, setSelectedStop] = useState<number>()
  const activeStop = state.phase === 'overrun' ? undefined : state.stationIndex
  const stopList = useRef<HTMLOListElement>(null)
  useLayoutEffect(() => {
    const list = stopList.current
    const row = list?.querySelector(selectedStop === undefined ? '[aria-current="step"]' : '.selected')
    if (!open || view !== 'current' || !list || !row) return
    const viewport = list.getBoundingClientRect(), stop = row.getBoundingClientRect()
    if (stop.top < viewport.top || stop.bottom > viewport.bottom) {
      list.scrollTop += stop.top - viewport.top - (viewport.height - stop.height) / 2
    }
  }, [open, view, route, activeStop, selectedStop])
  const lastScore = state.scores.at(-1)
  return <dialog className="help-dialog route-dialog" ref={routeRef} aria-label={t.route} onClose={() => { setView('current'); setSelectedStop(undefined); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
    <div className="help-content">
      <div className="section-line"><div className="panel-heading"><RouteIcon size={20} /><h2>{t.route}</h2></div>
        <button className="header-button icon-only" onClick={() => routeRef.current?.close()} aria-label={t.close}><X size={19} /></button></div>
      <div className="map-switcher" role="group" aria-label={t.route}>
        <button type="button" aria-pressed={view === 'current'} onClick={() => setView('current')}>{map.current}</button>
        <button type="button" aria-pressed={view === 'network'} onClick={() => setView('network')}>{map.network}</button>
      </div>
      {view === 'network' ? <NetworkComparison route={route} position={state.position} locale={locale} /> : <>
      <section className="route-panel" data-map-service={route.serviceId}>
        <div className="section-line route-summary">
          <h3 className="service-name">{route.service}</h3>
          <div className="elapsed"><Clock3 size={14} /> <span>{t.elapsed}</span> <strong>{formatClock(state.elapsed)}</strong></div>
        </div>
        <div className="full-route">
          <div className="route-graphic">
            <GeographicMap route={route} position={state.position} locale={locale} activeStop={activeStop} selectedStop={selectedStop} />
            {selectedStop !== undefined && <button className="header-button follow-train" onClick={() => setSelectedStop(undefined)}><LocateFixed size={16} />{interfaceText[locale].follow}</button>}
            <a className="osm-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
          </div>
          <div className="line-detail">
            <div className="line-meta"><h3>{map.stops}</h3><span><strong>{formatDistance(route.length, locale)}</strong> · {line.stationCount(route.calls.length)}</span>
            </div>
            {!diagram && state.traffic?.scheduledOpposing && <p data-testid="opposing-count">{map.opposing}
              {' · '}<strong>{state.traffic.trains.filter(train => train.direction === -1).length}</strong></p>}
            <ol ref={stopList} className="station-list" tabIndex={0} aria-label={map.stops}>
              {route.calls.map((index, call) => {
                const station = route.stations[index]
                const previous = call > 0 ? route.stations[route.calls[call - 1]] : undefined
                const active = activeStop === index
                const status = active ? 'target' : index < startIndex ? 'bypassed' : index < state.stationIndex ? 'served' : undefined
                return <li key={station.id} className={selectedStop === index ? [status, 'selected'].filter(Boolean).join(' ') : status} aria-current={active ? 'step' : undefined}>
                <button className="locate-stop" aria-label={station.name} aria-pressed={selectedStop === index} onClick={() => setSelectedStop(selectedStop === index ? undefined : index)} />
                <span className="station-node" aria-hidden="true" />
                <div><strong>{station.name}</strong>{active && <span className="stop-status">{stopHeading(state.phase, locale)}</span>}</div>
                <small title={previous ? line.segment + ' · ' + formatDistance(station.position - previous.position, locale) : t.start}>{index === 0 ? '0 km' : formatDistance(station.position, locale)}</small>
              </li>})}
            </ol>
          </div>
        </div>
      </section>

      {diagram && state.timetable && <section className="route-panel schedule-sheet">
        <div className="section-line"><div className="panel-heading"><Clock3 size={17} /><h2>{schedule.timetable}</h2></div>
          <a className="osm-credit" href={timetableSourceFor(diagram)} target="_blank" rel="noreferrer">{schedule.source}</a></div>
        {state.traffic?.scheduledOpposing && <p data-testid="opposing-count">{map.opposing} · <strong>{state.traffic.trains.filter(train => train.direction === -1).length}</strong></p>}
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
      </>}
    </div>
  </dialog>
}
