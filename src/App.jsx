import { Outlet } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import { Footer } from './components/Sections.impl'
import ScrollToTop from './components/ScrollToTop'

const isEnglishSite = ['hawaiipanoramatours.com', 'www.hawaiipanoramatours.com']
  .includes(window.location.hostname.toLowerCase())
const languageKey = 'hpt-language'

function getInitialLanguage() {
  if (!isEnglishSite) return 'de'
  try {
    return localStorage.getItem(languageKey) === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export default function App() {
  const [content, setContent] = useState(null)
  const [lang, setLang] = useState(getInitialLanguage)

  function changeLanguage(language) {
    setLang(language)
    try {
      localStorage.setItem(languageKey, language)
    } catch {
      // The current page can still switch languages.
    }
  }

  useEffect(() => {
    // ✅ HTML lang korrekt setzen (auch wenn index.html lang="de" hat)
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    const local = localStorage.getItem('siteContent')
    if (local) setContent(JSON.parse(local))
    else import('./content/siteContent.json').then((m) => setContent(m.default || m))
  }, [])

  if (!content) return null

  if (window.location.pathname.startsWith('/admin')) {
    const Admin = require('./pages/Admin.jsx').default
    return <Admin content={content} setContent={setContent} />
  }

  return (
    <div className="min-h-screen">
      <ScrollToTop />

      <Header
        content={content}
        lang={lang}
        onLanguageChange={isEnglishSite ? changeLanguage : undefined}
      />

      <Outlet context={{ content, lang }} />

      <Footer content={content} lang={lang} />
    </div>
  )
}

