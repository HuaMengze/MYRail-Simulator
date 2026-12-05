import { services } from '../routes/services'
import { checkpointFlag, checkpointNumber, checkpointObject } from '../engine/checkpoint-data'
import type { ServiceId, StationId } from '../routes/services'
export type AnnouncementKind = 'welcome' | 'next' | 'approach' | 'arrival' | 'terminal'
export interface Announcement {
  id: string
  kind: AnnouncementKind
  ms: string
  en: string
  duration: number
}

const cueKinds: readonly AnnouncementKind[] = ['welcome', 'next', 'approach', 'arrival', 'terminal']

export function announcementAudioPath(id: string) {
  return 'pa/' + id + '.mp3'
}

const names: Record<StationId, [string, string]> = {
  sentral: ['KL Sentral', 'KL Sentral'],
  bandar: ['Bandar Tasik Selatan', 'Bandar Tasik Selatan'],
  putrajaya: ['Putrajaya dan Cyberjaya', 'Putrajaya and Cyberjaya'],
  salak: ['Salak Tinggi', 'Salak Tinggi'],
  terminal1: ['KLIA Terminal Satu', 'KLIA Terminal One'],
  terminal2: ['KLIA Terminal Dua', 'KLIA Terminal Two'],
}

const transfers: Partial<Record<StationId, [string, string]>> = {
  bandar: ['Pertukaran ke KTM Komuter, LRT dan Terminal Bersepadu Selatan.', 'Change here for KTM Komuter, the LRT and Terminal Bersepadu Selatan.'],
  putrajaya: ['Pertukaran ke MRT Laluan Putrajaya.', 'Change here for the MRT Putrajaya Line.'],
  terminal1: ['Sila pastikan terminal yang tertera pada tiket penerbangan anda.', 'Please check the terminal shown on your flight ticket.'],
}
const putrajayaMrtTransfer: [string, string] = [
  'Untuk ke KLIA, tukar ke KLIA Transit.',
  'For the airport, change to KLIA Transit.',
]

type CueService = ServiceId | 'mrt-putrajaya'
type CueStation = { id: string; position: number; name?: string }

export function announcement(kind: AnnouncementKind, station: string, service: CueService = 'transit', stationName?: string): Announcement {
  const mrt = service === 'mrt-putrajaya'
  const atPutrajayaInterchange = mrt && station === 'mrt-py-35'
  const serviceName = mrt ? 'MRT Putrajaya Line' : services[service].name
  const [ms, en] = mrt ? [stationName, stationName] : names[station as StationId]
  let phrases: [string, string]
  switch (kind) {
    case 'welcome':
      phrases = [
        'Selamat datang ke ' + (mrt ? 'MRT Laluan Putrajaya' : serviceName) + '. Tren ini menuju ke ' + ms + '.',
        'Welcome aboard ' + serviceName + '. This train is bound for ' + en + '.',
      ]
      break
    case 'next':
      phrases = ['Stesen seterusnya, ' + ms + '.', 'Next station, ' + en + '.']
      break
    case 'approach': {
      const connection = mrt
        ? atPutrajayaInterchange ? ['Pertukaran ke KLIA Transit.', 'Change here for KLIA Transit.'] : undefined
        : transfers[station as StationId]
      phrases = ['Kita akan tiba di ' + ms + '.', 'We are approaching ' + en + '.']
      if (connection) phrases = [phrases[0] + ' ' + connection[0], phrases[1] + ' ' + connection[1]]
      break
    }
    case 'arrival':
      phrases = [
        'Kita telah tiba di ' + ms + '. Sila berhati-hati ketika melangkah keluar.',
        'We have arrived at ' + en + '. Please mind the gap as you leave the train.',
      ]
      break
    case 'terminal':
      if (atPutrajayaInterchange) {
        phrases = [
          ms + ', stesen terakhir. ' + putrajayaMrtTransfer[0] + ' Sila bawa semua barang anda.',
          en + ', the final stop. ' + putrajayaMrtTransfer[1] + ' Please take all your belongings.',
        ]
        break
      }
      phrases = [
        ms + ', stesen terakhir. Sila bawa semua barang anda. Terima kasih kerana menaiki ' + (mrt ? 'MRT Laluan Putrajaya' : serviceName) + '.',
        en + ', the final stop. Please take all your belongings. Thank you for travelling with ' + serviceName + '.',
      ]
  }
  const variant = service === 'express' && (kind === 'welcome' || kind === 'terminal') ? 'express-' : ''
  return { id: variant + kind + '-' + station, kind, ms: phrases[0], en: phrases[1],
    duration: Math.max(6500, 2600 + (phrases[0].length + phrases[1].length) * 83) }
}

