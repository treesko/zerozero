import { DEADLINES_SLUG, SITE, type Locale } from '@/lib/site'
import { todayInKosovo, upcomingByDate, dayMonth, weekdayName } from '@/lib/deadlinesCalendar'
import { parseIso } from '@/lib/workingDays'
import { PhoneIcon } from './NavBar'

type Dict = any

function daysBetween(from: string, to: string): number {
  const a = parseIso(from)
  const b = parseIso(to)
  return Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86400000)
}

// Home page hero card: the next tax deadline (live from the deadline calendar),
// the two after it, quick links to the calculators, and the phone number.
export function HeroDeadlineCard({ locale, t }: { locale: Locale; t: Dict }) {
  const today = todayInKosovo()
  const [next, ...later] = upcomingByDate(today, 3)
  const base = `/${locale}`
  const c = t.heroCard

  const days = next ? daysBetween(today, next.date) : 0
  const when = days === 0 ? c.today : days === 1 ? c.tomorrow : c.inDays.replace('{n}', String(days))

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-subtle dark:border-primary-800 dark:bg-primary-900">
      {next && (
        <div className="relative overflow-hidden bg-gradient-to-br from-[#185b9e] to-[#050032] p-6 text-white sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" aria-hidden="true" />
          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-white">{c.label}</span>
            <span className="rounded-full bg-[#31aeff] px-3 py-1 text-xs font-semibold text-[#050032]">{when}</span>
          </div>
          <p className="relative mt-3 text-3xl font-extrabold leading-tight">
            {dayMonth(next.date, locale)}
            <span className="ml-2 text-base font-medium text-white/90">{weekdayName(next.date, locale)}</span>
          </p>
          <ul className="relative mt-3 space-y-1.5">
            {next.items.map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-sm text-white/90">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#31aeff]" aria-hidden="true" />
                <span>{item.label[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="p-6 sm:p-7">
        {later.length > 0 && (
          <>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-300">{c.then}</p>
            <ul className="mt-3 space-y-2">
              {later.map((g) => (
                <li key={g.date} className="flex items-baseline gap-3 text-sm">
                  <span className="w-24 flex-shrink-0 font-bold text-primary dark:text-white">{dayMonth(g.date, locale)}</span>
                  <span className="text-primary-700 dark:text-primary-200">{g.items.map((i) => i.short[locale]).join(', ')}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <a href={`${base}/${DEADLINES_SLUG[locale]}`} className="mt-4 inline-block text-sm font-semibold text-primary dark:text-accent hover:underline">
          {c.viewAll}
        </a>

        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-primary-100 pt-5 dark:border-primary-800">
          <a href={`${base}/kalkulatori`} className="rounded-lg bg-primary-50 px-3 py-2.5 text-center text-sm font-semibold text-primary transition-colors hover:bg-primary-100 dark:bg-primary-800 dark:text-white dark:hover:bg-primary-700">
            {t.nav.salaryCalc}
          </a>
          <a href={`${base}/tvsh`} className="rounded-lg bg-primary-50 px-3 py-2.5 text-center text-sm font-semibold text-primary transition-colors hover:bg-primary-100 dark:bg-primary-800 dark:text-white dark:hover:bg-primary-700">
            {t.nav.vatCalc}
          </a>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-primary-600 dark:text-primary-300">
          <a href={SITE.phoneHref} className="inline-flex items-center gap-2 font-semibold text-primary hover:text-accent dark:text-white">
            <PhoneIcon />
            {SITE.phoneDisplay}
          </a>
          <span>{t.contact.info.hoursValue}</span>
        </div>
      </div>
    </div>
  )
}
