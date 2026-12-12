import { AudioLines, CloudRain, DoorClosed, DoorOpen, Expand, Map, Minus, Plus, ShieldCheck, TriangleAlert } from 'lucide-react'
import { interfaceText } from '../locales/interface'
import type { CSSProperties } from 'react'
import type { Action, Snapshot } from '../engine/simulation'
import type { RailRoute } from '../routes/model'
import { awaitingPassengerClearance } from '../gameplay/passenger'
import { GeographicMap } from './geographic-map'
import type { Locale } from '../locales/messages'
import { lineText, messages } from '../locales/messages'
import { environmentText } from '../locales/environment'
import type { WiperMode } from '../environment/weather'
import { sessionText } from '../locales/session'
import { signalText } from '../locales/signals'
import { brakeNotches, powerNotches } from '../physics/controls'
import { formatClock, formatDistance, stopHeading } from './format'

export function DriverHud({ state, route, locale, passenger, controls, wipers, routeDetails, maximumSpeed, startIndex, apply, horn, cycleWipers }: {
  state: Snapshot; route: RailRoute; locale: Locale; passenger: boolean; controls: boolean
  wipers: WiperMode; routeDetails(): void; maximumSpeed?: number; startIndex: number; apply(action: Action, steps?: number): void
  horn(): void; cycleWipers(): void
}) {
  const t = messages[locale], signal = signalText[locale]
  const session = sessionText[locale], climate = environmentText[locale]
  const first = route.stations[0], last = route.stations.at(-1)!
  const [north, south] = route.point(first.position).z <= route.point(last.position).z ? [first, last] : [last, first]
  const speed = state.speed * 3.6
  const short = interfaceText[locale]
  const max = maximumSpeed ?? state.limit
  const from = route.stations[startIndex].position
  const progress = Math.max(0, Math.min(1, (state.position - from) / Math.max(route.length - from, 1)))
  const ended = state.phase === 'complete' || state.phase === 'overrun'
  const stopped = state.phase === 'dwelling'
  const restricted = state.protection === 'intervening'
  const occupied = state.traffic?.occupyingAhead || (passenger && awaitingPassengerClearance(route, state))
  const brake = restricted || state.emergency ? brakeNotches : state.brake
  const Door = state.doors ? DoorOpen : DoorClosed
  const doorAction = state.doors ? t.doorClose : t.doorOpen
  const emergencyAction = state.emergency ? t.resetEmergency : t.emergency
  const powerLocked = ended || state.emergency || restricted || state.doors
  const brakeLocked = ended || state.emergency || restricted
  const changeNotch = (value: number, current: number, higher: Action, lower: Action) => {
    const delta = value - current
    if (delta) apply(delta > 0 ? higher : lower, Math.abs(delta))
  }
  return <div className="drive-stack">
    {controls && !passenger && <section className="touch-controls" id="screen-drive-controls" aria-label={session.controls}>
      <div role="group" className="power" aria-label={t.power}>
        <button className="glass-button" onClick={() => apply('powerDown')} aria-label={t.less + ' · ' + t.power} title={t.less + ' · ' + t.power + ' (S / ↓)'} aria-keyshortcuts="S ArrowDown" disabled={powerLocked}><Minus size={17} /></button>
        <label className="notch-control"><span><small>{short.power}</small><b>P{state.throttle}</b></span>
          <input type="range" min="0" style={{ '--level': state.throttle / powerNotches * 100 + '%' } as CSSProperties} max={powerNotches} value={state.throttle} aria-label={t.power} aria-valuetext={'P' + state.throttle} disabled={powerLocked}
            onChange={event => changeNotch(event.currentTarget.valueAsNumber, state.throttle, 'powerUp', 'powerDown')} /></label>
        <button className="glass-button" onClick={() => apply('powerUp')} aria-label={t.more + ' · ' + t.power} title={t.more + ' · ' + t.power + ' (W / ↑)'} aria-keyshortcuts="W ArrowUp" disabled={powerLocked}><Plus size={17} /></button>
      </div>
      <div role="group" className="brake" aria-label={t.brake}>
        <button className="glass-button" onClick={() => apply('brakeDown')} aria-label={t.less + ' · ' + t.brake} title={t.less + ' · ' + t.brake + ' (E)'} aria-keyshortcuts="E" disabled={brakeLocked}><Minus size={17} /></button>
        <label className="notch-control"><span><small>{short.brake}</small><b>B{brake}</b></span>
          <input type="range" min="0" style={{ '--level': brake / brakeNotches * 100 + '%' } as CSSProperties} max={brakeNotches} value={brake} aria-label={t.brake} aria-valuetext={'B' + brake} disabled={brakeLocked}
            onChange={event => changeNotch(event.currentTarget.valueAsNumber, state.brake, 'brakeUp', 'brakeDown')} /></label>
        <button className="glass-button" onClick={() => apply('brakeUp')} aria-label={t.more + ' · ' + t.brake} title={t.more + ' · ' + t.brake + ' (Q)'} aria-keyshortcuts="Q" disabled={brakeLocked}><Plus size={17} /></button>
      </div>
      <div className="quick-drive-actions">
        <button className={'glass-button' + (state.doors ? ' doors-open' : '')} onClick={() => apply('doors')} aria-label={doorAction} title={doorAction + ' (D)'} aria-keyshortcuts="D" disabled={ended && !state.doors}><Door size={18} /><span>{state.doors ? t.open : short.doors}</span></button>
        <button className="glass-button" onClick={horn} aria-label={session.horn} title={session.horn + ' (H)'} aria-keyshortcuts="H"><AudioLines size={18} /><span>{session.horn}</span></button>
        <button className="glass-button" onClick={cycleWipers} aria-label={climate.wipers + ' · ' + climate[wipers]} title={climate.wipers + ' · ' + climate[wipers] + ' (F)'} aria-keyshortcuts="F"><CloudRain size={18} /><span>{short.wiper}</span><i className={'wiper-' + wipers} /></button>
        <button className={'glass-button danger-button' + (state.emergency ? ' engaged' : '')} onClick={() => apply('emergency')} aria-label={emergencyAction} title={emergencyAction} aria-keyshortcuts="Space" disabled={ended}><TriangleAlert size={18} /><span>{state.emergency ? short.release : short.emergency}</span></button>
      </div>
    </section>}
    <aside className="drive-hud" aria-label={t.speed}>
      <div className={passenger ? "hud-top ride-summary" : "hud-top"}>
        <div className={'hud-speed' + (speed > state.limit + 0.5 ? ' is-fast' : '')}>
            <svg viewBox="0 0 90 78" aria-hidden="true">
              <path className="speed-track" pathLength="100" d="M15 70 A39 39 0 1 1 75 70"/>
              <path className="speed-fill" pathLength="100" strokeDasharray={Math.min(100, 100 * speed / max) + ' 100'} d="M15 70 A39 39 0 1 1 75 70"/>
              <path className="speed-ticks" pathLength="100" strokeDasharray="1 4" d="M20 66 A32 32 0 1 1 70 66"/>
            </svg>
            <strong data-testid="speed">{Math.round(speed)}</strong><small>{t.speedUnit}</small></div>
        {!passenger && <strong className="hud-limit" title={t.limit} data-testid="limit" aria-label={t.limit + ' ' + state.limit + ' ' + t.speedUnit}>{state.limit}</strong>}
        <div className="hud-stop">
          <small>{stopHeading(state.phase, locale)}</small><strong data-testid="station">{route.stations[state.stationIndex].name}</strong>
          <span data-testid="remaining" title={stopped ? lineText[locale].dwell : t.distance}>{stopped ? formatClock(Math.ceil(state.dwellRemaining)) : formatDistance(state.remaining, locale)}</span>
        </div>
      </div>
      {!passenger && <div className="hud-readings">
        <span className={'hud-signal ' + (state.signals.aspect ?? '')} title={signal.next}>
          <i aria-hidden="true" /><strong data-testid="signal-aspect">{state.signals.aspect ? signal[state.signals.aspect] : '—'}</strong>
          {state.signals.next && <span>{formatDistance(state.signals.distance, locale)}</span>}
        </span>
        <span className="permitted" title={signal.supervised} aria-label={signal.supervised + ' ' + Math.floor(state.permitted) + ' ' + t.speedUnit}><ShieldCheck size={14} />{Math.floor(state.permitted)} {t.speedUnit}</span>
        {state.nextLimit !== null && !state.doors && <span title={t.upcoming}>{state.nextLimit < state.limit ? '↘' : '↗'} {state.nextLimit} · {formatDistance(state.limitDistance, locale)}</span>}
        {state.railGrip < .97 && <span data-testid="rail-grip">{climate.wetRail} {Math.round(state.railGrip * 100)}%</span>}
        {state.adhesion !== 'normal' && <span className="hud-adhesion" data-testid="rail-adhesion">{climate[state.adhesion]}</span>}
      </div>}
      {(occupied || state.signals.releaseIn !== null || state.protection !== 'normal') && <div className="hud-status" aria-live="polite">
        {state.protection === 'warning' ? signal.warning : restricted ? signal.intervention : occupied ? signal.occupied : signal.dispatch}
        {state.signals.releaseIn !== null && <span>{Math.ceil(state.signals.releaseIn)} s</span>}
        {restricted && !ended && !passenger && <button type="button" className="hud-recover" onClick={() => apply('acknowledge')}>{signal.acknowledge} · R</button>}
      </div>}
      {!passenger && <div className={controls ? "hud-drive has-levers" : "hud-drive"}>
        <span title={t.power} data-testid="power">{state.throttle ? 'P' + state.throttle : t.coast}</span>
        <span title={t.brake} data-testid="brake">{brake ? 'B' + brake : t.released}</span>
        <span title={t.doors} data-testid="door-state"><Door size={14} />{state.doors ? t.open : t.closed}</span>
      </div>}
      <progress aria-label={short.progress} value={progress} max={1} />
    </aside>
    <button type="button" className="hud-route" onClick={routeDetails} aria-label={t.route} aria-haspopup="dialog" aria-keyshortcuts="M" title={t.route + ' (M)'}>
      <Expand className="expand-icon" size={16} aria-hidden="true" /><Map className="compact-map-icon" size={20} aria-hidden="true" />
      <GeographicMap route={route} position={state.position} locale={locale} compact activeStop={state.stationIndex} />
      <span className="hud-route-labels"><span>{north.name}</span><span>{south.name}</span></span>
    </button>
  </div>
}
