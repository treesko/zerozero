import { pageAlternates } from '@/lib/alternates'
import type { Locale } from '@/lib/site'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getDictionary } from '@/lib/i18n'
import { ArticleJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import { SITE } from '@/lib/site'
import { pageSocial } from '@/lib/social'
import { ARTICLE_DATES } from '@/lib/articleDates'
import { YEAR_END_SLUG, YEAR_END_ARTICLE, ARTICLE_HAS_TR, ARTICLE_DESCRIPTION } from '@/lib/seoTexts'

type Props = { params: { locale: Locale, slug: string } }

const BASE_URL = SITE.url

export function generateStaticParams() {
  const locales: Array<Locale> = ['en','sq','de','tr']
  return locales.flatMap(locale => {
    const t = getDictionary(locale)
    return t.resourcesData.map((r: any) => ({ locale, slug: r.slug }))
  })
}

export async function generateMetadata({ params }: { params: Promise<Props['params']> }): Promise<Metadata> {
  const { locale, slug } = await params
  const t = getDictionary(locale)
  const article = t.resourcesData.find((r: any) => r.slug === slug)
  if (!article) return { title: { absolute: `${t.resources.title} | ${t.brand}` } }
  const seo = slug === YEAR_END_SLUG ? YEAR_END_ARTICLE[locale] : undefined
  const title = seo?.title ?? `${article.title} | ${t.brand}`
  const description = seo?.description ?? ARTICLE_DESCRIPTION[slug]?.[locale] ?? article.excerpt
  return {
    title: { absolute: title },
    description,
    ...pageSocial({ locale, path: `/resources/${slug}`, title, description, page: 'article', slug }),
    alternates: pageAlternates(locale, `/resources/${slug}`, { trFallback: !ARTICLE_HAS_TR.has(slug) }),
  }
}

export default async function ResourcePage({ params }: { params: Promise<Props['params']> }) {
  const { locale, slug } = await params
  const t = getDictionary(locale)
  const article = t.resourcesData.find((r: any) => r.slug === slug)
  if (!article) notFound()
  const seo = slug === YEAR_END_SLUG ? YEAR_END_ARTICLE[locale] : undefined
  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${BASE_URL}/${locale}` },
        { name: t.resources.title, url: `${BASE_URL}/${locale}/resources` },
        { name: article.title, url: `${BASE_URL}/${locale}/resources/${slug}` },
      ]} />
      <ArticleJsonLd
        title={seo?.h1 ?? article.title}
        description={seo?.description ?? ARTICLE_DESCRIPTION[slug]?.[locale] ?? article.excerpt}
        url={`${BASE_URL}/${locale}/resources/${slug}`}
        datePublished={ARTICLE_DATES[slug].published}
        dateModified={ARTICLE_DATES[slug].modified}
      />
      <NavBar locale={locale} t={t} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <Link href={`/${locale}/resources`} className="text-sm font-medium text-primary dark:text-accent hover:underline">&larr; {t.resources.title}</Link>
          <h1 className="mt-4 text-4xl font-extrabold text-primary dark:text-white">{seo?.h1 ?? article.title}</h1>
          <div className="prose prose-slate mt-6 max-w-none dark:prose-invert">
            {seo ? (
              <>
                <p>{seo.intro}</p>
                {seo.steps.map((s, i) => (
                  <section key={s.title}>
                    <h2>{i + 1}. {s.title}</h2>
                    <p>{s.text}</p>
                  </section>
                ))}
                <p>
                  {seo.outro.split(/(\+383 49 140 450|info@zerozero-ks\.com)/).map((part, i) =>
                    part === '+383 49 140 450' ? <a key={i} href="tel:+38349140450">{part}</a>
                    : part === 'info@zerozero-ks.com' ? <a key={i} href="mailto:info@zerozero-ks.com">{part}</a>
                    : part
                  )}
                </p>
              </>
            ) : (
              <p>{article.content}</p>
            )}
          </div>
        </div>
      </Section>
      <Footer locale={locale} t={t} />
    </main>
  )
}
