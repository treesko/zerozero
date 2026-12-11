import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import { Button } from '@/components/Button'
import { ServiceCard } from '@/components/cards/ServiceCard'
import { ContactForm } from '@/components/ContactForm'
import { ContactInfo } from '@/components/ContactInfo'
import { CredentialCard } from '@/components/CredentialCard'
import { ToolCards } from '@/components/ToolCards'
import { HeroDeadlineCard } from '@/components/HeroDeadlineCard'
import { CallButton } from '@/components/CallButton'
import { RevealController } from '@/components/RevealController'
import { BackToTop } from '@/components/BackToTop'
import { FAQ } from '@/components/FAQ'
import { FAQPageJsonLd } from '@/components/JsonLd'
import { getDictionary } from '@/lib/i18n'
import type { Metadata } from 'next'

type Props = { params: { locale: 'en' | 'sq' | 'de' } }

const iconProps = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

// One icon per service, in the order of t.services.items.
const SERVICE_ICONS = [
  <svg key="books" {...iconProps}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>,
  <svg key="tax" {...iconProps}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M9 15l6-6" /><circle cx="9.5" cy="10.5" r=".5" /><circle cx="14.5" cy="14.5" r=".5" /></svg>,
  <svg key="payroll" {...iconProps}><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></svg>,
  <svg key="open" {...iconProps}><path d="M3 21h18" /><path d="M5 21V7l7-4 7 4v14" /><path d="M9 21v-6h6v6" /></svg>,
  <svg key="audit" {...iconProps}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /><path d="m8.5 11 2 2 3.5-3.5" /></svg>,
  <svg key="advice" {...iconProps}><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 5-6" /></svg>,
  <svg key="expert" {...iconProps}><path d="m12 3 8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7z" /><path d="m9 12 2 2 4-4" /></svg>,
]

const CheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
)

