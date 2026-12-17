import { useI18n } from '#shared/i18n'
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import { CatalogPage } from '#pages/catalog'
import { ExamPage } from '#pages/exam'
import { LecturePage } from '#pages/lecture'
import { NotFoundPage } from '#pages/not-found'
import { SectionPage } from '#pages/section'
import { StatisticsPage } from '#pages/statistics'
import { examPath, homePath, lectureRoute, sectionRoute, statisticsPath } from '#shared/routes'
import styles from './App.module.scss'

export function App() {
  const { locale, setLocale, t } = useI18n()
  return <BrowserRouter basename={import.meta.env.BASE_URL}>
    <header className={styles.header}>
      <div className={styles.shell + ' ' + styles.headerRow}>
        <Link className={styles.brand} to={homePath}>
          <img className={styles.brandMark} src={import.meta.env.BASE_URL + 'itis-quiz-mark.png'}
            width="36" height="36" alt="" />
          <span>itis-quiz</span>
        </Link>
        <div className={styles.headerControls}>
          <NavLink className={styles.statisticsLink} to={statisticsPath}>{t('statistics')}</NavLink>
          <select className={styles.language} aria-label={t('language')} value={locale}
            onChange={event => setLocale(event.target.value === 'en' ? 'en' : 'ru')}>
            <option value="ru" lang="ru">Русский</option>
            <option value="en" lang="en">English</option>
          </select>
        </div>
      </div>
    </header>
    <main className={styles.shell}>
      <Routes>
        <Route path={homePath} element={<CatalogPage />} />
        <Route path={statisticsPath} element={<StatisticsPage />} />
        <Route path={examPath} element={<ExamPage />} />
        <Route path={sectionRoute} element={<SectionPage notFound={<NotFoundPage />} />} />
        <Route path={lectureRoute} element={<LecturePage notFound={<NotFoundPage />} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  </BrowserRouter>
}
