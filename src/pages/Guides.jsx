import { guestPhoto } from '../content/tips/photos.js'
import { tips } from '../content/tips/index'
import { useOutletContext } from 'react-router-dom'
import { labels, linkFor, rateLabel, metadata } from '../lib/markets'

const copy = {
  en: {
    byline: 'From your local guide, Nasia',
    intro: 'How much walking will there be? What will your group pay? Start with the question that matters most for your day on Oʻahu.',

    lead: 'Traveling with limited mobility or simply prefer less walking? Tell me what you’d love to see. We’ll plan shorter walks, scenic drives and time to rest along the way.',
    questions: [
      ['How far is comfortable?', 'Think about the walk from the car to the view and back. Let me know if slopes, uneven paths or stairs affect your choice of stops.'],
      ['Where would you like a break?', 'Tell me how often you prefer to pause and whether seating, shade or a nearby restroom matters. We can prioritize fewer stops and more time at each one.'],
      ['Bringing a walker or wheelchair?', 'Before booking, share the size of your group, the folded dimensions of your equipment and how you get into a vehicle. I’ll check the entry height and storage space. A ramp, lift or travel while seated in a wheelchair is not guaranteed.'],
    ],
    group: 'What will our group pay?',
    groupText: 'Compare the two private group rates and see what your tour includes.',
    ask: 'Can we take the tour in Spanish or German?',
    askText: 'Yes. I guide in Spanish, German and English. Here’s how to choose your tour language.',
    note: 'Send your dates and preferences. Please wait for confirmation of vehicle fit and stop access before booking.',
    related: 'More Oʻahu travel tips', explore: 'Explore', back: 'All travel tips',
  },
  de: {
    byline: 'Von Nasia, Ihrer Reiseleiterin vor Ort',
    intro: 'Wie weit müssen Sie laufen? Was kostet die Tour für Ihre Gruppe? Hier finden Sie Antworten für Ihren Tag auf Oʻahu.',

    lead: 'Sie reisen mit eingeschränkter Mobilität oder möchten weniger laufen? Wir planen gemeinsam eine Route mit kurzen Wegen, schönen Ausblicken und Zeit für Pausen.',
    questions: [
      ['Wie weit möchten Sie gehen?', 'Denken Sie auch an den Rückweg zum Auto. Sagen Sie mir, ob wir Steigungen, unebene Wege oder Treppen vermeiden sollten.'],
      ['Wann tut eine Pause gut?', 'Wie wichtig sind Sitzgelegenheiten, Schatten oder Toiletten in der Nähe? Wir können weniger Stopps einplanen und dafür länger an Ihren Lieblingsorten bleiben.'],
      ['Reisen Sie mit Rollator oder Rollstuhl?', 'Bitte nennen Sie mir vor der Buchung die Gruppengröße, die Maße der zusammengeklappten Gehhilfe und was Sie beim Einsteigen benötigen. Ich prüfe Einstiegshöhe und Stauraum. Eine Rampe, ein Lift oder die Beförderung im Rollstuhl sind nicht garantiert.'],
    ],
    group: 'Was kostet die Tour für unsere Gruppe?',
    groupText: 'Vergleichen Sie die beiden Gruppenpreise und die enthaltenen Leistungen.',
    ask: 'Findet die Tour auf Deutsch statt?',
    askText: 'Ja. Sie können Deutsch, Englisch oder Spanisch wählen, unabhängig von der Sprache der Website.',
    note: 'Schicken Sie mir Ihre Reisedaten und Wünsche. Bitte warten Sie vor der Buchung auf meine Rückmeldung zu Fahrzeug und Zugängen.',
    related: 'Weitere Reisetipps', explore: 'Mehr erfahren', back: 'Alle Reisetipps',
  },
  es: {
    byline: 'De Nasia, tu guía local',
    intro: '¿Cuánto tendrás que caminar? ¿Cuánto pagará tu grupo? Empieza por lo que más te interesa para tu día en Oʻahu.',

    lead: '¿Viajas con movilidad reducida o prefieres caminar menos? Cuéntame qué lugares te gustaría conocer. Podemos combinar recorridos en vehículo, caminatas cortas y tiempo para descansar.',
    questions: [
      ['¿Qué distancia te resulta cómoda?', 'Piensa en el camino de ida y vuelta entre el vehículo y el mirador. Dime si prefieres evitar pendientes, escalones o caminos irregulares.'],
      ['¿Cuándo prefieres descansar?', 'Cuéntame si necesitas asientos, sombra o baños cerca. Podemos hacer menos paradas y dedicar más tiempo a tus lugares favoritos.'],
      ['¿Viajas con andador o silla de ruedas?', 'Antes de reservar, dime cuántas personas viajan, las medidas del equipo plegado y qué necesitas para subir al vehículo. Revisaré la altura de acceso y el espacio disponible. No se garantiza rampa, elevador ni transporte en la propia silla de ruedas.'],
    ],
    group: '¿Cuánto cuesta el tour para nuestro grupo?',
    groupText: 'Compara las dos tarifas por grupo y consulta qué incluye el tour.',
    ask: '¿El tour se realiza en español?',
    askText: 'Sí. Puedes elegir español, inglés o alemán, independientemente del idioma de esta página.',
    note: 'Envíame tus fechas y preferencias. Antes de reservar, espera mi confirmación sobre el vehículo y el acceso a las paradas.',
    related: 'Más consejos para visitar Oʻahu', explore: 'Ver detalles', back: 'Todos los consejos de viaje',
  },
}

