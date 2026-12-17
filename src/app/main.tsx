import { createRoot } from 'react-dom/client'
import { I18nProvider } from '#shared/i18n'
import { App } from './App.tsx'
import { legacyDestination } from './legacy-location.ts'

const base = import.meta.env.BASE_URL
const destination = legacyDestination(window.location, base)
if (destination) window.history.replaceState(window.history.state, '', destination)

window.addEventListener('hashchange', () => {
  const destination = legacyDestination(window.location, base)
  if (destination) window.location.replace(destination)
})

createRoot(document.getElementById('root')!).render(<I18nProvider><App /></I18nProvider>)
