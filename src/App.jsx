import { Outlet, useLocation, useMatches, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import { Footer } from './components/Sections.impl'
import ScrollToTop from './components/ScrollToTop'
import baseContent from './content/siteContent.json'
import { language, linkFor, metadata, publicUrl, markets, isPreview } from './lib/markets'

function loadContent() {
  try {
    const local = JSON.parse(localStorage.getItem('siteContent'))
    if (local) return { ...baseContent, ...local, services:baseContent.services, header:baseContent.header }
  } catch { /* Stored drafts may be unavailable. */ }
  return baseContent
}
const content = loadContent()

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const page = useMatches().at(-1).handle.page
  const host = window.location.hostname
  const lang = language(host, location.pathname)
  function changeLanguage(next) {
    const nextPath = linkFor(page, next) + location.search + location.hash
    if (nextPath.startsWith('https:')) window.location.assign(nextPath)
    else navigate(nextPath)
  }

  useEffect(() => {
    document.documentElement.lang = lang
    const info = metadata[page]?.[lang]
    document.title = info ? info[0] + ' | Hawaii Panorama Tours' : 'Hawaii Panorama Tours'
    document.head.querySelectorAll('[data-hpt-seo]').forEach(node => node.remove())
    function tag(type, attrs) {
      const el = document.createElement(type)
      el.dataset.hptSeo = ''
      Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k,v))
      document.head.append(el)
    }
    if (isPreview(host)) tag('meta', {name:'robots', content:'noindex, nofollow'})
    if (!info) return
    tag('meta', {name:'description', content:info[1]})
    tag('link', {rel:'canonical', href:publicUrl(page,lang)})
    for (const code of markets) tag('link', {rel:'alternate', hreflang:code, href:publicUrl(page,code)})
    tag('link', {rel:'alternate', hreflang:'x-default', href:publicUrl(page,'en')})
  }, [lang, page, host])

  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Header content={content} lang={lang} onLanguageChange={changeLanguage} />
      <Outlet context={{ content, lang }} />
      <Footer content={content} lang={lang} />
    </div>
  )
}
