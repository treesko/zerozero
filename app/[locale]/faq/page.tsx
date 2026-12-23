import type { Metadata } from 'next'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import { CallButton } from '@/components/CallButton'
import { BackToTop } from '@/components/BackToTop'
import { BreadcrumbJsonLd, FAQPageJsonLd, WebPageJsonLd } from '@/components/JsonLd'
import { getDictionary } from '@/lib/i18n'
import { SITE, type Locale } from '@/lib/site'
import { FAQ_PAGE } from '@/lib/faqPage'
import { pageSocial } from '@/lib/social'
import { pageAlternates } from '@/lib/alternates'

type Params = Promise<{ locale: Locale }>

const card = 'rounded-xl border border-primary-100 bg-white p-5 shadow-sm dark:border-primary-800 dark:bg-primary-900 sm:p-7'

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params
  const t = getDictionary(locale)
  const c = FAQ_PAGE[locale]
  const url = `${SITE.url}/${locale}/faq`
  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${SITE.url}/${locale}` },
        { name: c.navLabel, url },
      ]} />
      <WebPageJsonLd locale={locale} url={url} name={c.h1} description={c.metaDescription} />
      <FAQPageJsonLd items={c.faq} />
      <NavBar locale={locale} t={t} />
      <Section container className="pt-12">
        <div className="mx-auto w-full max-w-3xl min-w-0">
          <h1 className="mb-8 text-center text-3xl font-extrabold leading-tight text-primary dark:text-white md:text-4xl">{c.h1}</h1>
          <section className={card}>
            {c.faq.map((item) => (
              <div key={item.question} className="border-b border-primary-100 py-4 first:pt-0 last:border-b-0 last:pb-0 dark:border-primary-800">
                <h2 className="mb-2 text-lg font-semibold text-primary dark:text-white">{item.question}</h2>
                <p className="text-primary-700 dark:text-primary-200">{item.answer}</p>
              </div>
            ))}
          </section>
          <p className="mt-6 text-center text-primary-700 dark:text-primary-200">
            {c.contactLabel}: <a href={SITE.phoneHref} className="font-semibold underline">{SITE.phoneIntl}</a>, <a href={SITE.emailHref} className="font-semibold underline">{SITE.email}</a>
          </p>
        </div>
      </Section>
      <Footer locale={locale} t={t} />
      <CallButton label={t.nav.call} />
      <BackToTop />
    </main>
  )
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  const c = FAQ_PAGE[locale]
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    ...pageSocial({ locale, path: '/faq', title: c.metaTitle, description: c.metaDescription, page: 'faq' }),
    alternates: pageAlternates(locale, '/faq'),
  }
}
