import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Camera, ChevronsDown, ChevronsUp, Eye, EyeOff, Minus, Plus, X } from 'lucide-react'
import { useRef } from 'react'
import type { Locale } from '../locales/messages'
import { photoText } from '../locales/photo'
import type { PhotoDirection } from '../rendering/photo-camera'

const movements = { left: ArrowLeft, forward: ArrowUp, back: ArrowDown, right: ArrowRight, sink: ChevronsDown, rise: ChevronsUp } as const

export function PhotoPanel({ locale, compact, clean, failed, toggleClean, close, capture, move, rotate, zoom }: {
  locale: Locale; compact: boolean; clean: boolean; failed: boolean
  toggleClean(): void; close(): void; capture(): void
  move(direction: PhotoDirection): void; rotate(dx: number, dy: number): void; zoom(degrees: number): void
}) {
  const copy = photoText[locale]
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)
  return <div className="photo-interface">
    <div className="photo-drag-area" aria-label={copy.view}
      onPointerDown={event => {
        if (drag.current || event.button !== 0) return
        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={event => {
        const from = drag.current
        if (!from || from.id !== event.pointerId) return
        rotate(event.clientX - from.x, event.clientY - from.y)
        drag.current = { id: from.id, x: event.clientX, y: event.clientY }
      }}
      onLostPointerCapture={() => { drag.current = null }}
      onWheel={event => zoom(Math.sign(event.deltaY) * 3)} />
    {clean ? <button className="glass-button photo-show" onClick={toggleClean} aria-label={copy.show} title={copy.show + ' (H)'}><Eye size={18} /></button> : <>
      <div className="photo-header">
        <div><h2>{copy.title}</h2><p>{compact ? copy.touchHint : copy.hint}</p></div>
        <div className="photo-actions">
          <button className="glass-button" onClick={toggleClean} aria-label={copy.clean} title={copy.clean + ' (H)'}><EyeOff size={18} /></button>
          <button className="header-button" onClick={capture}><Camera size={17} />{copy.capture}</button>
          <button className="glass-button" onClick={close} autoFocus aria-label={copy.close} title={copy.close + ' (Esc)'}><X size={20} /></button>
        </div>
      </div>
      <div className="photo-footer">
        <div className="photo-actions">
          {Object.entries(movements).map(([direction, Icon]) => <button key={direction} className="glass-button" onClick={() => move(direction as PhotoDirection)} aria-label={copy[direction as PhotoDirection]} title={copy[direction as PhotoDirection]}><Icon size={18} /></button>)}
        </div>
        <div className="photo-actions">
          <button className="glass-button" onClick={() => zoom(-5)} aria-label={copy.tighter} title={copy.tighter}><Plus size={18} /></button>
          <button className="glass-button" onClick={() => zoom(5)} aria-label={copy.wider} title={copy.wider}><Minus size={18} /></button>
        </div>
      </div>
    </>}
    {failed && <p role="status" className="photo-error">{copy.failed}</p>}
  </div>
}
