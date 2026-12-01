import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import SalaryCalculator from '@/components/SalaryCalculator'
import { ToolPage } from '@/components/ToolPage'
import { CallButton } from '@/components/CallButton'
import { BackToTop } from '@/components/BackToTop'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { getDictionary } from '@/lib/i18n'
import type { Metadata } from 'next'

type Props = { params: { locale: 'en' | 'sq' | 'de' } }

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://zerozero-ks.com'

export default async function CalculatorPage({ params }: { params: Promise<Props['params']> }) {
  const { locale } = await params
  const t = getDictionary(locale)

  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${BASE_URL}/${locale}` },
        { name: t.calculator.h1, url: `${BASE_URL}/${locale}/kalkulatori` },
      ]} />
      <NavBar locale={locale} t={t} />

      <Section container className="pt-12">
        <ToolPage copy={t.calculator} contactHref={`/${locale}#contact`}>
          <SalaryCalculator lang={locale} />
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
    title: { absolute: t.calculator.metaTitle },
    description: t.calculator.metaDescription,
    keywords: t.calculator.metaKeywords,
    alternates: {
      canonical: `${BASE_URL}/${locale}/kalkulatori`,
      languages: {
        'en': `${BASE_URL}/en/kalkulatori`,
        'sq': `${BASE_URL}/sq/kalkulatori`,
        'de': `${BASE_URL}/de/kalkulatori`,
        'x-default': `${BASE_URL}/sq/kalkulatori`,
      },
    },
  }
}
