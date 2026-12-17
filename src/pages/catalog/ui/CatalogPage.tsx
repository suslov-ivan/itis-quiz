import { useI18n } from '#shared/i18n'
import { Link } from 'react-router-dom'
import { readHistory } from '#entities/attempt'
import { lectures } from '#entities/lecture/catalog'
import { examPath, lecturePath } from '#shared/routes'
import pageStyles from '#shared/ui/page.module.scss'
import styles from './CatalogPage.module.scss'

export function CatalogPage() {
  const { locale, t, number, questionCount } = useI18n()
  const sections = new Map<string, typeof lectures>()
  for (const lecture of lectures) {
    const section = lecture.topic ?? ''
    const topics = sections.get(section)
    if (topics) topics.push(lecture)
    else sections.set(section, [lecture])
  }
  return <>
    <div className={pageStyles.intro}>
      <h1>{t('semester')}</h1>
      <p>{t('catalogIntro')}</p>
      {locale === 'en' && <p>{t('contentLanguage')}</p>}
    </div>
    <Link className={styles.examCard} to={examPath}>
      <div><h2>{t('examTitle')}</h2><p>{t('examDescription')}</p></div>
      <span className={styles.examArrow} aria-hidden="true">↗</span>
    </Link>
    {[...sections].map(([section, topics]) => <section key={section} className={styles.section}>
      {section && <h2 lang="ru">{section}</h2>}
      <ul className={styles.catalog}>
        {topics.map(lecture => {
          const [last] = readHistory(lecture.id)
          const labels = locale === 'en' && lecture.english ? lecture.english : lecture
          const labelLanguage = labels === lecture ? 'ru' : 'en'
          return <li key={lecture.id}>
            <Link className={styles.lectureCard} to={lecturePath(lecture.id)}>
              <div>
                {lecture.demo && <span className={pageStyles.badge}>{t('demo')}</span>}
                <h3 lang={labelLanguage}>{labels.title}</h3>
              </div>
              <div className={styles.footer}>
                <div>
                  <span>{questionCount(lecture.questions.length)}</span>
                  {last && <small>{t('latestResult')} {number(last.score)} / {number(last.total)}</small>}
                </div>
                <span className={styles.arrow} aria-hidden="true">→</span>
              </div>
            </Link>
          </li>
        })}
      </ul>
    </section>)}
  </>
}
