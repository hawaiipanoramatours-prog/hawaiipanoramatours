import { linkFor, labels } from '../lib/markets'
import { localize } from '../lib/localize'
import { useOutletContext } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ServicesSection, Offerings } from '../components/Sections.impl'

export function Services() {
  const { content, lang } = useOutletContext()

  return (
    <div className="min-h-screen pt-20">
      <motion.div
        className="bg-gradient-to-r from-turquoise to-light-blue py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-teal-950 mb-6">
            {localize(lang, 'Meine Dienstleistungen', 'My services', "Mis servicios")}
          </h1>
          <p className="font-poppins text-xl text-teal-950 max-w-3xl mx-auto">
            {localize(lang,
              'Von der ersten Planung bis zur Betreuung und Guide vor Ort',
              'From first planning to support and guide on-island',
              "Desde la planificación inicial hasta el acompañamiento en la isla"
            )}
          </p>
        </div>
      </motion.div>

      <div className="mx-auto max-w-3xl px-6 pt-10 text-center text-teal-950">
        <p>{labels[lang].promise}</p>
        <a className="inline-block py-3 font-medium underline" href={linkFor('pace', lang)}>{labels[lang].pace}</a>
      </div>
      <ServicesSection content={content} lang={lang} hideTitle />

      <Offerings content={content} lang={lang} />
    </div>
  )
}

