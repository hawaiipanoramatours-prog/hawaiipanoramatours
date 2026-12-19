import { localize } from '../lib/localize'
import { useOutletContext } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as Fi from 'react-icons/fi'
export function About() {
  const { content, lang } = useOutletContext()
  const a = content.about
  const L = lang || 'de'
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
            {localize(L, 'Über mich', 'About me', "Sobre mí")}
          </h1>
          <p className="font-poppins text-xl text-white/90 max-w-3xl mx-auto">
            {localize(L,
              'Lernen Sie die Person hinter Hawaii Panorama Tours kennen',
              'Get to know the person behind Hawaii Panorama Tours',
              "Conoce a la persona detrás de Hawaii Panorama Tours"
            )}
          </p>
        </div>
      </motion.div>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* ✅ Dein eigenes Bild */}
            <img
              src="/About%20me%20pic.jpg"
              alt="Nasia – Hawaii Panorama Tours"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
            <div>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                {a.headline[L] ?? (L === 'es' ? a.headline.en : a.headline.de)}
              </h2>
              {a.paras.map((p, i) => (
                <p key={i} className="font-poppins text-gray-600 mb-4">
                  {p[L] ?? (L === 'es' ? p.en : p.de)}
                </p>
              ))}
              <a
                href={content.brand.cta.booking}
                target="_blank"
                rel="noreferrer"
                className="bg-turquoise text-white px-8 py-3 rounded-full font-poppins font-semibold inline-block"
              >
                {localize(L, 'Lernen wir uns kennen!', "Let's connect!", "¡Hablemos!")}
              </a>
            </div>
          </div>

          <figure className="mx-auto mt-12 max-w-xl">
            <img src="/guests/haleiwa.webp" width="960" height="720" loading="lazy" className="w-full rounded-2xl"
              alt={localize(L,'Nasia und ein Gast bei Matsumoto Shave Ice','Nasia and a guest at Matsumoto Shave Ice','Nasia y una visitante en Matsumoto Shave Ice')} />
            <figcaption className="mt-3 text-center font-poppins text-sm text-teal-800">
              {localize(L,'Zeit für Shave Ice in Haleʻiwa','A shave ice break in Haleʻiwa','Una pausa para disfrutar de un shave ice en Haleʻiwa')}
            </figcaption>
          </figure>
          {/* Mālama ʻĀina value note */}
          <div className="mt-16 pt-10 border-t border-sand/60 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-full bg-sand/50 grid place-items-center shrink-0">
              <Fi.FiFeather className="w-5 h-5 text-turquoise" />
            </div>
            <p className="font-poppins text-gray-600">
              <span className="font-playfair italic text-turquoise mr-1">
                {L === 'es' ? 'Viaja con aloha. Viaja con propósito.' : 'Travel with Aloha. Travel with Purpose.'}
              </span>
              {localize(L,
                ' — auf Wunsch nehmen wir uns während Ihrer Tour ein paar ruhige Minuten Zeit, um im Rahmen unserer Mālama-ʻĀina-Initiative der Insel etwas zurückzugeben.',
                ' — on request, we spend a few quiet minutes giving back to the ʻāina during your tour, as part of our Mālama ʻĀina initiative.',
                " Si te apetece, durante el tour podemos dedicar unos minutos a cuidar la ʻāina como parte de nuestra iniciativa Mālama ʻĀina."
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

