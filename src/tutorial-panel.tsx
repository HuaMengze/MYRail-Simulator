import { Check, GraduationCap } from 'lucide-react'
import type { Locale } from './i18n'
import type { Snapshot } from './physics'
import { approachCue, lessonSteps } from './tutorial'
import type { LessonOutcome, LessonStep } from './tutorial'
import { tutorialText } from './tutorial-text'

export function TutorialPanel({ step, outcome, state, locale }: {
  step: LessonStep; outcome: LessonOutcome | null; state: Snapshot; locale: Locale
}) {
  const copy = tutorialText[locale]
  const current = lessonSteps.indexOf(step)
  const hint: keyof typeof copy = step === 'approach' ? approachCue(state)
    : step === 'doors' && state.phase !== 'berth' ? 'doorsMoving'
    : step === 'traction' && state.phase === 'ready' && state.signals.releaseIn !== null ? 'hold' : `${step}Help`
  return <section className="tutorial-panel" aria-labelledby="lesson-title">
    <div className="tutorial-heading">
      <GraduationCap size={21} aria-hidden="true" />
      <h2 id="lesson-title">{copy.title}</h2>
      <span aria-hidden="true">{outcome === 'passed' ? lessonSteps.length : current + 1} / {lessonSteps.length}</span>
    </div>
    <ol className="tutorial-steps">
      {lessonSteps.map((item, index) => <li key={item}
        className={index < current || outcome === 'passed' ? 'done' : index === current ? 'active' : ''}
        aria-current={index === current && !outcome ? 'step' : undefined}>
        <span aria-hidden="true">{index < current || outcome === 'passed' ? <Check size={13} /> : index + 1}</span>{copy[item]}
      </li>)}
    </ol>
    <p role="status" data-testid="training-instruction">{copy[outcome ?? hint]}</p>
  </section>
}
