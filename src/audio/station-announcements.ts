import type { RailRoute, Station } from '../routes/model'

function platformArrival(id: string, name: string, ms: string, en = ms) {
  return {
    id,
    ms: 'Perhatian. Tren ' + name + ' ke ' + ms + ' akan tiba. Sila berdiri di belakang garisan kuning.',
    en: 'Attention please. The ' + name + ' service to ' + en + ' is approaching. Please stand behind the yellow line.',
  }
}

export const platformAnnouncements = {
  transit: {
    airport: platformArrival('platform-transit-airport', 'KLIA Transit', 'KLIA Terminal Dua', 'KLIA Terminal Two'),
    city: platformArrival('platform-transit-city', 'KLIA Transit', 'KL Sentral'),
  },
  express: {
    airport: platformArrival('platform-express-airport', 'KLIA Ekspres', 'KLIA Terminal Dua', 'KLIA Terminal Two'),
    city: platformArrival('platform-express-city', 'KLIA Ekspres', 'KL Sentral'),
  },
}

export const mrtPlatformAnnouncements = {
  southbound: platformArrival('platform-mrt-southbound', 'MRT', 'Putrajaya Sentral'),
  northbound: platformArrival('platform-mrt-northbound', 'MRT', 'Kwasa Damansara'),
}

export const terminatingPlatformAnnouncement = {
  id: 'platform-terminus',
  ms: 'Perhatian. Perkhidmatan tren ini tamat di sini. Sila beri laluan kepada penumpang yang turun.',
  en: 'Attention please. This train terminates here. Please allow passengers to leave the train.',
}

export function stationSpeakerPosition(station: Station) {
  return station.position - Math.min(32, station.platformLength / 4)
}

export function platformApproachCue(route: RailRoute, stationIndex: number, remaining: number, speed: number) {
  if (remaining > 155 || remaining < -12 || speed > 26 || !route.calls.includes(stationIndex)) return
  const isTerminal = stationIndex === route.calls.at(-1)
  if (route.serviceId === 'mrt-putrajaya' && (route.direction === 'northbound' || route.direction === 'southbound')) {
    return isTerminal ? terminatingPlatformAnnouncement : mrtPlatformAnnouncements[route.direction]
  }
  if ((route.serviceId !== 'transit' && route.serviceId !== 'express') || (route.direction !== 'airport' && route.direction !== 'city')) return
  return isTerminal ? terminatingPlatformAnnouncement : platformAnnouncements[route.serviceId][route.direction]
}
