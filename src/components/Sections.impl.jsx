import { labels, linkFor, rateLabel } from '../lib/markets'
import { localize } from '../lib/localize'
import { motion } from 'framer-motion'
import * as Fi from 'react-icons/fi'
import SafeIcon from './SafeIcon'

const introCallUrl = 'https://calendly.com/hawaiipanoramatours/1'

/* helper: supports strings OR {de,en,es} */
const pick = (val, lang = 'de') => {
  if (!val) return ''
  if (typeof val === 'string') return val
  return val?.[lang] || val?.[lang === 'es' ? 'en' : 'de'] || ''
}

/* =========================================================
   HERO
   ========================================================= */
export function Hero({ content, lang = 'de' }) {
  const h = content?.hero || {}
  const bg = h.bg && !/^(?:https?:|\/)/.test(h.bg) ? '/' + h.bg : h.bg

  const subtitleFallback = {
    de: 'Individuelle Oʻahu-Reiseplanung – optional private Guiding-Tage & vertrauenswürdige lokale Partner. Auf Deutsch, Englisch & Spanisch.',
    es: 'Planificación personalizada en Oʻahu, con guía privado opcional y colaboradores locales de confianza.',
    en: 'Custom Oʻahu trip planning with optional private guiding and trusted local partners — in English, German & Spanish.',
  }

  const trust = {
    de: {
      title: 'Ideal für Sie, wenn Sie…',
      good: [
        'Stressfrei planen möchten – ohne stundenlange Recherche',
        'Ihre begrenzte Zeit auf Oʻahu optimal nutzen wollen',
        'jemand möchten, der sich wirklich die Zeit nimmt, Ihren Reisestil zu verstehen',
        'keine Gruppentouren, Bustouren oder generische Routen möchten',
        'echtes Insiderwissen möchten, um Orte zu entdecken, die die meisten Besucher verpassen',
      ],
    },
    en: {
      title: 'This is perfect for you if you want…',
      good: [
        'stress-free planning without endless research',
        'a private experience tailored to what you actually want',
        'someone who truly takes the time to understand your travel style',
        'no group tours, bus tours or generic routes',
        'real local insight to discover places most visitors miss',
      ],
    },
    es: {
      title: 'Esto es para ti si buscas…',
      good: [
        'planificar sin estrés ni horas de búsqueda',
        'una experiencia privada a tu medida',
        'alguien que se tome el tiempo de entender tu forma de viajar',
        'conocer la isla sin tours en grupo, autobuses ni rutas genéricas',
        'consejos locales para descubrir lugares que la mayoría pasa por alto',
      ],
    },
  }

  const t = trust[lang] || trust.de

  return (
    <section
      className="relative min-h-screen flex justify-center overflow-hidden"
      style={{
        backgroundImage: bg ? `url(${bg})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'scroll',
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 w-full px-6 pt-20 md:pt-24 pb-14 flex items-start md:items-center">
        <div className="text-center text-white max-w-4xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-5 leading-[0.95]">
              {pick(h.title, lang)}
              <span className="block text-turquoise mt-2">
                {pick(h.highlight, lang)}
              </span>
            </h1>

            <p className="font-poppins text-xl md:text-2xl mb-4 text-gray-200">
              {pick(h.subtitle, lang) || subtitleFallback[lang] || subtitleFallback.de}
            </p>

            <p className="font-poppins text-sm md:text-base text-white/90 mb-4">
              {localize(lang,
                'Bei jeder Privattour sind Ihr eigener Guide, privater Transport und eine individuell geplante Route enthalten.',
                'Every private tour includes your own guide, private transportation, and a custom itinerary.',
                "Cada tour privado incluye tu propio guía, transporte privado y un itinerario personalizado."
              )}
            </p>
            <div className="font-poppins mb-5">
              <p className="font-semibold">{[rateLabel(0, lang), rateLabel(1, lang)].join(' | ')}</p>
              <p className="text-sm text-white/90">{localize(lang, 'Pro privater Gruppe', 'Per private group', "Por grupo privado")}</p>
              <p className="mt-2 text-sm font-medium text-white">{labels[lang].promise}</p>
            </div>
            <div className="flex flex-col items-center gap-1 mb-5 font-poppins">
              <a id="hpt-book-tour" href={content?.brand?.cta?.booking || '/book'} target="_blank" rel="noreferrer"
                className="inline-flex w-fit max-w-full min-h-[44px] items-center justify-center rounded-full bg-turquoise px-5 sm:px-6 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-white">
                {localize(lang, 'Private Tour buchen', 'Book Your Private Tour', "Reserva tu tour privado")}
              </a>
              <p className="text-sm text-white/90">{labels[lang].book}</p>
            </div>
            <aside className="max-w-lg mx-auto mb-7 font-poppins text-sm text-white/95">
              <p className="font-semibold">{localize(lang,
                'Sind Sie noch unentschlossen?',
                'Still exploring your options?',
                "¿Aún estás explorando tus opciones?"
              )}</p>
              <a id="hpt-custom-request" href="https://booking.hawaiipanoramatours.com/concierge" target="_blank" rel="noreferrer" className="my-2 inline-flex min-h-[44px] max-w-full items-center justify-center rounded-full border-2 border-turquoise bg-gray-900/70 px-5 py-2.5 text-center font-semibold text-white transition hover:bg-turquoise hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                {localize(lang,
                  'Individuelle Anfrage (Chat auf Englisch) →',
                  'Design your custom request →',
                  "Solicitud personalizada (chat en inglés) →"
                )}
              </a>
              <p>
                {localize(lang, 'Lieber persönlich sprechen?', 'Prefer to talk it through?', '¿Prefieres hablarlo?')}{' '}
                <a
                  href={introCallUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium underline underline-offset-4 transition hover:text-turquoise focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {localize(
                    lang,
                    'Zum kurzen Kennenlerngespräch.',
                    'Let’s start with a quick call.',
                    'Empecemos con una breve llamada.'
                  )}
                </a>
              </p>
            </aside>
            <p className="mb-6 text-sm">
              <span className="block font-playfair text-xl font-semibold">{labels[lang].invitation}</span>
              {lang !== 'en' && <><a className="inline-block py-3 underline underline-offset-4" href={linkFor('contact',lang)}>{lang === 'de' ? 'Auf Deutsch anfragen' : 'Consultar en español'}</a><span aria-hidden="true"> · </span></>}
              <a className="inline-block py-3 underline underline-offset-4" href={linkFor('pace',lang)}>{labels[lang].pace}</a>
              <span aria-hidden="true"> · </span>
              <a className="inline-block py-3 underline underline-offset-4" href={linkFor('guides',lang)}>{labels[lang].guides}</a>
            </p>
            {/* Trust Block */}
            <div className="mx-auto max-w-md sm:max-w-lg text-left mb-9">
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm p-5">
                <p className="font-poppins text-sm md:text-base font-semibold text-white/95 mb-3">
                  {t.title}
                </p>

                <ul className="space-y-2">
                  {t.good.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-white/90">
                      <span className="mt-[2px] text-turquoise">
                        <Fi.FiCheck className="w-4 h-4" />
                      </span>
                      <span className="font-poppins text-sm md:text-base">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="flex gap-4 mt-2">
                <a
                  href={content?.brand?.social?.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-turquoise/30 rounded-lg grid place-items-center"
                >
                  <Fi.FiInstagram className="w-5 h-5" />
                </a>
                <a
                  href={content?.brand?.social?.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-turquoise/30 rounded-lg grid place-items-center"
                >
                  <Fi.FiFacebook className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${content?.brand?.social?.email || ''}`}
                  className="w-10 h-10 bg-white/10 hover:bg-turquoise/30 rounded-lg grid place-items-center"
                >
                  <Fi.FiMail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* =========================================================
   HOW IT WORKS (uses your JSON: content.how)
   ========================================================= */
export function HowItWorks({ content, lang = 'de' }) {
  const how = content?.how
  if (!how) return null

  return (
    <section className="py-20 bg-gradient-to-b from-white to-sand/20">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {pick(how.title, lang)}
          </h2>
          <p className="font-poppins text-xl text-gray-600 max-w-2xl mx-auto">
            {pick(how.subtitle, lang)}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {(how.steps || []).map((s, i) => {
            const Icon = Fi[s.icon] || Fi.FiCheck
            return (
              <motion.div
                key={i}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-turquoise text-white rounded-full grid place-items-center font-bold">
                  {s.step || String(i + 1).padStart(2, '0')}
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all h-full">
                  <div className="w-16 h-16 bg-gradient-to-r from-turquoise to-light-blue rounded-2xl grid place-items-center mb-6 mx-auto">
                    <SafeIcon icon={Icon} className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-playfair text-2xl font-semibold text-gray-800 mb-4 text-center">
                    {pick(s.title, lang)}
                  </h3>
                  <p className="font-poppins text-gray-600 text-center">
                    {pick(s.desc, lang)}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* =========================================================
   SERVICESSECTION (keep name because Home.jsx imports it)
   Uses your JSON: content.services
   ========================================================= */
export function ServicesSection({ content, lang = 'de', hideTitle = false }) {
  const services = content?.services || []
  if (!services.length) return null

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {!hideTitle && <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {localize(lang, 'Meine Leistungen', 'My services', "Mis servicios")}
          </h2>
          <p className="font-poppins text-xl text-gray-600 max-w-2xl mx-auto">
            {localize(lang,
              'Wählen Sie den Service, der perfekt zu Ihnen passt',
              'Choose the service that fits you best',
              "Elige el servicio que mejor se adapte a ti"
            )}
          </p>
        </motion.div>}

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((s, i) => {
            const Icon = Fi[s.icon] || Fi.FiCheck
            return (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-turquoise to-light-blue rounded-2xl grid place-items-center mb-6">
                  <SafeIcon icon={Icon} className="w-8 h-8 text-white" />
                </div>

                <h2 className="font-playfair text-2xl font-semibold text-gray-800 mb-3">
                  {pick(s.title, lang)}
                </h2>

                <p className="font-poppins text-gray-600 mb-4">
                  {pick(s.desc, lang)}
                </p>

                <div className="mb-6">
                  <span className="font-playfair text-2xl font-bold text-teal-800">
                    {i < 2 ? rateLabel(i,lang) : pick(s.price,lang)}
                  </span>
                </div>

                <ul className="space-y-2 mb-6">
                  {(s.features?.[lang] || s.features?.[lang === 'es' ? 'en' : 'de'] || []).map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="mt-[2px] text-turquoise">
                        <Fi.FiCheck className="w-4 h-4" />
                      </span>
                      <span className="font-poppins text-sm">{f}</span>
                    </li>
                  ))}
               </ul>

<div className="mt-auto">
  <a
    href={
      i < 2
        ? (content?.brand?.cta?.booking || '#')
        : linkFor('contact',lang)
    }
    target="_blank"
    rel="noreferrer"
    className="w-full bg-turquoise hover:bg-turquoise/90 text-gray-900 py-3 px-6 rounded-full font-poppins font-semibold block text-center"
  >
    {i < 2
      ? labels[lang].book
      : localize(lang, 'Plan anfragen', 'Plan your experience', "Planifica tu experiencia")}
  </a>
</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* =========================================================
   OFFERINGS (Home.jsx expects this export)
   Uses your JSON: content.offerings
   ========================================================= */
export function Offerings({ content, lang = 'de' }) {
  const items = content?.offerings || []
  if (!items.length) return null

  return (
    <section className="py-20 bg-gradient-to-b from-sand/20 to-light-blue/10">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {localize(lang, 'Meine Angebote', 'What I offer', "Qué te ofrezco")}
          </h2>
          <p className="font-poppins text-xl text-gray-600 max-w-2xl mx-auto">
            {localize(lang,
              'Umfassende Services für Ihr perfektes Hawaii-Erlebnis',
              'Comprehensive services for a perfect trip',
              "Todo lo que necesitas para disfrutar tu viaje"
            )}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {items.map((o, i) => {
            const Icon = Fi[o.icon] || Fi.FiCheck
            return (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-turquoise to-light-blue rounded-xl grid place-items-center mb-4">
                  <SafeIcon icon={Icon} className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-gray-800 mb-3">
                  {pick(o.title, lang)}
                </h3>
                <p className="font-poppins text-gray-600">{pick(o.desc, lang)}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* =========================================================
   GALLERY (Home.jsx expects this export)
   ========================================================= */
export function Gallery({ lang = 'de' }) {
  const images = [
    { src: '/guests/couple.webp', alt: { de: 'Ein Paar mit Blick auf Honolulu und Diamond Head', en: 'A couple at a lookout overlooking Honolulu and Diamond Head', es: 'Una pareja en un mirador con vistas a Honolulu y Diamond Head' } },
    { src: '/Gallery2.jpg', alt: { de: 'Kunden auf Hawaii Tour 2', en: 'Guests on Hawai‘i tour 2', es: 'Visitantes en un tour por Hawaiʻi 2' } },
    { src: '/image000000.jpg', alt: { de: 'Kunden auf Hawaii Tour 3', en: 'Guests on Hawai‘i tour 3', es: 'Visitantes en un tour por Hawaiʻi 3' } },
    { src: '/Gallery4.jpg', alt: { de: 'Kunden auf Hawaii Tour 4', en: 'Guests on Hawai‘i tour 4', es: 'Visitantes en un tour por Hawaiʻi 4' } },
    { src: '/Gallery5.jpg', alt: { de: 'Kunden auf Hawaii Tour 5', en: 'Guests on Hawai‘i tour 5', es: 'Visitantes en un tour por Hawaiʻi 5' } },
    { src: '/Gallery6.JPG', alt: { de: 'Kunden auf Hawaii Tour 6', en: 'Guests on Hawai‘i tour 6', es: 'Visitantes en un tour por Hawaiʻi 6' } },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {localize(lang,
              'Hawaii-Momente & Gäste-Impressionen',
              'Hawai‘i moments & guest impressions',
              "Momentos en Hawaiʻi con nuestros visitantes"
            )}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className="overflow-hidden rounded-2xl shadow-md bg-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <img
                src={img.src}
                alt={pick(img.alt, lang)}
                loading="lazy"
                className="w-full h-64 md:h-72 object-cover hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* =========================================================
   TESTIMONIALS (Home.jsx expects this export)
   Uses your JSON: content.testimonials
   ========================================================= */
export function Testimonials({ content, lang = 'de' }) {
  const list = content?.testimonials || []
  if (!list.length) return null

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {localize(lang, 'Was meine Gäste sagen', 'What my guests say', "Lo que dicen mis visitantes")}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {list.map((t, i) => (
            <motion.div
              key={i}
              className="bg-gradient-to-br from-sand/30 to-light-blue/20 rounded-2xl p-6 shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex mb-4">
                {Array.from({ length: t.rating || 5 }).map((_, k) => (
                  <Fi.FiStar key={k} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>

              <p className="font-poppins text-gray-700 mb-6 italic">
                “{pick(t.text, lang)}”
              </p>

              <div>
                <h4 className="font-playfair font-semibold text-gray-800">{t.name}</h4>
                {t.location ? (
                  <p className="font-poppins text-sm text-gray-600">
                    {pick(t.location, lang)}
                  </p>
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* =========================================================
   MALAMA ʻĀINA (Home.jsx expects this export)
   Self-contained bilingual section — no content JSON needed.
   ========================================================= */
export function MalamaAina({ lang = 'de' }) {
  const L = lang || 'de'

  const copy = {
    de: {
      eyebrow: 'Mālama ʻĀina',
      title: 'Der Insel etwas zurückgeben',
      text: 'Wir glauben, dass ein Besuch auf Hawaiʻi auch die Chance ist, etwas zurückzugeben. Auf Wunsch packen wir gemeinsam ein paar Minuten mit an – am Strand oder Aussichtspunkt entlang der Route – einfach als kleines Mahalo an die Insel, die uns beherbergt.',
      badge: 'Immer freiwillig · geht nicht von eurer Tourzeit ab',
      tagline: 'Travel with Aloha. Travel with Purpose.',
      imgAlt: 'Nasia und eine Freundin sammeln Müll an einem Strand auf Oʻahu',
    },
    en: {
      eyebrow: 'Mālama ʻĀina',
      title: 'Giving back to the ʻāina',
      text: "We believe visiting Hawaiʻi comes with the chance to give something back. On request, we're happy to spend a few minutes lending a hand at a beach or lookout along the way — just a small mahalo to the island that hosts us.",
      badge: "Always optional · won't cut into your tour time",
      tagline: 'Travel with Aloha. Travel with Purpose.',
      imgAlt: 'Nasia and a friend picking up litter on an Oʻahu beach',
    },
    es: {
      eyebrow: 'Mālama ʻĀina',
      title: 'Cuidar la isla que nos acoge',
      text: 'Visitar Hawaiʻi también es una oportunidad para aportar algo a la isla. Si te apetece, podemos echar una mano unos minutos en una playa o un mirador durante el recorrido, como un pequeño mahalo a la isla que nos acoge.',
      badge: 'Siempre opcional · sin reducir el tiempo de tu tour',
      tagline: 'Viaja con aloha. Viaja con propósito.',
      imgAlt: 'Nasia y una amiga recogen basura en una playa de Oʻahu',
    },
  }

  const t = copy[L] || copy.de

  return (
    <section className="py-20 bg-gradient-to-b from-white to-sand/30">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-5xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Fi.FiFeather className="w-4 h-4 text-turquoise" />
              <span className="font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-turquoise">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
              {t.title}
            </h2>

            <p className="font-poppins text-gray-600 text-lg leading-relaxed mb-6 max-w-md">
              {t.text}
            </p>

            <div className="inline-flex items-center gap-2 bg-sand/40 rounded-full px-4 py-2 mb-6">
              <Fi.FiHeart className="w-3.5 h-3.5 text-turquoise" />
              <span className="font-poppins text-xs font-medium text-gray-700">
                {t.badge}
              </span>
            </div>

            <p className="font-playfair italic text-turquoise text-base">
              {t.tagline}
            </p>
          </div>

          <div className="relative flex items-center justify-center">
            <div
              className="absolute inset-0 bg-gradient-to-br from-turquoise/15 to-sand"
              style={{ borderRadius: '42% 58% 53% 47% / 45% 40% 60% 55%' }}
            />
            <img
              src="/guests/cleanup.webp"
              loading="lazy"
              width="851" height="1200"
              alt={t.imgAlt}
              className="relative w-full aspect-square max-w-sm object-cover object-[50%_70%] border border-turquoise/30"
              style={{ borderRadius: '42% 58% 53% 47% / 45% 40% 60% 55%' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* =========================================================
   CONTACT CTA (Home.jsx expects this export)
   Uses your JSON: content.cta + brand.cta.booking + brand.social.email
   ========================================================= */
export function ContactCTA({ content, lang = 'de' }) {
  const c = content?.cta
  if (!c) return null

  return (
    <section
      className="relative py-20 overflow-hidden"
      style={{
        backgroundImage: c.bg ? `url(${c.bg})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 bg-turquoise/80" />
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            {pick(c.title, lang)}
          </h2>
          <p className="font-poppins text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {pick(c.desc, lang)}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={introCallUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-white text-turquoise px-8 py-4 rounded-full font-poppins font-semibold text-lg"
            >
              {localize(lang, 'Jetzt Termin buchen', 'Book a call', "Agenda una llamada")}
            </a>

            <a
              href={`mailto:${content?.brand?.social?.email || ''}`}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-poppins font-semibold text-lg"
            >
              {localize(lang, 'E-Mail schreiben', 'Email me', "Escríbeme")}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* =========================================================
   FOOTER (used by App.jsx)
   ========================================================= */
export function Footer({ content, lang = 'de' }) {
  return (
    <footer className="bg-gray-800 text-white py-12 [overflow-wrap:anywhere]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1.4fr] gap-8">
          <div className="md:col-span-2 xl:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img
                  src="/githup%20upload%20Hawaii%20Panorama%20Tours.png"
                  alt="Hawaii Panorama Tours Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-playfair font-bold text-xl">
                {content?.brand?.siteName}
              </span>
            </div>

            <p className="font-poppins text-gray-300 mb-4">
              {localize(lang,
                'Authentische Hawaii-Erlebnisse mit persönlicher Betreuung.',
                'Authentic Hawai‘i experiences with personal support.',
                "Experiencias auténticas en Hawaiʻi con atención personalizada."
              )}
            </p>

            <div className="flex gap-4">
              <a
                href={content?.brand?.social?.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-turquoise/20 hover:bg-turquoise rounded-lg grid place-items-center"
              >
                <Fi.FiInstagram className="w-5 h-5" />
              </a>
              <a
                href={content?.brand?.social?.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-turquoise/20 hover:bg-turquoise rounded-lg grid place-items-center"
              >
                <Fi.FiFacebook className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${content?.brand?.social?.email || ''}`}
                className="w-10 h-10 bg-turquoise/20 hover:bg-turquoise rounded-lg grid place-items-center"
              >
                <Fi.FiMail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4">
              {localize(lang, 'Navigation', 'Navigation', "Navegación")}
            </h3>
            <ul className="space-y-2 font-poppins">
              <li>
                <a href={linkFor('home',lang)} className="text-gray-300 hover:text-turquoise">
                  {localize(lang, 'Home', 'Home', "Inicio")}
                </a>
              </li>
              <li>
                <a href={linkFor('services',lang)} className="text-gray-300 hover:text-turquoise">
                  {localize(lang, 'Dienstleistungen', 'Services', "Servicios")}
                </a>
              </li>
              <li>
                <a href={linkFor('guides',lang)} className="text-gray-300 hover:text-turquoise">
                  {labels[lang].guides}
                </a>
              </li>
              <li>
                <a href={linkFor('about',lang)} className="text-gray-300 hover:text-turquoise">
                  {localize(lang, 'Über mich', 'About', "Sobre mí")}
                </a>
              </li>
              <li>
                <a href={linkFor('contact',lang)} className="text-gray-300 hover:text-turquoise">
                  {localize(lang, 'Kontakt', 'Contact', "Contacto")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4">
              {localize(lang, 'Kontakt', 'Contact', "Contacto")}
            </h3>
            <div className="space-y-2 font-poppins text-gray-300">
              <p>{content?.brand?.social?.email}</p>
              <p>{content?.brand?.social?.phone}</p>
              <p>{content?.brand?.social?.place}</p>
            </div>

            <div className="mt-4">
              <a
                href={linkFor('contact',lang)}
                target="_blank"
                rel="noreferrer"
                className="bg-turquoise text-white px-4 py-2 rounded-lg font-poppins text-sm"
              >
                {localize(lang, 'Anfragen', 'Request', "Enviar una solicitud")}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex gap-6 font-poppins text-sm text-gray-400 mb-4 md:mb-0">
            <a href={linkFor('impressum',lang)} className="hover:text-turquoise">
              {localize(lang, 'Impressum', 'Imprint', "Aviso legal")}
            </a>
            <a href={linkFor('datenschutz',lang)} className="hover:text-turquoise">
              {localize(lang, 'Datenschutz', 'Privacy policy', "Política de privacidad")}
            </a>
          </div>

          <p className="font-poppins text-sm text-gray-400">
            {localize(lang, 'Mit Aloha von Hawaii 🌺', 'With Aloha from Hawai‘i 🌺', "Con aloha desde Hawaiʻi 🌺")}
          </p>
        </div>
      </div>
    </footer>
  )
}
