import { useState } from 'react'
import { Play } from 'lucide-react'
import { serviceRoutes } from '../routes/erl'
import type { Direction } from '../routes/erl'
import { services } from '../routes/services'
import type { ServiceId } from '../routes/services'
import { findDiagram, publishedDiagrams } from '../gameplay/erl-timetable'
import type { ServiceDay } from '../gameplay/erl-timetable'
import { lineText } from '../locales/messages'
import type { Locale } from '../locales/messages'
import { passengerText } from '../locales/passenger'
import { tutorialText } from '../locales/tutorial'
import { timetableText } from '../locales/timetable'
import { sessionText } from '../locales/session'

export type RunSetupValues = {
  service: ServiceId
  direction: Direction
  startIndex: number
  mode: 'free' | 'scheduled' | 'tutorial' | 'passenger'
  diagramId: string | null
}

export function RunSetup({ initial, locale, launch }: { initial: RunSetupValues; locale: Locale; launch(values: RunSetupValues): void }) {
  const [draft, setDraft] = useState(initial)
  const [day, setDay] = useState<ServiceDay>(() => findDiagram(initial.service, initial.direction, initial.diagramId)?.day ?? 'weekday')
  const schedule = timetableText[locale], line = lineText[locale]
  const route = serviceRoutes[draft.service][draft.direction]
  const diagrams = publishedDiagrams(draft.service, draft.direction, day)
  const savedDiagram = findDiagram(draft.service, draft.direction, draft.diagramId)
  const legacy = savedDiagram && !diagrams.includes(savedDiagram) ? savedDiagram : undefined
  const diagram = savedDiagram ?? diagrams.find(item => item.startIndex === 0) ?? diagrams[0]
  return <form className="run-setup" onSubmit={event => {
    event.preventDefault()
    launch({ ...draft, startIndex: draft.mode === 'scheduled' ? diagram.startIndex ?? route.calls[0] : draft.startIndex,
      diagramId: draft.mode === 'scheduled' ? diagram.id : null })
  }}>
    <label><span>{schedule.mode}</span><select value={draft.mode} onChange={event => setDraft({ ...draft, mode: event.target.value as RunSetupValues['mode'] })}>
      <option value="free">{schedule.free}</option><option value="scheduled">{schedule.timetable}</option><option value="tutorial">{tutorialText[locale].mode}</option><option value="passenger">{passengerText[locale].mode}</option>
    </select></label>
    {draft.mode !== 'tutorial' && <>
      <label><span>{line.service}</span><select value={draft.service} onChange={event => setDraft({ ...draft, service: event.target.value as ServiceId, startIndex: 0, diagramId: null })}>
        {Object.entries(services).map(([key, value]) => <option value={key} key={key}>{value.name}</option>)}
      </select></label>
      <label><span>{line.direction}</span><select value={draft.direction} onChange={event => setDraft({ ...draft, direction: event.target.value as Direction, startIndex: 0, diagramId: null })}>
        <option value="airport">KL Sentral → KLIA T2</option><option value="city">KLIA T2 → KL Sentral</option>
      </select></label>
      {draft.mode === 'scheduled' ? <>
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
