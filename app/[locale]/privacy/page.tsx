import type { Metadata } from 'next'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import { getDictionary } from '@/lib/i18n'

type Props = { params: { locale: 'en'|'sq'|'de' } }

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.zerozero-ks.com'

export async function generateMetadata({ params }: { params: Promise<Props['params']> }): Promise<Metadata> {
  const { locale } = await params
  const t = getDictionary(locale)
  return {
    title: { absolute: t.privacy.metaTitle },
    description: t.privacy.p1,
    alternates: {
      canonical: `${BASE_URL}/${locale}/privacy`,
      languages: {
        'en': `${BASE_URL}/en/privacy`,
        'sq': `${BASE_URL}/sq/privacy`,
        'de': `${BASE_URL}/de/privacy`,
        'x-default': `${BASE_URL}/sq/privacy`,
      },
    },
  }
}

export default async function PrivacyPage({ params }: { params: Promise<Props['params']> }) {
  const { locale } = await params
  const t = getDictionary(locale)
  return (
    <main>
      <NavBar locale={locale} t={t} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-4 text-4xl font-extrabold text-primary dark:text-white">{t.privacy.title}</h1>
          <p className="text-primary-700 dark:text-primary-200">{t.privacy.p1}</p>
          <p className="mt-4 text-primary-700 dark:text-primary-200">{t.privacy.p2}</p>
        </div>
      </Section>
      <Footer locale={locale} t={t} />
    </main>
  )
}