export function announcementFromId(id: unknown, service: CueService, stations?: readonly CueStation[]): Announcement {
  if (typeof id === 'string') {
    for (const kind of cueKinds) {
      for (const station of service === 'mrt-putrajaya' ? stations ?? [] : Object.keys(names).map(id => ({ id, name: undefined }))) {
        const cue = announcement(kind, station.id, service, station.name)
        if (cue.id === id) return cue
      }
    }
  }
  throw new Error('Invalid announcement')
}

export interface AnnouncementState {
  position: number
  speed: number
  remaining: number
  stationIndex: number
  doors: boolean
  phase: string
}

export class AnnouncementCues {
  private index = -1
  private nextPlayed = false
  private approachPlayed = false
  private doorPlayed = false
  private started = false
  private departurePosition: number

  constructor(private stations: readonly CueStation[], startIndex = 0, private service: CueService = 'transit') {
    this.departurePosition = stations[startIndex].position
  }

  checkpoint() {
    const { index, nextPlayed, approachPlayed, doorPlayed, started, departurePosition } = this
    return { index, nextPlayed, approachPlayed, doorPlayed, started, departurePosition }
  }

  restore(value: unknown, allowedIndexes: readonly number[], currentIndex: number) {
    const save = checkpointObject(value)
    const index = checkpointNumber(save.index, [-1, currentIndex, true])
    const nextPlayed = checkpointFlag(save.nextPlayed), approachPlayed = checkpointFlag(save.approachPlayed)
    const doorPlayed = checkpointFlag(save.doorPlayed), started = checkpointFlag(save.started)
    const departurePosition = checkpointNumber(save.departurePosition, [0, this.stations[currentIndex].position])
    const activeCall = allowedIndexes.indexOf(index)
    const currentCall = allowedIndexes.indexOf(currentIndex)
    const departureIndex = allowedIndexes[Math.max(0, activeCall - 1)]
    if ((index !== -1 && (activeCall < 1 || activeCall < currentCall - 1))
      || (index === -1 && (started || doorPlayed || nextPlayed || approachPlayed))
      || (nextPlayed && !started) || (approachPlayed && !nextPlayed)
      || departurePosition !== this.stations[departureIndex].position) throw new Error('Invalid announcement progress')
    Object.assign(this, { index, nextPlayed, approachPlayed, doorPlayed, started, departurePosition })
  }

  cue(state: AnnouncementState): Announcement | undefined {
    const station = this.stations[state.stationIndex]
    if (this.index !== state.stationIndex) {
      if (this.index >= 0) this.departurePosition = this.stations[this.index].position
      this.index = state.stationIndex
      this.nextPlayed = false
      this.approachPlayed = false
      this.doorPlayed = false
    }
    if (state.doors && !this.doorPlayed) {
      this.doorPlayed = true
      return announcement(state.phase === 'complete' ? 'terminal' : 'arrival', station.id, this.service, station.name)
    }
    if (state.phase === 'overrun' || state.phase === 'complete' || state.doors) return
    if (state.speed > 0.5 && !this.started) {
      this.started = true
      const terminus = this.stations.at(-1)!
      return announcement('welcome', terminus.id, this.service, terminus.name)
    }
    if (!this.started) return
    if (!this.nextPlayed && state.position - this.departurePosition > 110) {
      this.nextPlayed = true
      return announcement('next', station.id, this.service, station.name)
    }
    const legDistance = station.position - this.departurePosition
    const approachDistance = this.service === 'mrt-putrajaya' ? Math.min(450, legDistance * .45) : 900
    if (!this.approachPlayed && this.nextPlayed && state.remaining <= approachDistance && state.remaining >= 0) {
      this.approachPlayed = true
      return announcement('approach', station.id, this.service, station.name)
    }
  }
}
