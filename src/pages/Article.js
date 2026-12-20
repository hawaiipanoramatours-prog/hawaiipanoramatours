import { guestPhoto } from '../content/tips/photos.js'
import { createElement as h } from 'react'
import { tips } from '../content/tips/index.js'
import { rates, labels } from '../lib/markets.js'

const sources = {
  missouri: ['Battleship Missouri Memorial • Accessibility','https://ussmissouri.org/visit/accessibility'],
  passport: ['Pearl Harbor Historic Sites • USS Arizona Memorial','https://www.pearlharborhistoricsites.org/plan/uss-arizona-memorial'],
  dole: ['Dole Plantation • Pineapple Express','https://www.doleplantation.com/pineapple-express-train-tour/'],
  palace: ["ʻIolani Palace • Audio tours","https://www.iolanipalace.org/visit/tours-admission/self-led-audio-tours/"],
  north: ["North Shore • Go Hawaiʻi","https://www.gohawaii.com/islands/oahu/regions/north-shore"],
  valley: ["Waimea Valley • FAQ","https://www.waimeavalley.net/faq"],
  pali: ['Nuʻuanu Pali • Hawaiʻi State Parks','https://dlnr.hawaii.gov/dsp/parks/oahu/nuuanu-pali-state-wayside/'],
  tantalus: ['Puʻu ʻUalakaʻa • Hawaiʻi State Parks','https://dlnr.hawaii.gov/dsp/parks/oahu/puu-ualakaa-state-wayside/'],
  halona: ['Hālona • Hawaiʻi Magazine','https://www.hawaiimagazine.com/your-guide-to-hawaii-kai-on-oahu/'],
  harbor: ['Honolulu Harbor • Hawaiʻi Department of Transportation','https://hidot.hawaii.gov/harbors/visitor/'],
  access: ['Pearl Harbor • National Park Service','https://www.nps.gov/perl/planyourvisit/accessibility.htm'],
  program: ['USS Arizona Memorial • National Park Service','https://www.nps.gov/perl/uss-arizona-memorial-programs.htm'],
  arizonaVisit: ['USS Arizona Memorial • National Park Service','https://www.nps.gov/thingstodo/visit-the-uss-arizona-memorial.htm'],
  diamond: ['Diamond Head • Hawaiʻi State Parks','https://dlnr.hawaii.gov/dsp/parks/oahu/diamond-head-state-monument/'],
  makapuu: ['Makapuʻu • Hawaiʻi State Parks','https://dlnr.hawaii.gov/dsp/parks/oahu/kaiwi-state-scenic-shoreline/'],
  ocean: ['Hawaiʻi Ocean Safety','https://oceansafety.hawaii.gov/safety-in-the-ocean/'],
  turtle: ['NOAA Fisheries • Pacific Islands','https://www.fisheries.noaa.gov/pacific-islands/endangered-species-conservation/frequent-questions-sea-turtles-pacific-islands-region'],
  booking: ['Hawaii Panorama Tours • USD','https://booking.hawaiipanoramatours.com/']
}
const words = {
  en: ['More travel tips','Check the details','Private tour prices','Plan My Shore Excursion','Ask about your route'],
  de: ['Weitere Reisetipps','Aktuelle Hinweise','Preise für Privattouren','Meinen Landausflug planen','Ihre Route anfragen'],
  es: ['Más consejos de viaje','Consulta los detalles','Precios de tours privados','Planificar mi excursión en tierra','Consulta tu ruta']
}
function amounts(text,lang) {
  const [small,large] = rates.map(r=>r.usd)
  const values = {small,large,two:small/2,three:small/3,four:small/4,five:large/5,six:large/6}
  return text.replace(/\{(small|large|two|three|four|five|six)\}/g, (_,key) => {
    const n = values[key]
    const amount = n.toFixed(Number.isInteger(n) ? 0 : 2)
    return lang === 'en' ? '$' + amount : amount.replace('.',',') + ' USD'
  })
}

