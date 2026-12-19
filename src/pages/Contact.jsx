import { localize } from '../lib/localize'
import { useOutletContext } from 'react-router-dom'
import { motion } from 'framer-motion'
import React from 'react'
import { currentAttribution } from '../lib/attribution'

// Messages go into the booking system (owner alert, guest confirmation, lead list
// with the ad click). Formspree stays as a fallback so no message is ever lost.
const LEAD_ENDPOINT = 'https://booking.hawaiipanoramatours.com/api/inquiries'
const FORM_ENDPOINT = 'https://formspree.io/f/mwpapqeq' //

function getThanksUrl() {
  const host = window.location.hostname.toLowerCase()
  const base = host.endsWith('.com')
    ? 'https://www.hawaiipanoramatours.com'
    : 'https://www.hawaiipanoramatours.de'
  return `${base}/thanks.html`
}

export function Contact() {
  const { content, lang } = useOutletContext()
  const L = lang || 'de'
  const thanksUrl = getThanksUrl()

  const [tourLanguage, setTourLanguage] = React.useState('')
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    company: '', // honeypot: hidden from people, filled in by bots
  })
  const [status, setStatus] = React.useState('idle') // idle | submitting | success | error

  const handleChange = (field) => (e) => {
    const value = e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return
    setStatus('submitting')

    const message = tourLanguage
      ? 'Tour language: ' + tourLanguage + '\n' + formData.message
      : formData.message
    let sent = false
    try {
      const res = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          message,
          lang: L === 'es' ? 'en' : L,
          page: window.location.href,
          attribution: currentAttribution(),
        }),
      })
      sent = res.ok
    } catch (err) {
      console.error(err)
    }

    if (!sent) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message,
          }),
        })
        sent = res.ok
      } catch (err) {
        console.error(err)
      }
    }

    if (sent) {
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '', company: '' })
      window.location.href = thanksUrl
    } else {
      setStatus('error')
    }
  }

  return (
    <div className="min-h-screen pt-20">
      <motion.div
        className="bg-gradient-to-r from-turquoise to-light-blue py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-6">
            {localize(L, 'Kontakt', 'Contact', "Contacto")}
          </h1>
          <p className="font-poppins text-xl text-white/90 max-w-3xl mx-auto">
            {localize(L,
              'Lassen Sie mich Ihre Traumreise planen',
              "Let's plan your dream trip",
              "Planifiquemos el viaje de tus sueños"
            )}
          </p>
        </div>
      </motion.div>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl grid lg:grid-cols-2 gap-12">

          {/* Linke Seite: Kontaktinfos */}
          <div>
            <h2 className="font-playfair text-3xl font-bold text-gray-800 mb-8">
              {localize(L, 'Nehmen Sie Kontakt auf', 'Get in touch', "Ponte en contacto")}
            </h2>
            <div className="space-y-4 font-poppins text-gray-600">
              <p>{content.brand.social.email}</p>
              <p>{content.brand.social.phone}</p>
              <p>{content.brand.social.place}</p>
              <a
                href={content.brand.cta.booking}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block bg-turquoise text-white px-6 py-3 rounded-full"
              >
                {localize(L, 'Jetzt Termin buchen', 'Book a call', "Agenda una llamada")}
              </a>
            </div>
          </div>

          {/* Rechte Seite: Formular */}
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.form
              onSubmit={handleSubmit}
              className="bg-gradient-to-br from-sand/30 to-light-blue/20 rounded-2xl p-8 space-y-6 shadow-lg"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >

              {/* Redirect */}
              <input type="hidden" name="_redirect" value={thanksUrl} />

              {/* Spam trap: invisible to people, bots fill it in */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
                <label>
                  Company
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.company}
                    onChange={handleChange('company')}
                  />
                </label>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inquiry-name" className="block font-poppins text-sm font-medium text-gray-700 mb-2">
                    {localize(L, 'Name *', 'Name *', "Nombre *")}
                  </label>
                  <input
                    type="text"
                    id="inquiry-name" name="name"
                    required
                    value={formData.name}
                    onChange={handleChange('name')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-turquoise outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-email" className="block font-poppins text-sm font-medium text-gray-700 mb-2">
                    {localize(L, 'E-Mail *', 'Email *', "Correo electrónico *")}
                  </label>
                  <input
                    type="email"
                    id="inquiry-email" name="email"
                    required
                    value={formData.email}
                    onChange={handleChange('email')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-turquoise outline-none"
                  />
                </div>
              </div>

              <label className="block font-poppins text-sm font-medium text-gray-700">
                {localize(L, 'Gewünschte Toursprache', 'Preferred tour language', 'Idioma del tour')}
                <select className="mt-2 block w-full rounded-lg border border-gray-400 bg-white px-4 py-3"
                  value={tourLanguage} onChange={e => setTourLanguage(e.target.value)}>
                  <option value="">{localize(L,'Noch offen','No preference','Sin preferencia')}</option>
                  <option value="English">English</option>
                  <option value="Deutsch">Deutsch</option>
                  <option value="Español">Español</option>
                </select>
              </label>

              <div>
                <label htmlFor="inquiry-subject" className="block font-poppins text-sm font-medium text-gray-700 mb-2">
                  {localize(L, 'Betreff', 'Subject', "Asunto")}
                </label>
                <input
                  type="text"
                  id="inquiry-subject" name="subject"
                  value={formData.subject}
                  onChange={handleChange('subject')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-turquoise outline-none"
                />
              </div>

              <div>
                <label htmlFor="inquiry-message" className="block font-poppins text-sm font-medium text-gray-700 mb-2">
                  {localize(L, 'Nachricht *', 'Message *', "Mensaje *")}
                </label>
                <textarea
                  id="inquiry-message" name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleChange('message')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-turquoise outline-none"
                ></textarea>
              </div>

              {status === 'error' && (
                <p className="text-sm text-red-500 font-poppins">
                  {localize(L,
                    `Ups, etwas ist schiefgelaufen. Bitte versuchen Sie es später noch einmal
                  oder schreiben Sie direkt an ${content.brand.social.email}.`,
                    `Oops, something went wrong. Please try again later or email ${content.brand.social.email}.`,
                    `No se pudo enviar el mensaje. Inténtalo más tarde o escribe a ${content.brand.social.email}.`
                  )}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className={`w-full bg-turquoise text-white py-3 rounded-lg font-poppins font-semibold transition ${
                  status === 'submitting'
                    ? 'opacity-70 cursor-not-allowed'
                    : 'hover:bg-turquoise/90'
                }`}
              >
                {status === 'submitting'
                  ? (localize(L, 'Wird gesendet…', 'Sending…', "Enviando…"))
                  : (localize(L, 'Nachricht senden', 'Send message', "Enviar mensaje"))}
              </button>
            </motion.form>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
