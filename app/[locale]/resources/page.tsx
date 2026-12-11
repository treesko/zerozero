import type { Metadata } from 'next'
import Link from 'next/link'
import { getDictionary } from '@/lib/i18n'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import { SITE } from '@/lib/site'
import { pageSocial } from '@/lib/social'

type Props = { params: { locale: 'en'|'sq'|'de' } }

const BASE_URL = SITE.url

export async function generateMetadata({ params }: { params: Promise<Props['params']> }): Promise<Metadata> {
  const { locale } = await params
  const t = getDictionary(locale)
  return {
    title: { absolute: `${t.resources.title} | ${t.brand}` },
    description: t.resources.intro,
    ...pageSocial({ locale, path: '/resources', title: `${t.resources.title} | ${t.brand}`, description: t.resources.intro, page: 'resources' }),
    alternates: {
      canonical: `${BASE_URL}/${locale}/resources`,
      languages: {
        'en': `${BASE_URL}/en/resources`,
        'sq': `${BASE_URL}/sq/resources`,
        'de': `${BASE_URL}/de/resources`,
        'x-default': `${BASE_URL}/sq/resources`,
      },
    },
  }
}

export default async function ResourcesPage({ params }: { params: Promise<Props['params']> }) {
  const { locale } = await params
  const t = getDictionary(locale)
  const list = t.resourcesData
  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${BASE_URL}/${locale}` },
        { name: t.resources.title, url: `${BASE_URL}/${locale}/resources` },
      ]} />
      <NavBar locale={locale} t={t} />
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-3 text-4xl font-extrabold text-primary dark:text-white">{t.resources.title}</h1>
          <p className="text-primary-600 dark:text-primary-300">{t.resources.intro}</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {list.map((a: any) => (
            <article key={a.slug} className="rounded-xl border border-primary-100 bg-white p-6 shadow-sm dark:border-primary-800 dark:bg-primary-900">
              <h2 className="mb-2 text-base font-semibold text-primary dark:text-white">
                <Link href={`/${locale}/resources/${a.slug}`} className="hover:underline">{a.title}</Link>
              </h2>
              <p className="mb-3 text-sm text-primary-600 dark:text-primary-300">{a.excerpt}</p>
              <Link href={`/${locale}/resources/${a.slug}`} className="text-sm font-semibold text-primary dark:text-accent hover:underline">{t.resources.readMore}</Link>
            </article>
          ))}
        </div>
      </Section>
      <Footer locale={locale} t={t} />
    </main>
  )
}
