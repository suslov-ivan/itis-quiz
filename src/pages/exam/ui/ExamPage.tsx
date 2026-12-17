import { useI18n } from '#shared/i18n'
import { Link } from 'react-router-dom'
import { lectures } from '#entities/lecture/catalog'
import { TakeQuiz } from '#features/take-quiz'
import { homePath } from '#shared/routes'
import pageStyles from '#shared/ui/page.module.scss'

export function ExamPage() {
  const { t } = useI18n()
  return <div className={pageStyles.narrow}>
    <Link className={pageStyles.back} to={homePath}>{t('backToLectures')}</Link>
    <div className={pageStyles.intro}>
      <h1>{t('examTitle')}</h1>
      <p>{t('semester')}</p>
    </div>
    <TakeQuiz lectures={lectures} />
  </div>
}
