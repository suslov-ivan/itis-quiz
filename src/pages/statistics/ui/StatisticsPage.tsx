import { Link } from 'react-router-dom'
import { readHistory, summarizeAttempts } from '#entities/attempt'
import { lectures } from '#entities/lecture/catalog'
import { examGrade, examHistoryKey, examRules } from '#features/take-quiz'
import { useI18n } from '#shared/i18n'
import { examPath, homePath, lecturePath } from '#shared/routes'
import pageStyles from '#shared/ui/page.module.scss'
import styles from './StatisticsPage.module.scss'

export function StatisticsPage() {
  const { locale, t, number, percent } = useI18n()
  const lectureHistories = lectures.map(lecture => ({ lecture, attempts: readHistory(lecture.id) }))
  const examAttempts = readHistory(examHistoryKey)
    .filter(attempt => attempt.mode === 'exam' && attempt.total === examRules.questions)
  const exam = summarizeAttempts(examAttempts)
  const overall = summarizeAttempts([...lectureHistories.flatMap(item => item.attempts), ...examAttempts])
  const passed = examAttempts.filter(attempt => examGrade(attempt.score).passed).length
  const examPoints = (score: number) => t('examPoints', { score: examGrade(score).points, max: examRules.maxScore })

  return <>
    <div className={pageStyles.intro}>
      <h1>{t('statistics')}</h1>
      <p>{t('statisticsScope')}</p>
    </div>
    {!overall.count ? <section className={styles.panel}>
      <p>{t('noAttempts')}</p>
      <p><Link to={homePath}>{t('chooseLecture')}</Link></p>
    </section> : <>
      <dl className={styles.metrics}>
        <div className={styles.panel}><dt>{t('completedAttempts')}</dt><dd>{number(overall.count)}</dd></div>
        <div className={styles.panel}><dt>{t('answeredQuestions')}</dt><dd>{number(overall.answered)}</dd></div>
        <div className={styles.panel}>
          <dt>{t('answerAccuracy')}</dt>
          <dd>{overall.accuracy === undefined ? '—' : percent(overall.accuracy)}</dd>
        </div>
      </dl>
      <section className={styles.panel}>
        <h2>{t('examTitle')}</h2>
        {exam.latest && exam.best ? <dl className={styles.details}>
          <div><dt>{t('examAttempts')}</dt><dd>{number(exam.count)}</dd></div>
          <div><dt>{t('examPassed')}</dt><dd>{number(passed)}</dd></div>
          <div><dt>{t('latestResult')}</dt><dd>{examPoints(exam.latest.score)}</dd></div>
          <div><dt>{t('bestResult')}</dt><dd>{examPoints(exam.best.score)}</dd></div>
        </dl> : <p>{t('noExamAttempts')}</p>}
        <p><Link to={examPath}>{t('goToExam')}</Link></p>
      </section>
      <section className={styles.lectures}>
        <h2>{t('lectureProgress')}</h2>
        <ul className={styles.lectureList}>
          {lectureHistories.map(({ lecture, attempts }) => {
            const summary = summarizeAttempts(attempts)
            const labels = locale === 'en' ? lecture.english : undefined
            const bestRatio = summary.best && summary.best.score / summary.best.total
            return <li className={styles.panel} key={lecture.id}>
              <h3><Link to={lecturePath(lecture.id)} lang={labels ? 'en' : 'ru'}>{labels?.title ?? lecture.title}</Link></h3>
              {summary.latest && bestRatio !== undefined ? <>
                <dl className={styles.details}>
                  <div><dt>{t('attemptCount')}</dt><dd>{number(summary.count)}</dd></div>
                  <div><dt>{t('latestResult')}</dt><dd>{number(summary.latest.score)} / {number(summary.latest.total)}</dd></div>
                  <div><dt>{t('bestResult')}</dt><dd>{percent(bestRatio)}</dd></div>
                </dl>
                <meter className={styles.meter} min={0} max={1} value={bestRatio} aria-label={t('bestResult')} />
              </> : <p>{t('noLectureAttempts')}</p>}
            </li>
          })}
        </ul>
      </section>
    </>}
  </>
}
