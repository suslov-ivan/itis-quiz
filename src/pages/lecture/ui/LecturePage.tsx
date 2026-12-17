import { useI18n } from '#shared/i18n'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { lectures } from '#entities/lecture/catalog'
import { TakeQuiz } from '#features/take-quiz'
import { homePath } from '#shared/routes'
import pageStyles from '#shared/ui/page.module.scss'

export function LecturePage({ notFound }: { notFound: ReactNode }) {
  const { locale, t, questionCount } = useI18n()
  const { lectureId } = useParams()
  const lecture = lectures.find(item => item.id === lectureId)
  if (!lecture) return notFound
  const labels = locale === 'en' && lecture.english ? lecture.english : lecture
  const labelLanguage = labels === lecture ? 'ru' : 'en'

  return <div className={pageStyles.narrow}>
    <Link className={pageStyles.back} to={homePath}>{t('backToLectures')}</Link>
    <div className={pageStyles.intro}>
      {lecture.demo && <span className={pageStyles.badge}>{t('demo')}</span>}
      <h1 lang={labelLanguage}>{labels.title}</h1>
      {labels.topic && <p lang={labelLanguage}>{labels.topic}</p>}
      <p>{questionCount(lecture.questions.length)}</p>
    </div>
    <TakeQuiz key={lecture.id} lecture={lecture} />
  </div>
}
