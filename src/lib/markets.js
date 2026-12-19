import { tips } from '../content/tips/index.js'
export const rates = [
  { size: '1–4', usd: 550 },
  { size: '5–6', usd: 750 },
]
export function rateLabel(index, lang) {
  const { size, usd } = rates[index]
  return size + ' ' + ({ en: 'guests', de: 'Gäste', es: 'personas' })[lang] + ' · $' + usd
}

export const markets = ['en', 'de', 'es']
const com = 'www.hawaiipanoramatours.com'
const german = 'www.hawaiipanoramatours.de'
const paths = {
  guides: { en: '/oahu-travel-tips', de: '/oahu-reisetipps', es: '/es/consejos-de-viaje-oahu' },
  pace: { en: '/oahu-tours-limited-mobility', de: '/oahu-tour-mit-wenig-fusswegen', es: '/es/oahu-con-menos-caminatas' },
}
export function pathFor(key, lang) {
  if (paths[key]) return paths[key][lang]
  if (key === 'home') return lang === 'es' ? '/es' : '/'
  return (lang === 'es' ? '/es' : '') + '/' + key
}
export function publicUrl(key, lang) {
  return 'https://' + (lang === 'de' ? german : com) + pathFor(key, lang)
}
export function isPreview(host) {
  return ![com, german, com.slice(4), german.slice(4)].includes(host)
}
export function language(host, path) {
  if (host === german || host === german.slice(4)) return 'de'
  if (isPreview(host) && /^\/de(\/|$)/.test(path)) return 'de'
  return /^\/es(\/|$)/.test(path) ? 'es' : 'en'
}
export function linkFor(key, lang, host = window.location.hostname) {
  const path = pathFor(key, lang)
  if (isPreview(host)) return (lang === 'de' ? '/de' : '') + path
  return (language(host, '/') === 'de') === (lang === 'de') ? path : publicUrl(key, lang)
}
export const labels = {
  en: { guides: 'Oʻahu Travel Tips', promise: 'Your tour is guaranteed in your choice of English, German or Spanish.', pace: 'Mobility-Friendly Tours', invitation: 'Explore Oʻahu at your own pace', ask: 'Plan your day with Nasia', book: 'Check availability' },
  de: { guides: 'Oʻahu-Reisetipps', promise: 'Ihre private Tour findet auf Wunsch garantiert auf Deutsch statt.', pace: 'Touren bei eingeschränkter Mobilität', invitation: 'Entdecken Sie Oʻahu in Ihrem eigenen Tempo', ask: 'Ihre Tour mit Nasia planen', book: 'Verfügbarkeit prüfen (Englisch)' },
  es: { guides: 'Consejos de viaje para Oʻahu', promise: 'Si eliges español, te garantizo que toda la visita será en español.', pace: 'Tours para personas con movilidad reducida', invitation: 'Descubre Oʻahu a tu ritmo', ask: 'Planifica tu día con Nasia', book: 'Ver disponibilidad (en inglés)' },
}

export const metadata = {
  home: {
    en: ['Private Oʻahu Tours With a Local Guide', 'Explore Oʻahu with Nasia, private transportation and a route designed for your group. Choose English, German or Spanish.'],
    de: ['Private Oʻahu-Inselrundfahrt auf Deutsch', 'Entdecken Sie Oʻahu mit Nasia auf einer privaten Tour auf Deutsch. Individuelle Route und privater Transport für bis zu sechs Gäste.'],
    es: ['Tour privado por Oʻahu en español', 'Explora Oʻahu con Nasia en español. Transporte privado y un itinerario a tu medida para grupos de hasta seis personas.'],
  },
  services: {
    en: ['Private Oʻahu Tour Prices & Planning', 'Compare group prices for one to six guests and explore personalized trip planning.'],
    de: ['Preise für private Oʻahu-Touren', 'Vergleichen Sie die Gruppenpreise für ein bis sechs Gäste und planen Sie Ihren Tag auf Oʻahu.'],
    es: ['Precios de tours privados en Oʻahu', 'Compara precios por grupo de una a seis personas y planifica tu día en la isla.'],
  },
  about: {
    en: ['Meet Nasia, Your Oʻahu Guide', 'Meet the guide behind Hawaii Panorama Tours and discover how she plans your private day.'],
    de: ['Nasia, Ihre Reiseleiterin auf Oʻahu', 'Lernen Sie Nasia kennen und erfahren Sie, wie Ihre private Tour auf Oʻahu entsteht.'],
    es: ['Conoce a Nasia, tu guía en Oʻahu', 'Descubre cómo Nasia organiza un día en Oʻahu según tus intereses.'],
  },
  contact: {
    en: ['Plan a Private Tour With Nasia', 'Share your dates, group size and preferred tour language for your Oʻahu trip.'],
    de: ['Kontakt und Touranfrage für Oʻahu', 'Teilen Sie Nasia Ihren Reisetermin, die Gruppengröße und Ihre gewünschte Toursprache mit.'],
    es: ['Consulta tu tour privado por Oʻahu', 'Cuéntale a Nasia tus fechas, el tamaño de tu grupo y el idioma que prefieres para tu tour.'],
  },
  guides: {
    en: ['Oʻahu Travel Tips & Local Insights', 'Get local tips from Nasia for exploring Oʻahu at your own pace. Compare private tour prices, choose your language and plan shorter walks.'],
    de: ['Oʻahu-Reisetipps von Ihrer Reiseleiterin vor Ort', 'Nasia gibt Tipps für Ihre private Oʻahu-Tour. Vergleichen Sie Gruppenpreise, wählen Sie Ihre Toursprache und planen Sie kurze Fußwege.'],
    es: ['Consejos de viaje para Oʻahu de tu guía local', 'Planifica tu visita a Oʻahu con los consejos de Nasia. Compara precios por grupo, elige el idioma del tour y descubre cómo caminar menos.'],
  },
  pace: {
    en: ['Private Oʻahu Tours for Travelers With Limited Mobility', 'Explore Oʻahu at your own pace. Plan shorter walks, scenic stops and rest breaks with Nasia. Ask about vehicle access and space for mobility aids.'],
    de: ['Private Oʻahu-Tour bei eingeschränkter Mobilität', 'Planen Sie kurze Wege und Pausen. Klären Sie vor der Buchung den Fahrzeugeinstieg und Platz für Gehhilfen.'],
    es: ['Tour privado por Oʻahu para personas con movilidad reducida', 'Planifica paradas con recorridos cortos y descansos. Consulta el acceso al vehículo y el espacio disponible antes de reservar.'],
  },
}

for (const [key, article] of Object.entries(tips)) {
  paths[key] = {}
  metadata[key] = {}
  for (const lang of markets) {
    const {slug,title,description} = article[lang]
    paths[key][lang] = paths.guides[lang] + '/' + slug
    metadata[key][lang] = [title,description]
  }
}
