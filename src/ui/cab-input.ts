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
  dispatch: (action: Action | 'horn') => void,
): HTMLAttributes<HTMLDivElement> {
  const gesture = useRef<CabGesture | undefined>(undefined)
  return {
    onPointerDown(event) {
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      const run = activeRun()
      const control = run && pick(event.clientX, event.clientY)
      if (!run || !control) return
      event.preventDefault()
      gesture.current = { control, run, pointer: event.pointerId, anchor: event.clientY }
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove(event) {
      if (event.pointerType !== 'mouse') return
      const run = activeRun()
      const drag = gesture.current
      if (!drag || drag.run !== run || drag.pointer !== event.pointerId) {
        gesture.current = undefined
        const target = run && pick(event.clientX, event.clientY)
        event.currentTarget.style.cursor = target === 'power' || target === 'brake' ? 'ns-resize' : target ? 'pointer' : ''
        return
      }
      const { control } = drag
      if (control !== 'power' && control !== 'brake') return
      const steps = Math.trunc((event.clientY - drag.anchor) / dragNotch[control])
      if (!steps) return
      drag.anchor += steps * dragNotch[control]
      const { more, less, limit } = leverActions[control]
      for (let i = 0; i < Math.min(limit, Math.abs(steps)); i++) dispatch(steps > 0 ? more : less)
    },
    onPointerUp(event) {
      const drag = gesture.current
      if (!drag || drag.pointer !== event.pointerId) return
      gesture.current = undefined
      const { control } = drag
      if (drag.run === activeRun() && control !== 'power' && control !== 'brake'
        && pick(event.clientX, event.clientY) === control) dispatch(control)
    },
    onPointerCancel() { gesture.current = undefined },
    onLostPointerCapture() { gesture.current = undefined },
    onPointerLeave(event) {
      if (!gesture.current) event.currentTarget.style.cursor = ''
    },
  }
}