function GuideCard({ href, title, summary, image, photo, action }) {
  return (
    <a href={href} className="group flex min-w-0 flex-col overflow-hidden [overflow-wrap:anywhere] rounded-2xl bg-white shadow-sm ring-1 ring-teal-950/10 hover:shadow-lg focus-visible:outline-4 focus-visible:outline-teal-800">
      <img src={photo?.src || image} loading="lazy" alt="" style={{objectPosition:photo?.position}} className="aspect-[4/3] w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-playfair text-2xl font-bold leading-tight">{title}</h2>
        <p className="mb-5 mt-3 text-gray-700">{summary}</p>
        <span className="mt-auto font-semibold text-teal-800 group-hover:underline">{action} →</span>
      </div>
    </a>
  )
}

export default function Guides({ pace = false }) {
  const { lang, content } = useOutletContext()
  const t = copy[lang]
  const l = labels[lang]
  const url = page => linkFor(page, lang)
  const read = { en: 'Read article', de: 'Artikel lesen', es: 'Leer artículo' }[lang]
  const planning = { en: 'Plan your private tour', de: 'Ihre private Tour planen', es: 'Planifica tu tour privado' }[lang]
  const cards = [
    ['pace', l.invitation, t.lead, '/guests/overlook.webp'],
    ['price', t.group, t.groupText, '/Gallery1.JPG'],
    ['languages', t.ask, t.askText, '/Gallery2.jpg'],
  ]
  return (
    <main className="bg-[#fffcf6] px-5 pb-20 pt-28 font-poppins leading-relaxed text-teal-950">
      <div className="mx-auto max-w-6xl">
        {pace && <a href={url('guides')} className="mb-5 inline-block py-2 underline underline-offset-4">← {t.back}</a>}
        {pace ? (
          <header className="grid items-center overflow-hidden rounded-3xl bg-teal-950 text-white md:grid-cols-5">
            <div className="p-7 sm:p-10 md:col-span-3">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-100">{l.guides}</p>
              <h1 className="my-5 font-playfair text-4xl font-bold leading-tight sm:text-5xl">{metadata.pace[lang][0]}</h1>
              <p className="mb-3 text-xl font-semibold text-teal-100">{l.invitation}</p>
              <p className="text-lg">{t.lead}</p>
            </div>
            <img src="/guests/overlook.webp" width="810" height="1080" className="w-full md:col-span-2"
              alt={{en:'Nasia and a guest overlooking Honolulu and Diamond Head',de:'Nasia und ein Gast mit Blick auf Honolulu und Diamond Head',es:'Nasia y una visitante con vistas a Honolulu y Diamond Head'}[lang]} />
          </header>
        ) : <div className="relative isolate overflow-hidden rounded-3xl bg-teal-950 px-6 py-12 text-white sm:p-16">
          <img src={'/' + content.hero.bg.replace(/^\//,'')} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-teal-950 via-teal-950/80 to-teal-950/50" />
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-100">{t.byline}</p>
          <h1 className="my-5 max-w-2xl font-playfair text-4xl font-bold leading-tight sm:text-6xl">{l.guides}</h1>
          <p className="max-w-xl text-lg">{t.intro}</p>
        </div>}
        {pace && <div className="my-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
          {t.questions.map(([title, body], i) => (
            <section key={title} className="mb-7 border-b border-teal-900/20 pb-7">
              <h2 className="mb-3 font-playfair text-2xl font-bold sm:text-3xl"><span className="mr-3 text-teal-700">0{i+1}</span>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
          <p>{t.note}</p>
          <a className="mt-5 inline-block rounded-full bg-teal-900 px-6 py-3 font-semibold text-white hover:bg-teal-800" href={url('contact')}>{l.ask} →</a>
          </div>
          <img src="/guests/palace.webp" width="960" height="720" loading="lazy" className="w-full rounded-3xl"
            alt={{en:'Nasia and a guest outside ʻIolani Palace',de:'Nasia und ein Gast vor dem ʻIolani-Palast',es:'Nasia y una visitante frente al Palacio ʻIolani'}[lang]} />
        </div>}
        {pace && <h2 className="font-playfair text-3xl font-bold">{t.related}</h2>}
        <div className="my-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Object.entries(tips).filter(([key]) => !pace ? !['price','languages'].includes(key) : ['views','pearl','family'].includes(key)).map(([key,article]) =>
            <GuideCard key={key} href={url(key)} title={article[lang].title} summary={article[lang].description} photo={guestPhoto(key,lang)} image={'/' + article.image} action={read} />
          )}
        </div>
        <h2 className="mt-14 font-playfair text-3xl font-bold">{planning}</h2>
        <div className={'my-8 grid gap-6 ' + (pace ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
          {cards.slice(pace ? 1 : 0).map(([key,title,summary,image]) =>
            <GuideCard key={key} href={url(key)} title={title} summary={summary} image={image} photo={key === 'pace' ? {position:'50% 72%'} : guestPhoto(key,lang)} action={key === 'pace' ? t.explore : read} />
          )}
        </div>
        <aside className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-sand p-7">
          <div><p className="font-semibold">{l.promise}</p><p>{rateLabel(0,lang)} · {rateLabel(1,lang)} USD</p></div>
          <a className="rounded-full bg-turquoise px-6 py-3 font-semibold text-gray-900" href={pace ? url('contact') : content.brand.cta.booking}>{pace ? l.ask : l.book} →</a>
        </aside>
      </div>
    </main>
  )
}
