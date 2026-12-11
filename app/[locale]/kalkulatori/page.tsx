import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import SalaryCalculator from '@/components/SalaryCalculator'
import { SalaryPageContent } from '@/components/SalaryPageContent'
import { CallButton } from '@/components/CallButton'
import { BackToTop } from '@/components/BackToTop'
import { BreadcrumbJsonLd, FAQPageJsonLd, WebPageJsonLd } from '@/components/JsonLd'
import { getDictionary } from '@/lib/i18n'
import type { Metadata } from 'next'

type Props = { params: { locale: 'en' | 'sq' | 'de' } }

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.zerozero-ks.com'

export default async function CalculatorPage({ params }: { params: Promise<Props['params']> }) {
  const { locale } = await params
  const t = getDictionary(locale)

  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${BASE_URL}/${locale}` },
        { name: t.nav.salaryCalc, url: `${BASE_URL}/${locale}/kalkulatori` },
      ]} />
      <WebPageJsonLd
        locale={locale}
        url={`${BASE_URL}/${locale}/kalkulatori`}
        name={t.calculator.h1}
        description={t.calculator.metaDescription}
      />
      <FAQPageJsonLd items={t.calculator.faq} />
      <NavBar locale={locale} t={t} />

      <Section container className="pt-12">
        <SalaryPageContent copy={t.calculator} contactHref={`/${locale}#contact`}>
          <SalaryCalculator lang={locale} />
        </SalaryPageContent>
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
    openGraph: {
      type: 'website',
      title: t.calculator.metaTitle,
      description: t.calculator.metaDescription,
      url: `${BASE_URL}/${locale}/kalkulatori`,
      siteName: t.brand,
      locale: { sq: 'sq_AL', en: 'en_US', de: 'de_DE' }[locale],
      images: [{ url: `/api/og?locale=${locale}`, width: 1200, height: 630, alt: t.calculator.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.calculator.metaTitle,
      description: t.calculator.metaDescription,
      images: [`/api/og?locale=${locale}`],
    },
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
