import { Check, ChevronDown, GraduationCap } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Locale } from '../locales/messages'
import type { Snapshot } from '../engine/simulation'
import { approachCue, lessonSteps } from '../gameplay/tutorial'
import type { LessonOutcome, LessonStep } from '../gameplay/tutorial'
import { tutorialText } from '../locales/tutorial'

const shortTrainingViewport = '(min-width: 461px) and (max-width: 1020px) and (max-height: 360px)'

export function TutorialPanel({ step, outcome, state, locale }: {
  step: LessonStep; outcome: LessonOutcome | null; state: Snapshot; locale: Locale
}) {
  const copy = tutorialText[locale]
  const [compact, setCompact] = useState(() => matchMedia(shortTrainingViewport).matches)
  useEffect(() => {
    const query = matchMedia(shortTrainingViewport)
    const update = () => setCompact(query.matches)
    query.addEventListener('change', update)
    update()
    return () => query.removeEventListener('change', update)
  }, [])
  const current = lessonSteps.indexOf(step)
  const hint: keyof typeof copy = step === 'approach' ? approachCue(state)
    : step === 'doors' && state.phase !== 'berth' ? 'doorsMoving'
    : step === 'traction' && state.phase === 'ready' && state.signals.releaseIn !== null ? 'hold' : `${step}Help`
  return <details className="tutorial-panel" aria-labelledby="lesson-title" open={!compact}>
    <summary className="tutorial-heading">
      <GraduationCap size={21} aria-hidden="true" />
      <h2 id="lesson-title">{copy.title}</h2>
      <span aria-hidden="true">{outcome === 'passed' ? lessonSteps.length : current + 1} / {lessonSteps.length}</span>
      <ChevronDown className="tutorial-chevron" size={15} aria-hidden="true" />
    </summary>
    <ol className="tutorial-steps">
      {lessonSteps.map((item, index) => <li key={item}
        className={index < current || outcome === 'passed' ? 'done' : index === current ? 'active' : ''}
        aria-current={index === current && !outcome ? 'step' : undefined}>
        <span aria-hidden="true">{index < current || outcome === 'passed' ? <Check size={13} /> : index + 1}</span>{copy[item]}
      </li>)}
    </ol>
    <p role="status" data-testid="training-instruction">{copy[outcome ?? hint]}</p>
  </details>
}
