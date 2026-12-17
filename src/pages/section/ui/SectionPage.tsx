import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { sectionHistoryKey, sectionQuestions } from '#entities/lecture'
import { lectureGroups } from '#entities/lecture/catalog'
import { TakeQuiz } from '#features/take-quiz'
import { useI18n } from '#shared/i18n'
import { homePath } from '#shared/routes'
import pageStyles from '#shared/ui/page.module.scss'

export function SectionPage({ notFound }: { notFound: ReactNode }) {
  const { t, questionCount } = useI18n()
  const { sectionId } = useParams()
  const section = sectionId && lectureGroups.find(group => group.id === sectionId)
  if (!section || !sectionId) return notFound

  const bank = { id: sectionHistoryKey(sectionId), questions: sectionQuestions(section.lectures) }

  return <div className={pageStyles.narrow}>
    <Link className={pageStyles.back} to={homePath}>{t('backToLectures')}</Link>
    <div className={pageStyles.intro}>
      <h1 lang="ru">{section.title}</h1>
      <p>{questionCount(bank.questions.length)}</p>
    </div>
    <TakeQuiz key={bank.id} bank={bank} />
  </div>
}
