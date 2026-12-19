import { labels, linkFor } from '../lib/markets'
const personal = {
  en: ['Tell me what you’d love to see and how much walking feels right. We can linger at a favorite lookout, stop for lunch or take a break whenever you like.', 'Design Your Custom Request', 'Nasia pointing out a sight to two guests on Oʻahu'],
  de: ['Was möchten Sie auf Oʻahu erleben? Sagen Sie mir, wie weit Sie gern zu Fuß gehen. Wir können die Aussicht etwas länger genießen, gemeinsam zu Mittag essen oder spontan eine Pause einlegen.', 'Individuelle Anfrage (Chat auf Englisch)', 'Nasia zeigt zwei Gästen etwas in der Ferne'],
  es: ['Cuéntame qué te gustaría conocer y cuánto te apetece caminar. Podemos quedarnos un rato más en un mirador, parar a comer o descansar cuando quieras.', 'Solicitud personalizada (chat en inglés)', 'Nasia señala un lugar a dos visitantes en Oʻahu']
}
import { useOutletContext } from 'react-router-dom'
import {
  Hero,
  HowItWorks,
  ServicesSection,
  Offerings,
  Gallery,
  Testimonials,
  ContactCTA,
  MalamaAina,
} from '../components/Sections.impl'
export default function Home() {
  const { content, lang } = useOutletContext()
  const [story, action, alt] = personal[lang]
  return (
    <>
      <Hero content={content} lang={lang} />
      {/* <HowItWorks content={content} lang={lang} /> */}
      <Offerings content={content} lang={lang} />
      <section className="bg-[#fffcf6] px-5 py-12 text-teal-950 sm:py-16">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-14">
          <img src="/guests/guide.webp" width="810" height="1080" loading="lazy" alt={alt} className="aspect-square w-full rounded-3xl object-cover object-[50%_70%]" />
          <div className="font-poppins">
            <h2 className="font-playfair text-4xl font-bold leading-tight">{labels[lang].invitation}</h2>
            <p className="my-5 text-lg leading-relaxed">{story}</p>
            <a href="https://booking.hawaiipanoramatours.com/concierge" className="inline-block rounded-full bg-teal-900 px-6 py-3 font-semibold text-white hover:bg-teal-800">{action} →</a>
            <a href={linkFor('pace',lang)} className="mt-3 block py-2 text-teal-800 underline underline-offset-4">{labels[lang].pace} →</a>
          </div>
        </div>
      </section>
      <Gallery lang={lang} />
      <Testimonials content={content} lang={lang} />
      <MalamaAina lang={lang} />
      <ContactCTA content={content} lang={lang} />
    </>
  )
}

