import { useRef } from 'react'
import type { HTMLAttributes } from 'react'
import type { Action } from '../engine/simulation'
import { brakeNotches, powerNotches } from '../physics/controls'
import type { CabControl } from '../rendering/cab-desk'

const dragNotch = { power: -22, brake: 22 }
const leverActions = {
  power: { more: 'powerUp', less: 'powerDown', limit: powerNotches },
  brake: { more: 'brakeUp', less: 'brakeDown', limit: brakeNotches },
} as const

type CabGesture = {
  control: CabControl
  run: object
  pointer: number
  anchor: number
}

export function useCabPointer(
  activeRun: () => object | undefined,
  pick: (x: number, y: number) => CabControl | undefined,
  dispatch: (action: Action | 'horn', steps?: number) => void,
): HTMLAttributes<HTMLDivElement> {
  const gesture = useRef<CabGesture | undefined>(undefined)
  return {
    onPointerDown(event) {
      if (gesture.current || event.button !== 0 || !event.isPrimary) return
      const run = activeRun()
      const control = run && pick(event.clientX, event.clientY)
      if (!run || !control) return
      event.preventDefault()
      gesture.current = { control, run, pointer: event.pointerId, anchor: event.clientY }
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove(event) {
      const drag = gesture.current
      if (!drag) {
        if (event.pointerType === 'mouse') {
          const target = activeRun() && pick(event.clientX, event.clientY)
          event.currentTarget.style.cursor = target === 'power' || target === 'brake' ? 'ns-resize' : target ? 'pointer' : ''
        }
        return
      }
      if (drag.pointer !== event.pointerId) return
      if (drag.run !== activeRun()) {
        gesture.current = undefined
        return
      }
      const { control } = drag
      if (control !== 'power' && control !== 'brake') return
      const steps = Math.trunc((event.clientY - drag.anchor) / dragNotch[control])
      if (!steps) return
      drag.anchor += steps * dragNotch[control]
      const { more, less, limit } = leverActions[control]
      dispatch(steps > 0 ? more : less, Math.min(limit, Math.abs(steps)))
    },
    onPointerUp(event) {
      const drag = gesture.current
      if (!drag || drag.pointer !== event.pointerId) return
      gesture.current = undefined
      const { control } = drag
      if (drag.run === activeRun() && control !== 'power' && control !== 'brake'
        && pick(event.clientX, event.clientY) === control) dispatch(control)
    },
    onPointerCancel(event) {
      if (gesture.current?.pointer === event.pointerId) gesture.current = undefined
    },
    onLostPointerCapture(event) {
      if (gesture.current?.pointer === event.pointerId) gesture.current = undefined
    },
    onPointerLeave(event) {
      if (!gesture.current) event.currentTarget.style.cursor = ''
    },
  }
}
