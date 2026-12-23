// Open Graph and Twitter tags for every page, and the text drawn on each page's image.
import type { Metadata } from 'next'
import { getDictionary } from './i18n'
import { SITE, type Locale } from './site'
import { BUSINESS_SETUP } from './businessSetup'
import { FAQ_PAGE } from './faqPage'

export const OG_PAGES = ['home', 'kalkulatori', 'tvsh', 'afatet', 'team', 'resources', 'article', 'privacy', 'business', 'faq'] as const
export type OgPage = (typeof OG_PAGES)[number]

const OG_LOCALE: Record<Locale, string> = { sq: 'sq_AL', en: 'en_US', de: 'de_DE', tr: 'tr_TR' }

const KICKER: Record<OgPage, Record<Locale, string>> = {
  home: { sq: 'Kontabilitet, Tatime, Ekspertiza Financiare', en: 'Accounting, Tax, Financial Expertise', de: 'Buchhaltung, Steuern, Finanzgutachten', tr: 'Muhasebe, Vergi, Mali Bilirkişilik' },
  kalkulatori: { sq: 'Kalkulator falas', en: 'Free calculator', de: 'Kostenloser Rechner', tr: 'Ücretsiz hesaplayıcı' },
  tvsh: { sq: 'TVSH 18% dhe 8%', en: 'VAT 18% and 8%', de: 'MwSt. 18% und 8%', tr: 'KDV %18 ve %8' },
  afatet: { sq: 'Deklarimet në ATK', en: 'Filings with TAK', de: 'Erklärungen bei der ATK', tr: 'ATK beyannameleri' },
  team: { sq: 'Rreth nesh', en: 'About us', de: 'Über uns', tr: 'Hakkımızda' },
  resources: { sq: 'Udhëzime praktike', en: 'Practical guidance', de: 'Praktische Hinweise', tr: 'Pratik rehberler' },
  article: { sq: 'Artikull', en: 'Article', de: 'Artikel', tr: 'Makale' },
  privacy: { sq: 'Të dhënat tuaja', en: 'Your data', de: 'Ihre Daten', tr: 'Verileriniz' },
  faq: { sq: 'Pyetje e përgjigje', en: 'Questions and answers', de: 'Fragen und Antworten', tr: 'Sorular ve cevaplar' },
  business: { sq: 'Hapje biznesi në Kosovë', en: 'Business setup in Kosovo', de: 'Firmengründung im Kosovo', tr: "Kosova'da şirket kuruluşu" },
}

// Only fixed keys and existing article slugs are accepted, never free text, so the
// image endpoint cannot be used to put arbitrary words on a branded picture.
export function ogText(locale: Locale, page: OgPage, slug?: string): { title: string; kicker: string } {
  const t = getDictionary(locale)
  const article = page === 'article' ? t.resourcesData.find((a) => a.slug === slug) : undefined
  if (page === 'article' && !article) return ogText(locale, 'home')
  const title: Record<OgPage, string> = {
    home: t.hero.title,
    kalkulatori: t.calculator.h1,
    tvsh: t.tvsh.h1,
    afatet: t.deadlines.h1,
    team: `${t.credential.name}, ${t.team.credentialShort}`,
    resources: t.resources.title,
    article: article?.title ?? '',
    privacy: t.privacy.title,
    business: BUSINESS_SETUP[locale].h1,
    faq: FAQ_PAGE[locale].h1,
  }
  return { title: title[page], kicker: KICKER[page][locale] }
}

type Input = {
  locale: Locale
  /** path after the language, e.g. "/tvsh" ("" for the home page) */
  path: string
  title: string
  description: string
  page: OgPage
  slug?: string
}

// A page's openGraph replaces the parent's whole object, so everything is set here.
export function pageSocial({ locale, path, title, description, page, slug }: Input): Pick<Metadata, 'openGraph' | 'twitter'> {
  const image = {
    url: `/api/og?locale=${locale}&page=${page}${slug ? `&slug=${encodeURIComponent(slug)}` : ''}`,
    width: 1200,
    height: 630,
    alt: `${ogText(locale, page, slug).title} | ${SITE.name}`,
    type: 'image/png',
  }
  return {
    openGraph: {
      type: page === 'article' ? 'article' : 'website',
      title,
      description,
      url: `${SITE.url}/${locale}${path}`,
      siteName: SITE.name,
      locale: OG_LOCALE[locale],
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[locale]),
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image.url, alt: image.alt }] },
  }
}
