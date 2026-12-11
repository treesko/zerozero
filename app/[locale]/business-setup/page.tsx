import type { Metadata } from 'next'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import { CallButton } from '@/components/CallButton'
import { BackToTop } from '@/components/BackToTop'
import { BusinessSetupPage } from '@/components/BusinessSetupPage'
import { BreadcrumbJsonLd, FAQPageJsonLd, WebPageJsonLd } from '@/components/JsonLd'
import { getDictionary } from '@/lib/i18n'
import { SITE, type Locale } from '@/lib/site'
import { BUSINESS_SETUP } from '@/lib/businessSetup'
import { pageSocial } from '@/lib/social'
import { pageAlternates } from '@/lib/alternates'

type Params = Promise<{ locale: Locale }>

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params
  const t = getDictionary(locale)
  const c = BUSINESS_SETUP[locale]
  const url = `${SITE.url}/${locale}/business-setup`
  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${SITE.url}/${locale}` },
        { name: c.breadcrumb, url },
      ]} />
      <WebPageJsonLd locale={locale} url={url} name={c.h1} description={c.metaDescription} />
      <FAQPageJsonLd items={c.faq} />
      <NavBar locale={locale} t={t} />
      <Section container className="pt-12">
        <BusinessSetupPage locale={locale} />
      </Section>
      <Footer locale={locale} t={t} />
      <CallButton label={t.nav.call} />
      <BackToTop />
    </main>
  )
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  const c = BUSINESS_SETUP[locale]
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    keywords: c.keywords,
    ...pageSocial({ locale, path: '/business-setup', title: c.metaTitle, description: c.metaDescription, page: 'business' }),
    alternates: pageAlternates(locale, '/business-setup'),
  }
}
