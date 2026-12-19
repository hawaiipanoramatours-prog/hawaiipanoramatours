import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import * as Fi from 'react-icons/fi'

import { linkFor } from '../lib/markets'

function LanguageSelect({ lang, onChange }) {
  function handleLanguageChange(event) {
    const language = event.target.value
    onChange(language)
  }

  return (
    <div className="relative inline-flex self-start items-center font-poppins text-sm text-gray-700">
      <select
        aria-label={lang === 'es' ? 'Idioma' : lang === 'de' ? 'Sprache' : 'Language'}
        value={lang}
        onChange={handleLanguageChange}
        className="min-h-[44px] appearance-none rounded-md border border-gray-200 bg-white/80 py-2 pl-3 pr-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
      >
        <option value="en" lang="en">English</option>
        <option value="es" lang="es">Español</option>
        <option value="de" lang="de">Deutsch</option>
      </select>
      <Fi.FiChevronDown aria-hidden="true" className="pointer-events-none absolute right-2 h-4 w-4" />
    </div>
  )
}

export default function Header({ content, lang = 'de', onLanguageChange }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!content) return null

  const navigation = content.header.nav
  const renderNavItem = (n, mobile = false) => {
    const key = n.path.slice(1) || 'home'
    n = { ...n, path: linkFor(key, lang) }
    const label = n.name?.[lang] || n.name?.[lang === 'es' ? 'en' : 'de']
    const isExternal = n.path?.startsWith('http')

    const className = mobile
      ? `font-poppins py-2 px-3 rounded ${
          !isExternal && location.pathname === n.path
            ? 'text-turquoise bg-turquoise/10'
            : 'text-gray-700 hover:bg-gray-50'
        }`
      : `font-poppins text-sm whitespace-nowrap ${
          !isExternal && location.pathname === n.path
            ? 'text-turquoise'
            : 'text-gray-700 hover:text-turquoise'
        }`

    if (isExternal) {
      return (
        <a
          key={n.path}
          href={n.path}
          className={className}
          onClick={() => mobile && setIsMobile(false)}
        >
          {label}
        </a>
      )
    }

    return (
      <Link
        key={n.path}
        to={n.path}
        className={className}
        onClick={() => mobile && setIsMobile(false)}
      >
        {label}
      </Link>
    )
  }

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-white/90 backdrop-blur'
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to={linkFor('home', lang)} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm">
            <img
              src="/githup%20upload%20Hawaii%20Panorama%20Tours.png"
              alt="Hawaii Panorama Tours Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <span className="font-playfair font-bold text-xl text-turquoise">
            {content.brand?.siteName}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-3 xl:gap-5">
          {navigation.map((n) => renderNavItem(n))}
        </nav>

        <div className="flex items-center gap-4">
          {onLanguageChange && (
            <div className="hidden lg:block">
              <LanguageSelect lang={lang} onChange={onLanguageChange} />
            </div>
          )}

          <button
            onClick={() => setIsMobile((s) => !s)}
            className="lg:hidden text-turquoise p-2"
            aria-label={lang === 'es' ? 'Menú' : 'Menu'}
            aria-expanded={isMobile}
          >
            {isMobile ? (
              <Fi.FiX className="w-6 h-6" />
            ) : (
              <Fi.FiMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {isMobile && (
        <div className="lg:hidden mx-4 mb-4 bg-white rounded-lg shadow p-4">
          <nav className="flex flex-col gap-2">
            {navigation.map((n) => renderNavItem(n, true))}
            {onLanguageChange && <LanguageSelect lang={lang} onChange={onLanguageChange} />}
          </nav>
        </div>
      )}
    </motion.header>
  )
}
