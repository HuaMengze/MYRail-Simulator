import { DoorClosed, DoorOpen, Minus, Plus, SlidersHorizontal, TriangleAlert, AudioLines } from 'lucide-react'
import type { Action, Snapshot } from '../engine/simulation'
import type { RailRoute } from '../routes/model'
import { awaitingPassengerClearance } from '../gameplay/passenger'
import { GeographicMap } from './geographic-map'
import type { Locale } from '../locales/messages'
import { lineText, messages } from '../locales/messages'
import { environmentText } from '../locales/environment'
import { sessionText } from '../locales/session'
import { signalText } from '../locales/signals'
import { brakeNotches } from '../physics/controls'
import { formatClock, formatDistance } from './format'

export function DriverHud({ state, route, locale, passenger, controls, routeDetails, toggleControls, apply, horn }: {
  state: Snapshot; route: RailRoute; locale: Locale; passenger: boolean; controls: boolean
  routeDetails(): void; toggleControls(): void; apply(action: Action): void; horn(): void
}) {
  const t = messages[locale], line = lineText[locale], signal = signalText[locale]
  const first = route.stations[0], last = route.stations.at(-1)!
  const [north, south] = route.point(first.position).z <= route.point(last.position).z ? [first, last] : [last, first]
  const speed = state.speed * 3.6
  const ended = state.phase === 'complete' || state.phase === 'overrun'
  const stopped = state.phase === 'dwelling'
  const restricted = state.protection === 'intervening'
  const occupied = state.traffic?.occupyingAhead || (passenger && awaitingPassengerClearance(route, state))
  const brake = restricted || state.emergency ? brakeNotches : state.brake
  const Door = state.doors ? DoorOpen : DoorClosed
  const doorAction = state.doors ? t.doorClose : t.doorOpen
  const emergencyAction = state.emergency ? t.resetEmergency : t.emergency
  return <div className="drive-stack">
    {controls && !passenger && <section className="touch-controls" aria-label={t.controls}>
      <div role="group" aria-label={t.power}>
        <button className="glass-button" onClick={() => apply('powerDown')} aria-label={t.less + ' · ' + t.power} disabled={ended || state.emergency || restricted || state.doors}><Minus size={15} /></button>
        <span>P</span>
        <button className="glass-button" onClick={() => apply('powerUp')} aria-label={t.more + ' · ' + t.power} disabled={ended || state.emergency || restricted || state.doors}><Plus size={15} /></button>
      </div>
      <div role="group" aria-label={t.brake}>
        <button className="glass-button" onClick={() => apply('brakeDown')} aria-label={t.less + ' · ' + t.brake} disabled={ended || state.emergency}><Minus size={15} /></button>
        <span>B</span>
        <button className="glass-button" onClick={() => apply('brakeUp')} aria-label={t.more + ' · ' + t.brake} disabled={ended || state.emergency}><Plus size={15} /></button>
      </div>
      <button className="glass-button" onClick={() => apply('doors')} aria-label={doorAction} title={doorAction} disabled={ended && !state.doors}><Door size={16} /></button>
      <button className={'glass-button danger-button' + (state.emergency ? ' engaged' : '')} onClick={() => apply('emergency')} aria-label={emergencyAction} title={emergencyAction} disabled={ended}><TriangleAlert size={16} /></button>
      <button className="glass-button" onClick={horn} aria-label={sessionText[locale].horn} title={sessionText[locale].horn + ' (H)'}><AudioLines size={16} /></button>
    </section>}
    <aside className="drive-hud" aria-label={t.speed}>
      <div className="hud-top">
        <div className={'hud-speed' + (speed > state.limit + 0.5 ? ' is-fast' : '')}><strong data-testid="speed">{Math.round(speed)}</strong><small>{t.speedUnit}</small></div>
        <strong className="hud-limit" data-testid="limit" aria-label={t.limit + ' ' + state.limit + ' ' + t.speedUnit}>{state.limit}</strong>
        <div className="hud-stop">
          <small>{stopped ? line.dwell : t.next}</small><strong data-testid="station">{route.stations[state.stationIndex].name}</strong>
          <span data-testid="remaining">{stopped ? formatClock(Math.ceil(state.dwellRemaining)) : formatDistance(state.remaining, locale)}</span>
        </div>
      </div>
      <div className="hud-readings">
        <span className={'hud-signal ' + (state.signals.aspect ?? '')} title={signal.next}>
          <i aria-hidden="true" /><strong data-testid="signal-aspect">{state.signals.aspect ? signal[state.signals.aspect] : '—'}</strong>
          {state.signals.next && <span>{formatDistance(state.signals.distance, locale)}</span>}
        </span>
        <span title={signal.supervised}>{Math.floor(state.permitted)} {t.speedUnit}</span>
        {state.nextLimit !== null && !state.doors && <span title={t.upcoming}>↘ {state.nextLimit} · {formatDistance(state.limitDistance, locale)}</span>}
        {state.railGrip < .97 && <span data-testid="rail-grip">{environmentText[locale].wetRail} {Math.round(state.railGrip * 100)}%</span>}
      </div>
      {(occupied || state.signals.releaseIn !== null || state.protection !== 'normal') && <div className="hud-status" aria-live="polite">
        {state.protection === 'warning' ? signal.warning : restricted ? signal.intervention : occupied ? signal.occupied : signal.dispatch}
        {state.signals.releaseIn !== null && <span>{Math.ceil(state.signals.releaseIn)} s</span>}
        {restricted && !ended && !passenger && <button type="button" className="hud-recover" onClick={() => apply('acknowledge')}>{signal.acknowledge} · R</button>}
      </div>}
      {!passenger && <div className="hud-drive">
        <span title={t.power} data-testid="power">{state.throttle ? 'P' + state.throttle : t.coast}</span>
        <span title={t.brake} data-testid="brake">{brake ? 'B' + brake : t.released}</span>
        <span title={t.doors} data-testid="door-state">{state.doors ? t.open : t.closed}</span>
        <button className="hud-icon" onClick={toggleControls} aria-label={sessionText[locale].controls} aria-expanded={controls} title={sessionText[locale].controls}><SlidersHorizontal size={16} /></button>
      </div>}
    </aside>
    <button type="button" className="hud-route" onClick={routeDetails} aria-label={t.route} title={t.route}>
      <GeographicMap route={route} position={state.position} locale={locale} next={state.stationIndex} />
      <span className="hud-route-labels"><span>{north.name}</span><span>{south.name}</span></span>
    </button>
  </div>
}
