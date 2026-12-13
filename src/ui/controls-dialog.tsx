import { Armchair, ArrowLeftRight, AudioLines, Camera, ChevronsDown, CloudRain, Keyboard, Map, Menu, ScanEye, TrainFront, TriangleAlert, X, Zap } from 'lucide-react'
import type { RefObject } from 'react'
import { environmentText } from '../locales/environment'
import { stoppingText } from '../locales/messages'
import type { Locale } from '../locales/messages'
import { passengerText } from '../locales/passenger'
import { photoText } from '../locales/photo'
import { sessionText } from '../locales/session'
import { signalText } from '../locales/signals'
import { tutorialText } from '../locales/tutorial'

export function ControlsDialog({ gateTolerance, helpRef, locale, lessonActive, startLesson }: {
  gateTolerance?: number
  helpRef: RefObject<HTMLDialogElement | null>; locale: Locale; lessonActive: boolean; startLesson(): void
}) {
  const t = stoppingText(locale,gateTolerance), photography = photoText[locale], riding = passengerText[locale]
  const training = tutorialText[locale], climate = environmentText[locale], signal = signalText[locale], session = sessionText[locale]
  return <dialog className="help-dialog" ref={helpRef} aria-labelledby="controls-title" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
    <div className="help-content">
      <div className="section-line"><div className="panel-heading"><Keyboard size={20} /><h2 id="controls-title">{t.help}</h2></div><button className="header-button icon-only" onClick={() => helpRef.current?.close()} aria-label={t.close}><X size={19} /></button></div>
      <p>{t.helpBody}</p>
      <p>{session.cabHelp}</p>
      {!lessonActive && <button className="header-button" onClick={() => { helpRef.current?.close(); startLesson() }}><TrainFront size={16} />{training.mode}</button>}
      <ul>
        <li><Menu size={17} />{session.menu}<span><kbd>Esc</kbd></span></li>
        <li><Map size={17} />{t.route}<span><kbd>M</kbd></span></li>
        <li><Zap size={17} />{t.power}<span><kbd>W / ↑</kbd><kbd>S / ↓</kbd></span></li>
        <li><ChevronsDown size={17} />{t.brake}<span><kbd>Q</kbd><kbd>E</kbd></span></li>
        <li><AudioLines size={17} />{session.horn}<span><kbd>H</kbd></span></li>
        <li><ArrowLeftRight size={17} />{t.doors}<span><kbd>D</kbd></span></li>
        <li><TriangleAlert size={17} />{t.emergency}<span><kbd>{t.spaceKey}</kbd></span></li>
        <li><TriangleAlert size={17} />{signal.acknowledge}<span><kbd>R</kbd></span></li>
        <li><Camera size={17} />{photography.title}<span><kbd>P</kbd></span></li>
        <li><ScanEye size={17} />{t.view}<span><kbd>V</kbd></span></li>
        <li><Armchair size={17} />{riding.changeSeat}<span><kbd>C</kbd></span></li>
        <li><CloudRain size={17} />{climate.wipers}<span><kbd>F</kbd></span></li>
      </ul>
    </div>
  </dialog>
}
