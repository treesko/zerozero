import { MetadataRoute } from 'next'
import { locales, getDictionary } from '@/lib/i18n'
import { SITE, DEADLINES_SLUG, type Locale } from '@/lib/site'
import { ARTICLE_HAS_TR } from '@/lib/seoTexts'

const BASE_URL = SITE.url

type Page = {
  path: (l: Locale) => string
  changeFrequency: 'weekly' | 'monthly' | 'yearly'
  priority: number
  // true: there is no Turkish text yet, so the Turkish URL is not listed
  noTurkish?: boolean
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = []

  // Resource slugs come from the English dictionary (same in every language).
  const resourceSlugs = getDictionary('en').resourcesData.map((r) => r.slug)

  const pages: Page[] = [
    { path: () => '', changeFrequency: 'weekly', priority: 1 },
    { path: () => '/business-setup', changeFrequency: 'monthly', priority: 0.9 },
    { path: () => '/faq', changeFrequency: 'monthly', priority: 0.8 },
    { path: () => '/team', changeFrequency: 'monthly', priority: 0.7 },
    { path: () => '/kalkulatori', changeFrequency: 'monthly', priority: 0.8, noTurkish: true },
    { path: () => '/tvsh', changeFrequency: 'monthly', priority: 0.8, noTurkish: true },
    { path: (l) => `/${DEADLINES_SLUG[l]}`, changeFrequency: 'weekly', priority: 0.8 },
    { path: () => '/resources', changeFrequency: 'weekly', priority: 0.8, noTurkish: true },
    ...resourceSlugs.map((slug): Page => ({ path: () => `/resources/${slug}`, changeFrequency: 'monthly', priority: 0.6, noTurkish: !ARTICLE_HAS_TR.has(slug) })),
    { path: () => '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  ]

  for (const page of pages) {
    const langs = locales.filter((l) => !(page.noTurkish && l === 'tr'))
    for (const locale of langs) {
      routes.push({
        url: `${BASE_URL}/${locale}${page.path(locale)}`,
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: {
          languages: Object.fromEntries(langs.map((l) => [l, `${BASE_URL}/${l}${page.path(l)}`])),
        },
      })
    }
  }

  return routes
}
