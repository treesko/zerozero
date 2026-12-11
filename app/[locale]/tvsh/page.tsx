import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import VatCalculator from '@/components/VatCalculator'
import { ToolPage } from '@/components/ToolPage'
import { CallButton } from '@/components/CallButton'
import { BackToTop } from '@/components/BackToTop'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { getDictionary } from '@/lib/i18n'
import type { Metadata } from 'next'

type Props = { params: { locale: 'en' | 'sq' | 'de' } }

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.zerozero-ks.com'

export default async function TVSHPage({ params }: { params: Promise<Props['params']> }) {
  const { locale } = await params
  const t = getDictionary(locale)

  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${BASE_URL}/${locale}` },
        { name: t.tvsh.h1, url: `${BASE_URL}/${locale}/tvsh` },
      ]} />
      <NavBar locale={locale} t={t} />

      <Section container className="pt-12">
        <ToolPage copy={t.tvsh} contactHref={`/${locale}#contact`}>
          <VatCalculator lang={locale} />
        </ToolPage>
      </Section>

      <Footer locale={locale} t={t} />
      <CallButton label={t.nav.call} />
      <BackToTop />
    </main>
  )
}

export async function generateMetadata({ params }: { params: Promise<Props['params']> }): Promise<Metadata> {
  const { locale } = await params
  const t = getDictionary(locale)

  return {
    title: { absolute: t.tvsh.metaTitle },
    description: t.tvsh.metaDescription,
    keywords: t.tvsh.metaKeywords,
    alternates: {
      canonical: `${BASE_URL}/${locale}/tvsh`,
      languages: {
        'en': `${BASE_URL}/en/tvsh`,
        'sq': `${BASE_URL}/sq/tvsh`,
        'de': `${BASE_URL}/de/tvsh`,
        'x-default': `${BASE_URL}/sq/tvsh`,
      },
    },
  }
}
