import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Article from '../src/pages/Article.js'
import { tips } from '../src/content/tips/index.js'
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
    const article = tips[key] ? renderToStaticMarkup(createElement(Article, {
      articleKey:key, lang, url:page => publicUrl(page,lang)
    })) : ''
    const html = shell.replace('<div id="root"></div>', () => '<div id="root">' + article + '</div>').replace(/<html lang="[^"]+">/, '<html lang="' + lang + '">')
      .replace(/<title>.*?<\/title>/, tags.join('\n    '))
    if (!html.includes('rel="canonical"')) throw new Error('Missing head for ' + key)
    if (tips[key] && !html.includes('<article')) throw new Error('Missing article: ' + key)
    writeFileSync('dist/market-pages/' + lang + '-' + key + '.html',html)
  }
}
