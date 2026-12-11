import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { NavBar } from './NavBar'
import { Footer } from './Footer'
import { Section } from './Section'
import { Button } from './Button'
import { CallButton } from './CallButton'
import { BackToTop } from './BackToTop'
import { BreadcrumbJsonLd } from './JsonLd'
import { getDictionary } from '@/lib/i18n'
import { SITE, DEADLINES_SLUG, type Locale } from '@/lib/site'
import { buildCalendar, todayInKosovo, monthTitle, dayMonth, weekdayName, moveNote } from '@/lib/deadlinesCalendar'
import { cn } from '@/lib/cn'
import { pageSocial } from '@/lib/social'

const BASE_URL = SITE.url

// Each language has its own slug (/sq/afatet, /en/deadlines, /de/fristen).
// A route reached with the wrong language is redirected to the right slug.
export function ensureDeadlinesSlug(locale: Locale, slug: string) {
  if (DEADLINES_SLUG[locale] !== slug) redirect(`/${locale}/${DEADLINES_SLUG[locale]}`)
}

export function deadlinesMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale)
  const url = (l: Locale) => `${BASE_URL}/${l}/${DEADLINES_SLUG[l]}`
  return {
    title: { absolute: t.deadlines.metaTitle },
    description: t.deadlines.metaDescription,
    ...pageSocial({ locale, path: `/${DEADLINES_SLUG[locale]}`, title: t.deadlines.metaTitle, description: t.deadlines.metaDescription, page: 'afatet' }),
    alternates: {
      canonical: url(locale),
      languages: { en: url('en'), sq: url('sq'), de: url('de'), 'x-default': url('sq') },
    },
  }
}

export function DeadlinesPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const today = todayInKosovo()
  const months = buildCalendar(today, 3)
  const nextItem = months.flatMap((m) => m.items).find((i) => i.actual >= today)

  return (
    <main>
      <BreadcrumbJsonLd items={[
        { name: t.nav.home, url: `${BASE_URL}/${locale}` },
        { name: t.deadlines.h1, url: `${BASE_URL}/${locale}/${DEADLINES_SLUG[locale]}` },
      ]} />
      <NavBar locale={locale} t={t} />

      <Section container className="pt-12">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight text-primary dark:text-white md:text-4xl">{t.deadlines.h1}</h1>
          <p className="text-base text-primary-600 dark:text-primary-200 md:text-lg">{t.deadlines.intro}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {months.map((month) => (
            <section key={`${month.year}-${month.month}`} className="rounded-xl border border-primary-100 bg-white p-5 shadow-sm dark:border-primary-800 dark:bg-primary-900">
              <h2 className="mb-4 text-lg font-bold text-primary dark:text-white">{monthTitle(month.year, month.month, locale)}</h2>
              {month.items.length === 0 ? (
                <p className="text-sm text-primary-600 dark:text-primary-300">{t.deadlines.empty}</p>
              ) : (
                <ul className="space-y-3">
                  {month.items.map((item) => {
                    const isNext = nextItem?.actual === item.actual
                    const isPast = item.actual < today
                    const note = moveNote(item, locale)
                    return (
                      <li
                        key={item.id}
                        className={cn(
                          'rounded-lg border p-3',
                          isNext ? 'border-[#31aeff] bg-[#31aeff]/10 ring-1 ring-[#31aeff]' : 'border-primary-100 dark:border-primary-800',
                          isPast && 'opacity-60'
                        )}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                          <span className={cn('text-base font-bold', isNext ? 'text-primary dark:text-accent' : 'text-primary dark:text-white')}>
                            {dayMonth(item.actual, locale)}
                          </span>
                          <span className="text-xs text-primary-600 dark:text-primary-300">{weekdayName(item.actual, locale)}</span>
                        </div>
                        {isNext && (
                          <span className="mt-1 inline-block rounded-full bg-[#31aeff] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#050032]">{t.deadlines.next}</span>
                        )}
                        {isPast && (
                          <span className="mt-1 inline-block rounded-full bg-primary-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary-600 dark:bg-primary-800 dark:text-primary-300">{t.deadlines.passed}</span>
                        )}
                        <p className="mt-1 text-sm text-primary-700 dark:text-primary-200">{item.label[locale]}</p>
                        {note && <p className="mt-1 text-xs italic text-primary-600 dark:text-primary-300">{note}</p>}
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <Button as="a" href={`/${locale}#contact`}>{t.deadlines.cta}</Button>
          <p className="max-w-2xl text-sm text-primary-600 dark:text-primary-300">{t.deadlines.disclaimer}</p>
        </div>
      </Section>

      <Footer locale={locale} t={t} />
      <CallButton label={t.nav.call} />
      <BackToTop />
    </main>
  )
}
