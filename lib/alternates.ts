// canonical + hreflang for a page. `path` gives the part after /<lang> for each language
// (it differs only for the deadline calendar).
// A page without Turkish text (English fallback) points its Turkish URL's canonical to
// the English page and is left out of the hreflang list, so the two are not duplicates.
import { SITE, type Locale } from './site'
import { locales } from './i18n'

export function pageAlternates(locale: Locale, path: string | ((l: Locale) => string), opts: { trFallback?: boolean } = {}) {
  const p = (l: Locale) => (typeof path === 'string' ? path : path(l))
  const url = (l: Locale) => `${SITE.url}/${l}${p(l)}`
  const fallback = !!opts.trFallback
  const langs = locales.filter((l) => !(fallback && l === 'tr'))
  return {
    canonical: url(fallback && locale === 'tr' ? 'en' : locale),
    languages: { ...Object.fromEntries(langs.map((l) => [l, url(l)])), 'x-default': url('sq') },
  }
}
