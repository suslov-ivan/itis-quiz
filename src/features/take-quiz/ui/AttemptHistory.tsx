import { useI18n } from '#shared/i18n'
import type { Attempt } from '#entities/attempt'
import { examGrade, examRules } from '../model/exam.ts'
import styles from './TakeQuiz.module.scss'

export function AttemptHistory({ attempts, exam = false }: { attempts: Attempt[]; exam?: boolean }) {
  const { t, number } = useI18n()
  if (!attempts.length) return null

  return <details className={styles.history}>
    <summary>{t('history')}</summary>
    <ol>{attempts.map((attempt, index) => <li key={index}>
      {exam ? number(examGrade(attempt.score).points) + ' / ' + examRules.maxScore :
        t(attempt.mode) + ' · ' + number(attempt.score) + ' / ' + number(attempt.total)}
    </li>)}</ol>
  </details>
}
