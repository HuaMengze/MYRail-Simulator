import { useState } from 'react'
import { Play } from 'lucide-react'
import { driveRoutesFor, driveServices, findDriveRoute, isErlRoute } from '../gameplay/drive-catalog'
import type { DriveDirection, DriveService } from '../gameplay/drive-catalog'
import { findDiagram, publishedDiagrams } from '../gameplay/erl-timetable'
import type { ServiceDay } from '../gameplay/erl-timetable'
import { lineText } from '../locales/messages'
import type { Locale } from '../locales/messages'
import { passengerText } from '../locales/passenger'
import { tutorialText } from '../locales/tutorial'
import { timetableText } from '../locales/timetable'
import { sessionText } from '../locales/session'

export type RunSetupValues = {
  service: DriveService
  direction: DriveDirection
  startIndex: number
  mode: 'free' | 'scheduled' | 'tutorial' | 'passenger'
  diagramId: string | null
}

export function RunSetup({ initial, locale, launch }: { initial: RunSetupValues; locale: Locale; launch(values: RunSetupValues): void }) {
  const [draft, setDraft] = useState(initial)
  const [day, setDay] = useState<ServiceDay>(() => {
    const route = findDriveRoute(initial.service, initial.direction)
    return route && isErlRoute(route) ? findDiagram(route.serviceId, route.direction, initial.diagramId)?.day ?? 'weekday' : 'weekday'
  })
  const schedule = timetableText[locale], line = lineText[locale]
  const directions = driveRoutesFor(draft.service)
  const route = findDriveRoute(draft.service, draft.direction) ?? directions[0]
  const erl = isErlRoute(route)
  const diagrams = erl ? publishedDiagrams(route.serviceId, route.direction, day) : []
  const savedDiagram = erl ? findDiagram(route.serviceId, route.direction, draft.diagramId) : undefined
  const legacy = savedDiagram && !diagrams.includes(savedDiagram) ? savedDiagram : undefined
  const diagram = savedDiagram ?? diagrams.find(item => item.startIndex === 0) ?? diagrams[0]
  return <form className="run-setup" onSubmit={event => {
    event.preventDefault()
    const selected = draft.mode === 'scheduled' ? diagram : undefined
    launch({ ...draft, direction: route.direction, startIndex: selected ? selected.startIndex ?? route.calls[0] : draft.startIndex,
      diagramId: selected?.id ?? null })
  }}>
    <label><span>{schedule.mode}</span><select value={draft.mode} onChange={event => setDraft({ ...draft, mode: event.target.value as RunSetupValues['mode'] })}>
      <option value="free">{schedule.free}</option><option value="scheduled" disabled={!erl}>{schedule.timetable}</option><option value="tutorial">{tutorialText[locale].mode}</option><option value="passenger">{passengerText[locale].mode}</option>
    </select></label>
    {draft.mode !== 'tutorial' && <>
      <label><span>{line.service}</span><select value={draft.service} onChange={event => {
        const service = event.target.value as DriveService
        const options = driveRoutesFor(service)
        const direction = options.find(option => option.direction === draft.direction)?.direction ?? options[0].direction
        const mode = service === 'mrt-putrajaya' && draft.mode === 'scheduled' ? 'free' : draft.mode
        setDraft({ ...draft, mode, service, direction, startIndex: 0, diagramId: null })
      }}>
        {Object.entries(driveServices).map(([key, name]) => <option value={key} key={key}>{name}</option>)}
      </select></label>
      <label><span>{line.direction}</span><select value={route.direction} onChange={event => setDraft({ ...draft, direction: event.target.value as DriveDirection, startIndex: 0, diagramId: null })}>
        {directions.map(option => <option key={option.direction} value={option.direction}>{option.stations[0].name} → {option.stations.at(-1)?.name}</option>)}
      </select></label>
      {draft.mode === 'scheduled' && diagram ? <>
        {draft.service === 'transit' && <label><span>{schedule.serviceDay}</span><select value={day} onChange={event => {
          setDay(event.target.value as ServiceDay)
          setDraft({ ...draft, diagramId: null })
        }}>
          <option value="weekday">{schedule.weekday}</option><option value="weekend">{schedule.weekend}</option>
        </select></label>}
        <label><span>{schedule.working}</span><select value={diagram.id} onChange={event => setDraft({ ...draft, diagramId: event.target.value })}>
          {(legacy ? [legacy, ...diagrams] : diagrams).map(item => <option value={item.id} key={item.id}>
            {item.times[0]} → {item.times.at(-1)}{item.startIndex ? ' · ' + route.stations[item.startIndex].name : ''}{item === legacy ? ' · ' + schedule.savedWorking : ''}
          </option>)}
        </select></label>
      </> : <label><span>{line.departFrom}</span><select value={draft.startIndex} onChange={event => setDraft({ ...draft, startIndex: Number(event.target.value) })}>
        {route.calls.slice(0, -1).map(index => <option value={index} key={index}>{route.stations[index].name}</option>)}
      </select></label>}
    </>}
    <button className="primary" type="submit"><Play size={15} />{sessionText[locale].launch}</button>
  </form>
}
