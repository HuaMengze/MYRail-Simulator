import { checkpointList, checkpointNumber, checkpointObject } from '../engine/checkpoint-data'

export type SignalAspect = 'clear' | 'caution' | 'danger'
export interface Signal {
  readonly id: number
  readonly position: number
  readonly departureFrom?: number
  readonly terminal?: boolean
}
export interface SignalStatus {
  readonly next: Signal | null
  readonly aspect: SignalAspect | null
  readonly distance: number
  readonly releaseIn: number | null
  readonly restrictive: readonly number[]
}

export function buildSignalPlan(stations: readonly { position: number }[], length: number): Signal[] {
  const sites: Omit<Signal, 'id'>[] = stations.slice(0, -1).map((station, index) => ({
    position: station.position + 85, departureFrom: index,
  }))
  for (let position = 960; position < length - 750; position += 1650) {
    if (sites.every(site => Math.abs(site.position - position) > 180)) sites.push({ position })
  }
  sites.push({ position: length - 405 }, { position: length + 52, terminal: true })
  return sites.sort((a, b) => a.position - b.position).map((site, id) => ({ ...site, id }))
}

export function aspectAt(signals: readonly Signal[], index: number, restrictive: readonly number[]): SignalAspect {
  if (signals[index]?.terminal || restrictive.includes(index)) return 'danger'
  const following = index + 1
  return signals[following]?.terminal || restrictive.includes(following) ? 'caution' : 'clear'
}

export class BlockSignalling {
  private occupied = new Set<number>()
  private trafficBlocks: readonly number[] = []
  private departure?: { signal: number; releaseAt: number }

  constructor(private signals: readonly Signal[]) {}

  holdDeparture(station: number, releaseAt: number) {
    const signal = this.signals.find(signal => signal.departureFrom === station)
    this.departure = signal ? { signal: signal.id, releaseAt } : undefined
  }

  setBlockOccupied(signal: number, occupied: boolean) {
    if (!Number.isInteger(signal) || !this.signals[signal] || this.signals[signal].terminal) throw new RangeError('Invalid block boundary')
    if (occupied) this.occupied.add(signal)
    else this.occupied.delete(signal)
  }

  setTrafficBlocks(blocks: readonly number[]) { this.trafficBlocks = blocks }

  checkpoint() { return { occupied: [...this.occupied], departure: this.departure ? { ...this.departure } : null } }

  restore(value: unknown, clock: number) {
    const data = checkpointObject(value)
    const occupied = checkpointList(data.occupied, this.signals.length).map(id => checkpointNumber(id, [0, this.signals.length - 1, true]))
    if (new Set(occupied).size !== occupied.length || occupied.some(id => this.signals[id].terminal)) throw new Error('Invalid occupied blocks')
    let departure: typeof this.departure
    if (data.departure !== null) {
      const hold = checkpointObject(data.departure)
      const signal = checkpointNumber(hold.signal, [0, this.signals.length - 1, true])
      if (this.signals[signal].departureFrom === undefined) throw new Error('Invalid departure signal')
      departure = { signal, releaseAt: checkpointNumber(hold.releaseAt, [0, clock + 20]) }
    }
    this.occupied = new Set(occupied)
    this.departure = departure
  }

  read(position: number, clock: number): SignalStatus {
    const held = this.departure && clock < this.departure.releaseAt ? this.departure : undefined
    const restrictive = [...this.trafficBlocks, ...Array.from(this.occupied).filter(id => !this.trafficBlocks.includes(id))]
    if (held && !restrictive.includes(held.signal)) restrictive.push(held.signal)
    const index = this.signals.findIndex(signal => signal.position >= position)
    const next = this.signals[index] ?? null
    return {
      next, restrictive,
      aspect: next ? aspectAt(this.signals, next.id, restrictive) : null,
      distance: next ? next.position - position : 0,
      releaseIn: next && held?.signal === next.id && !this.occupied.has(next.id) && !this.trafficBlocks.includes(next.id) ? held.releaseAt - clock : null,
    }
  }

  dangerPosition(status: SignalStatus): number {
    if (!status.next) return Infinity
    if (status.aspect === 'danger') return status.next.position
    if (status.aspect === 'caution') return this.signals[status.next.id + 1].position
    return Infinity
  }
}