export default function Article({articleKey,lang,url}) {
  const photo = guestPhoto(articleKey,lang)
  const inlinePhoto = guestPhoto(({price:'pricingCouple',languages:'shaveIce'})[articleKey],lang)
  const item = tips[articleKey]
  const post = item[lang]
  const [more,details,price,port,ask] = words[lang]
  const link = 'inline-block py-2 text-teal-800 underline underline-offset-4 hover:text-teal-950'
  const heading = 'font-playfair text-2xl font-bold leading-tight sm:text-3xl'
  const button = articleKey === 'price' ? labels[lang].book : articleKey === 'cruise' ? port : ask
  const destination = articleKey === 'price' ? sources.booking[1] : url('contact')
  return h('main',{className:'bg-[#fffcf6] px-5 pb-20 pt-28 font-poppins leading-relaxed text-teal-950 [overflow-wrap:anywhere]'},
    h('article',{className:'mx-auto max-w-5xl'},
      h('a',{href:url('guides'),className:link},'← '+labels[lang].guides),
      h('header',{className:'my-6 grid overflow-hidden rounded-3xl bg-teal-950 text-white md:grid-cols-5'},
        h('div',{className:'my-auto p-7 sm:p-10 md:col-span-3'},
          h('p',{className:'mb-4 text-xs font-semibold uppercase tracking-widest text-teal-100'},'Hawaii Panorama Tours  /  Oʻahu'),
          h('h1',{className:'mb-6 font-playfair text-3xl font-bold leading-tight sm:text-5xl'},post.title),
          h('p',{className:'text-base leading-relaxed sm:text-lg'},amounts(post.answer,lang))),
        photo ? h('figure',{className:'relative my-auto md:col-span-2'},
          h('img',{className:'block w-full',src:photo.src,alt:photo.alt}),
          articleKey === 'pearl' && h('figcaption',{className:'bg-teal-950 px-4 py-3 text-sm text-white'}, {en:'USS Arizona Memorial, Pearl Harbor',de:'USS Arizona Memorial in Pearl Harbor',es:'Memorial del USS Arizona en Pearl Harbor'}[lang]))
        : h('img',{className:'h-48 w-full object-cover md:col-span-2 md:h-full',src:'/'+item.image,alt:''})),
      h('div',{className:'mx-auto max-w-3xl'},
        post.sections.map(([title,body],i)=>h('section',{key:i,className:'my-9'},
          h('h2',{className:heading},title),
          body.split('\n\n').map((paragraph,j)=>h('p',{key:j,className:'mt-3 text-base leading-8 text-gray-800'},amounts(paragraph,lang))),
          inlinePhoto && i === Math.floor(post.sections.length/2)-1 && h('figure',{className:'mt-9 mx-auto max-w-xl overflow-hidden rounded-3xl'},
            h('img',{src:inlinePhoto.src,alt:inlinePhoto.alt,loading:'lazy',decoding:'async',className:'block w-full h-auto'})))),
        h('aside',{className:'my-10 rounded-2xl bg-sand p-6 sm:p-8'},
          h('p',{className:heading},labels[lang].invitation),
          h('p',{className:'my-4'},labels[lang].promise),
          h('div',{className:'flex flex-wrap items-center gap-4'},
            h('a',{className:'inline-block rounded-3xl bg-teal-900 px-5 py-3 font-semibold text-white hover:bg-teal-800',href:destination},button+' →'),
            h('a',{className:link,href:url('services')},price),
            h('a',{className:link,href:url('pace')},labels[lang].pace))),
        h('nav',{'aria-label':more,className:'border-t border-teal-900/20 py-7'},
          h('h2',{className:heading},more),
          item.related.map(key=>h('div',{key},h('a',{className:link,href:url(key)},tips[key][lang].title+' →')))),
        h('footer',{className:'border-t border-teal-900/20 pt-6 text-sm'},
          h('h2',{className:'mb-2 font-semibold'},details),
          item.sources.map(key=>h('div',{key},h('a',{className:link,href:sources[key][1]},sources[key][0])))))))
}
