export function localize(lang, de, en, es) {
  if (lang === 'es') return es
  return lang === 'en' ? en : de
}