export default async function Page({ params }: { params: Promise<Props['params']> }) {
  const { locale } = await params
  const t = getDictionary(locale)
  return (
    <main id="home">
      <NavBar locale={locale} t={t} />

      {/* Hero */}
      <Section container className="pt-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="reveal">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary dark:text-accent">{t.hero.badge}</p>
            <h1 className="mb-4 text-4xl font-extrabold leading-tight text-primary dark:text-white md:text-5xl">{t.hero.title}</h1>
            <p className="mb-8 max-w-xl text-lg text-primary-600 dark:text-primary-200">{t.hero.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Button as="a" href={`/${locale}#contact`}>{t.hero.primaryCta}</Button>
              <Button as="a" href={`/${locale}#services`} variant="secondary">{t.hero.servicesCta}</Button>
            </div>
          </div>
          <div className="reveal">
            <HeroDeadlineCard locale={locale} t={t} />
          </div>
        </div>
      </Section>

      {/* Highlights strip */}
      <Section container className="py-8">
        <div className="reveal grid grid-cols-2 gap-6 rounded-xl border border-primary-100 bg-white p-6 text-sm shadow-sm dark:border-primary-800 dark:bg-primary-900 md:grid-cols-4">
          {t.highlights.map((h) => (
            <div key={h} className="flex flex-col items-center gap-2 text-center">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-primary dark:text-accent">
                <CheckIcon />
              </span>
              <div className="font-bold text-primary dark:text-white">{h}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section id="services">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal mb-3 text-3xl font-bold text-primary dark:text-white">{t.services.title}</h2>
          <p className="reveal text-primary-600 dark:text-primary-300">{t.services.intro}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((s, i) => (
            <ServiceCard key={s.title} title={s.title} description={s.desc} items={s.subs} icon={SERVICE_ICONS[i % SERVICE_ICONS.length]} />
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="reveal flex justify-center md:order-2">
            <CredentialCard name={t.credential.name} role={t.credential.role} company={t.credential.company} />
          </div>
          <div className="reveal md:order-1">
            <h2 className="mb-4 text-3xl font-bold text-primary dark:text-white">{t.about.title}</h2>
            <p className="mb-4 text-primary-700 dark:text-primary-200">{t.about.p1}</p>
            <p className="mb-6 text-primary-700 dark:text-primary-200">{t.about.p2}</p>
            <ul className="space-y-3">
              {t.about.bullets.map((item) => (
                <li key={item.title} className="flex items-start gap-3 text-primary-700 dark:text-primary-200">
                  <CheckIcon className="mt-1 flex-shrink-0 text-primary dark:text-accent" />
                  <span><strong className="font-semibold text-primary dark:text-white">{item.title}:</strong> {item.desc}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button as="a" href={`/${locale}/team`} variant="secondary">{t.hero.secondaryCta}</Button>
            </div>
          </div>
        </div>
      </Section>

      {/* How we start working together */}
      <Section id="process" className="bg-primary-50 dark:bg-primary-900/50">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal mb-3 text-3xl font-bold text-primary dark:text-white">{t.process.title}</h2>
          <p className="reveal text-primary-600 dark:text-primary-300">{t.process.intro}</p>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step, i) => (
            <li key={step.title} className="reveal rounded-xl border border-primary-100 bg-white p-6 shadow-sm dark:border-primary-800 dark:bg-primary-900">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-base font-bold text-[#050032]">{i + 1}</span>
              <h3 className="mb-2 text-base font-semibold text-primary dark:text-white">{step.title}</h3>
              <p className="text-sm text-primary-600 dark:text-primary-300">{step.desc.charAt(0).toUpperCase() + step.desc.slice(1)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Industries */}
      <Section id="industries">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal mb-3 text-3xl font-bold text-primary dark:text-white">{t.industries.title}</h2>
          <p className="reveal text-primary-600 dark:text-primary-300">{t.industries.intro}</p>
        </div>
        <ul className="reveal mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
          {t.industries.items.map((item) => (
            <li key={item} className="rounded-full border border-primary-100 bg-white px-4 py-2 text-sm font-medium text-primary-700 shadow-sm dark:border-primary-800 dark:bg-primary-900 dark:text-primary-200">
              {item}
            </li>
          ))}
          <li className="rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-primary dark:text-accent">{t.industries.more}</li>
        </ul>
      </Section>

      {/* Resources: tools first, then articles */}
      <Section id="resources" className="bg-primary-50 dark:bg-primary-900/50">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal mb-3 text-3xl font-bold text-primary dark:text-white">{t.resources.title}</h2>
          <p className="reveal text-primary-600 dark:text-primary-300">{t.resources.intro}</p>
        </div>
        <ToolCards locale={locale} t={t} className="mt-10" />
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.resourcesData.slice(0, 3).map((a) => (
            <article key={a.slug} className="reveal rounded-xl border border-primary-100 bg-white p-6 shadow-sm dark:border-primary-800 dark:bg-primary-900">
              <h3 className="mb-2 text-base font-semibold text-primary dark:text-white">{a.title}</h3>
              <p className="mb-3 text-sm text-primary-600 dark:text-primary-300">{a.excerpt}</p>
              <a href={`/${locale}/resources/${a.slug}`} className="text-sm font-semibold text-primary dark:text-accent hover:underline">{t.resources.readMore}</a>
            </article>
          ))}
        </div>
        <div className="reveal mx-auto mt-8 max-w-3xl text-center">
          <a href={`/${locale}/resources`} className="text-sm font-semibold text-primary dark:text-accent hover:underline">{t.resources.exploreAll}</a>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <FAQ title={t.faq.title} intro={t.faq.intro} items={t.faq.items} />
        <FAQPageJsonLd items={t.faq.items} />
      </Section>

      {/* Contact */}
      <Section id="contact" className="bg-primary-50 dark:bg-primary-900/50">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="reveal mb-3 text-3xl font-bold text-primary dark:text-white">{t.contact.title}</h2>
          <p className="reveal text-primary-600 dark:text-primary-300">{t.contact.intro}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ContactForm t={t} />
          <ContactInfo info={t.contact.info} />
        </div>
      </Section>

      <Footer locale={locale} t={t} />
      <CallButton label={t.nav.call} />
      <BackToTop />
      <RevealController />
    </main>
  )
}

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.zerozero-ks.com'

export async function generateMetadata({ params }: { params: Promise<Props['params']> }): Promise<Metadata> {
  const { locale } = await params
  const t = getDictionary(locale)

  const localeToOg: Record<string, string> = {
    en: 'en_US',
    sq: 'sq_AL',
    de: 'de_DE',
  }

  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    keywords: t.metaKeywords,
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        'en': `${BASE_URL}/en`,
        'sq': `${BASE_URL}/sq`,
        'de': `${BASE_URL}/de`,
        'x-default': `${BASE_URL}/sq`,
      },
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: `${BASE_URL}/${locale}`,
      siteName: t.brand,
      locale: localeToOg[locale] || 'en_US',
      alternateLocale: Object.entries(localeToOg)
        .filter(([l]) => l !== locale)
        .map(([, og]) => og),
      images: [
        {
          url: `/api/og?locale=${locale}`,
          width: 1200,
          height: 630,
          alt: `${t.brand}. ${t.slogan}`,
        },
      ],
    },
  }
}
