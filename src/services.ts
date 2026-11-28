export const services = {
  transit: { name: 'KLIA Transit', id: 'ERL 7', stopIds: ['sentral', 'bandar', 'putrajaya', 'salak', 'terminal1', 'terminal2'] },
  express: { name: 'KLIA Ekspres', id: 'ERL 6', stopIds: ['sentral', 'terminal1', 'terminal2'] },
} as const
export type ServiceId = keyof typeof services
export type StationId = typeof services.transit.stopIds[number]

