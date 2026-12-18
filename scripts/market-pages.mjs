import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { markets, metadata, publicUrl } from '../src/lib/markets.js'

const shell = readFileSync('dist/index.html', 'utf8')
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
mkdirSync('dist/market-pages', { recursive:true })
for (const [key, translations] of Object.entries(metadata)) {
  for (const lang of markets) {
    const [title, description] = translations[lang]
    const tags = [
      '<title>' + escape(title) + ' | Hawaii Panorama Tours</title>',
      '<meta data-hpt-seo name="description" content="' + escape(description) + '">',
      '<link data-hpt-seo rel="canonical" href="' + publicUrl(key,lang) + '">',
      ...[...markets,'x-default'].map(code =>
        '<link data-hpt-seo rel="alternate" hreflang="' + code + '" href="' + publicUrl(key,code === 'x-default' ? 'en' : code) + '">')
    ]
    const html = shell.replace(/<html lang="[^"]+">/, '<html lang="' + lang + '">')
      .replace(/<title>.*?<\/title>/, tags.join('\n    '))
    if (!html.includes('rel="canonical"')) throw new Error('Missing head for ' + key)
    writeFileSync('dist/market-pages/' + lang + '-' + key + '.html',html)
  }
}
