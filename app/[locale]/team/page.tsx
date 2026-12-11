import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import { Button } from '@/components/Button'
import { CredentialCard } from '@/components/CredentialCard'
import { CallButton } from '@/components/CallButton'
import { RevealController } from '@/components/RevealController'
import { BackToTop } from '@/components/BackToTop'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { getDictionary } from '@/lib/i18n'
import type { Metadata } from 'next'
import { SITE } from '@/lib/site'
import { pageSocial } from '@/lib/social'

type Props = { params: { locale: 'en' | 'sq' | 'de' } }

const BASE_URL = SITE.url

export default async function TeamPage({ params }: { params: Promise<Props['params']> }) {
  const { locale } = await params
  const t = getDictionary(locale)
  const member = t.team.members[0]

  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${BASE_URL}/${locale}` },
        { name: t.team.title, url: `${BASE_URL}/${locale}/team` },
      ]} />
      <NavBar locale={locale} t={t} />

      <Section container className="pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="reveal mb-3 text-sm font-semibold uppercase tracking-wider text-primary dark:text-accent">{t.team.badge}</p>
          <h1 className="reveal mb-4 text-4xl font-extrabold leading-tight text-primary dark:text-white md:text-5xl">{t.team.title}</h1>
          <p className="reveal text-lg text-primary-600 dark:text-primary-200">{t.team.intro}</p>
        </div>
      </Section>

      <Section container className="pt-0 sm:pt-0 md:pt-0">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div className="reveal flex justify-center">
            <CredentialCard name={t.credential.name} role={t.credential.role} company={t.credential.company} />
          </div>
          <div className="reveal">
            <h2 className="text-2xl font-bold text-primary dark:text-white">{member.name}</h2>
            <p className="mt-1 text-sm font-semibold text-primary dark:text-accent">{member.role}</p>
            <p className="mt-4 leading-relaxed text-primary-700 dark:text-primary-200">{member.bio}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {member.credentials.map((cred) => (
                <span key={cred} className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 dark:bg-primary-800 dark:text-primary-200">{cred}</span>
              ))}
            </div>
            <div className="mt-8">
              <Button as="a" href={`/${locale}#contact`}>{t.hero.primaryCta}</Button>
            </div>
          </div>
        </div>
      </Section>

      <Section container className="bg-primary-50 dark:bg-primary-900/50">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal mb-3 text-3xl font-bold text-primary dark:text-white">{t.team.valuesTitle}</h2>
          <p className="reveal text-primary-600 dark:text-primary-300">{t.team.valuesIntro}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.team.values.map((value) => (
            <div key={value.title} className="reveal rounded-xl border border-primary-100 bg-white p-6 text-center shadow-sm dark:border-primary-800 dark:bg-primary-900">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-primary dark:text-accent">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-primary dark:text-white">{value.title}</h3>
              <p className="text-sm text-primary-600 dark:text-primary-300">{value.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Footer locale={locale} t={t} />
      <CallButton label={t.nav.call} />
      <BackToTop />
      <RevealController />
    </main>
  )
}

export async function generateMetadata({ params }: { params: Promise<Props['params']> }): Promise<Metadata> {
  const { locale } = await params
  const t = getDictionary(locale)

  return {
    title: { absolute: t.team.metaTitle },
    description: t.team.metaDescription,
    keywords: t.team.metaKeywords,
    ...pageSocial({ locale, path: '/team', title: t.team.metaTitle, description: t.team.metaDescription, page: 'team' }),
    alternates: {
      canonical: `${BASE_URL}/${locale}/team`,
      languages: {
        'en': `${BASE_URL}/en/team`,
        'sq': `${BASE_URL}/sq/team`,
        'de': `${BASE_URL}/de/team`,
        'x-default': `${BASE_URL}/sq/team`,
      },
    },
  }
}
