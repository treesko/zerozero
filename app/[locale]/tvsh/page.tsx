import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import VatCalculator from '@/components/VatCalculator'
import { VatPageContent } from '@/components/VatPageContent'
import { CallButton } from '@/components/CallButton'
import { BackToTop } from '@/components/BackToTop'
import { BreadcrumbJsonLd, FAQPageJsonLd, WebPageJsonLd } from '@/components/JsonLd'
import { getDictionary } from '@/lib/i18n'
import type { Metadata } from 'next'
import { SITE } from '@/lib/site'
import { pageSocial } from '@/lib/social'

type Props = { params: { locale: 'en' | 'sq' | 'de' } }

const BASE_URL = SITE.url

export default async function TVSHPage({ params }: { params: Promise<Props['params']> }) {
  const { locale } = await params
  const t = getDictionary(locale)

  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${BASE_URL}/${locale}` },
        { name: t.nav.vatCalc, url: `${BASE_URL}/${locale}/tvsh` },
      ]} />
      <WebPageJsonLd locale={locale} url={`${BASE_URL}/${locale}/tvsh`} name={t.tvsh.h1} description={t.tvsh.metaDescription} />
      <FAQPageJsonLd items={t.tvsh.faq} />
      <NavBar locale={locale} t={t} />

      <Section container className="pt-12">
        <VatPageContent copy={t.tvsh} locale={locale}>
          <VatCalculator lang={locale} />
        </VatPageContent>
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
    ...pageSocial({ locale, path: '/tvsh', title: t.tvsh.metaTitle, description: t.tvsh.metaDescription, page: 'tvsh' }),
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
