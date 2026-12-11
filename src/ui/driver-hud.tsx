import { AudioLines, CloudRain, DoorClosed, DoorOpen, Keyboard, Map, Minus, Plus, SlidersHorizontal, TriangleAlert } from 'lucide-react'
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

export function DriverHud({ state, route, locale, passenger, controls, wipers, routeDetails, openHelp, toggleControls, apply, horn, cycleWipers }: {
  state: Snapshot; route: RailRoute; locale: Locale; passenger: boolean; controls: boolean
  wipers: WiperMode; routeDetails(): void; openHelp(): void; toggleControls(): void; apply(action: Action, steps?: number): void
  horn(): void; cycleWipers(): void
}) {
  const t = messages[locale], signal = signalText[locale]
  const session = sessionText[locale], climate = environmentText[locale]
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
  const powerLocked = ended || state.emergency || restricted || state.doors
  const brakeLocked = ended || state.emergency || restricted
  const changeNotch = (value: number, current: number, higher: Action, lower: Action) => {
    const delta = value - current
    if (delta) apply(delta > 0 ? higher : lower, Math.abs(delta))
  }
  return <div className="drive-stack">
    {controls && !passenger && <section className="touch-controls" id="screen-drive-controls" aria-label={session.controls}>
      <div role="group" aria-label={t.power}>
        <button className="glass-button" onClick={() => apply('powerDown')} aria-label={t.less + ' · ' + t.power} title={t.less + ' · ' + t.power + ' (S / ↓)'} aria-keyshortcuts="S ArrowDown" disabled={powerLocked}><Minus size={17} /></button>
        <label className="notch-control"><span><small>{t.power}</small><b>P{state.throttle}</b></span>
          <input type="range" min="0" max={powerNotches} value={state.throttle} aria-label={t.power} aria-valuetext={'P' + state.throttle} disabled={powerLocked}
            onChange={event => changeNotch(event.currentTarget.valueAsNumber, state.throttle, 'powerUp', 'powerDown')} /></label>
        <button className="glass-button" onClick={() => apply('powerUp')} aria-label={t.more + ' · ' + t.power} title={t.more + ' · ' + t.power + ' (W / ↑)'} aria-keyshortcuts="W ArrowUp" disabled={powerLocked}><Plus size={17} /></button>
      </div>
      <div role="group" aria-label={t.brake}>
        <button className="glass-button" onClick={() => apply('brakeDown')} aria-label={t.less + ' · ' + t.brake} title={t.less + ' · ' + t.brake + ' (E)'} aria-keyshortcuts="E" disabled={ended || state.emergency}><Minus size={17} /></button>
        <label className="notch-control"><span><small>{t.brake}</small><b>B{brake}</b></span>
          <input type="range" min="0" max={brakeNotches} value={brake} aria-label={t.brake} aria-valuetext={'B' + brake} disabled={brakeLocked}
            onChange={event => changeNotch(event.currentTarget.valueAsNumber, state.brake, 'brakeUp', 'brakeDown')} /></label>
        <button className="glass-button" onClick={() => apply('brakeUp')} aria-label={t.more + ' · ' + t.brake} title={t.more + ' · ' + t.brake + ' (Q)'} aria-keyshortcuts="Q" disabled={ended || state.emergency}><Plus size={17} /></button>
      </div>
      <div className="quick-drive-actions">
        <button className="glass-button" onClick={() => apply('doors')} aria-label={doorAction} title={doorAction + ' (D)'} aria-keyshortcuts="D" disabled={ended && !state.doors}><Door size={17} /></button>
        <button className="glass-button" onClick={horn} aria-label={session.horn} title={session.horn + ' (H)'} aria-keyshortcuts="H"><AudioLines size={17} /></button>
        <button className="glass-button" onClick={cycleWipers} aria-label={climate.wipers + ' · ' + climate[wipers]} title={climate.wipers + ' · ' + climate[wipers] + ' (F)'} aria-keyshortcuts="F"><CloudRain size={17} /></button>
        <button className={'glass-button danger-button' + (state.emergency ? ' engaged' : '')} onClick={() => apply('emergency')} aria-label={emergencyAction} title={emergencyAction} aria-keyshortcuts="Space" disabled={ended}><TriangleAlert size={17} /></button>
      </div>
    </section>}
    <aside className="drive-hud" aria-label={t.speed}>
      <div className="hud-top">
        <div className={'hud-speed' + (speed > state.limit + 0.5 ? ' is-fast' : '')}><strong data-testid="speed">{Math.round(speed)}</strong><small>{t.speedUnit}</small></div>
        <strong className="hud-limit" data-testid="limit" aria-label={t.limit + ' ' + state.limit + ' ' + t.speedUnit}>{state.limit}</strong>
        <div className="hud-stop">
          <small>{stopHeading(state.phase, locale)}</small><strong data-testid="station">{route.stations[state.stationIndex].name}</strong>
          <span data-testid="remaining" title={stopped ? lineText[locale].dwell : t.distance}>{stopped ? formatClock(Math.ceil(state.dwellRemaining)) : formatDistance(state.remaining, locale)}</span>
        </div>
      </div>
      <div className="hud-readings">
        <span className={'hud-signal ' + (state.signals.aspect ?? '')} title={signal.next}>
          <i aria-hidden="true" /><strong data-testid="signal-aspect">{state.signals.aspect ? signal[state.signals.aspect] : '—'}</strong>
          {state.signals.next && <span>{formatDistance(state.signals.distance, locale)}</span>}
        </span>
        <span title={signal.supervised}>{Math.floor(state.permitted)} {t.speedUnit}</span>
        {state.nextLimit !== null && !state.doors && <span title={t.upcoming}>↘ {state.nextLimit} · {formatDistance(state.limitDistance, locale)}</span>}
        {state.railGrip < .97 && <span data-testid="rail-grip">{climate.wetRail} {Math.round(state.railGrip * 100)}%</span>}
        {state.adhesion !== 'normal' && <span className="hud-adhesion" data-testid="rail-adhesion">{climate[state.adhesion]}</span>}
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
        <span className="hud-tools">
          <button className="hud-icon keyboard-help" onClick={openHelp} aria-label={t.help} aria-haspopup="dialog" title={t.help}><Keyboard size={16} /></button>
          <button className="hud-icon" onClick={toggleControls} aria-label={session.controls} aria-expanded={controls} aria-controls={controls ? 'screen-drive-controls' : undefined} title={session.controls}><SlidersHorizontal size={16} /></button>
        </span>
      </div>}
    </aside>
    <button type="button" className="hud-route" onClick={routeDetails} aria-label={t.route} aria-haspopup="dialog" aria-keyshortcuts="M" title={t.route + ' (M)'}>
      <Map className="compact-map-icon" size={20} aria-hidden="true" />
      <GeographicMap route={route} position={state.position} locale={locale} compact activeStop={state.stationIndex} />
      <span className="hud-route-labels"><span>{north.name}</span><span>{south.name}</span></span>
    </button>
  </div>
}
