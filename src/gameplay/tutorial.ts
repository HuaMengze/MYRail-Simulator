import { checkpointNumber, checkpointObject } from '../engine/checkpoint-data'
import type { Snapshot } from '../engine/simulation'
import type { RailRoute } from '../routes/model'
import { serviceRoutes } from '../routes/erl'
import { stopTolerance } from './stops'

export const tutorialKey = 'erl-first-drive'
export const tutorialRoute = serviceRoutes.transit.airport
export const tutorialOrigin = tutorialRoute.stations.findIndex(station => station.id === 'terminal1')
export const lessonSteps = ['release', 'traction', 'coast', 'brake', 'approach', 'doors'] as const
export type LessonStep = typeof lessonSteps[number]
export type LessonOutcome = 'passed' | 'incomplete'

const tractionSpeed = 25 / 3.6
const practiceSpeed = 3.5
const coastMetres = 20
const brakeReduction = 1.5

export class DrivingLesson {
  private stepIndex = 0
  private coastFrom: number | null = null
  private brakeFrom: number | null = null

  get step() { return lessonSteps[this.stepIndex] }

  observe(state: Snapshot) {
    if (state.phase === 'complete' || state.phase === 'overrun') return
    const free = !state.emergency && state.protection !== 'intervening'
    switch (this.step) {
      case 'release':
        if (free && state.brake === 0) this.stepIndex++
        break
      case 'traction':
        if (free && state.throttle >= 2 && state.speed >= tractionSpeed) this.stepIndex++
        break
      case 'coast':
        if (!free || state.brake !== 0 || state.throttle !== 0 || state.speed < practiceSpeed) {
          this.coastFrom = null
          break
        }
        this.coastFrom ??= state.position
        if (state.position - this.coastFrom >= coastMetres) {
          this.coastFrom = null
          this.stepIndex++
        }
        break
      case 'brake':
        if (!free || state.brake < 2) {
          this.brakeFrom = null
          break
        }
        if (state.speed >= practiceSpeed) this.brakeFrom ??= state.speed
        if (this.brakeFrom !== null && this.brakeFrom - state.speed >= brakeReduction) {
          this.brakeFrom = null
          this.stepIndex++
        }
        break
      case 'approach':
        if (state.phase === 'berth') this.stepIndex++
        break
    }
  }

  outcome(state: Snapshot): LessonOutcome | null {
    if (state.phase === 'overrun') return 'incomplete'
    if (state.phase !== 'complete') return null
    // The real train interlock also accepts an open command on the first
    // stationary step at the marker, before the lesson UI samples that step.
    return this.step === 'doors' || this.step === 'approach' ? 'passed' : 'incomplete'
  }

  checkpoint() { return { id: tutorialKey, stepIndex: this.stepIndex, coastFrom: this.coastFrom, brakeFrom: this.brakeFrom } }

  static restore(value: unknown, route: RailRoute, startIndex: number, state: Snapshot) {
    const save = checkpointObject(value)
    if (save.id !== tutorialKey || route !== tutorialRoute || startIndex !== tutorialOrigin || state.traffic || state.timetable) {
      throw new Error('Checkpoint does not match the lesson')
    }
    const lesson = new DrivingLesson()
    lesson.stepIndex = checkpointNumber(save.stepIndex, [0, lessonSteps.length - 1, true])
    const start = route.stations[startIndex].position
    if (save.coastFrom !== null) {
      if (lesson.step !== 'coast') throw new Error('Invalid coast progress')
      lesson.coastFrom = checkpointNumber(save.coastFrom, [Math.max(start, state.position - coastMetres), state.position])
    }
    if (save.brakeFrom !== null) {
      if (lesson.step !== 'brake') throw new Error('Invalid brake practice progress')
      lesson.brakeFrom = checkpointNumber(save.brakeFrom, [practiceSpeed, 120])
    }
    if ((lesson.step === 'doors' && state.remaining > stopTolerance) || (lesson.stepIndex > 1 && state.elapsed === 0)) {
      throw new Error('Invalid lesson progress')
    }
    return lesson
  }
}

export function approachCue(state: Snapshot) {
  if (state.remaining > 560) return 'cruise'
  if (state.remaining < -stopTolerance) return 'passedMarker'
  if (state.speed === 0 && state.remaining > stopTolerance) return 'short'
  // Advisory distance accounts for service braking build-up and a margin.
  const brakeDistance = state.speed ** 2 / (2 * 0.82) + state.speed * 1.5 + 7
  if (state.remaining <= brakeDistance && state.speed > 0) return 'brakeNow'
  if (state.remaining < 55) return 'creep'
  return 'prepareStop'
}
