import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Camera, ChevronsDown, ChevronsUp, Eye, EyeOff, Minus, Plus, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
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
  const returnButton = useRef<HTMLButtonElement>(null)
  useEffect(() => { returnButton.current?.focus({ preventScroll: true }) }, [])
  const visibilityAction = clean ? copy.show : copy.clean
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
    <div className={clean ? 'photo-header photo-clean' : 'photo-header'}>
      {!clean && <div><h2>{copy.title}</h2><p>{compact ? copy.touchHint : copy.hint}</p></div>}
      <div className="photo-actions">
        <button className="glass-button" onClick={toggleClean} aria-label={visibilityAction} title={compact ? visibilityAction : visibilityAction + ' (H)'}>
          {clean ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>
        {!clean && <>
          <button className="header-button" onClick={capture}><Camera size={17} />{copy.capture}</button>
          <button className="glass-button" ref={returnButton} onClick={close} aria-label={copy.close} title={compact ? copy.close : copy.close + ' (Esc)'}><X size={20} /></button>
        </>}
      </div>
    </div>
    {!clean && <div className="photo-footer">
        <div className="photo-actions">
          {Object.entries(movements).map(([direction, Icon]) => <button key={direction} className="glass-button" onClick={() => move(direction as PhotoDirection)} aria-label={copy[direction as PhotoDirection]} title={copy[direction as PhotoDirection]}><Icon size={18} /></button>)}
        </div>
        <div className="photo-actions">
          <button className="glass-button" onClick={() => zoom(-5)} aria-label={copy.tighter} title={copy.tighter}><Plus size={18} /></button>
          <button className="glass-button" onClick={() => zoom(5)} aria-label={copy.wider} title={copy.wider}><Minus size={18} /></button>
        </div>
    </div>}
    {failed && <p role="status" className="photo-error">{copy.failed}</p>}
  </div>
}
