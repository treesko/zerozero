import { SITE, DEADLINES_SLUG, type Locale } from '@/lib/site'
import type { Dict } from '@/lib/i18n'

type Copy = Dict['tvsh']

const h2 = 'mb-3 text-2xl font-bold text-primary dark:text-white'
const h3 = 'mb-1 mt-5 text-lg font-semibold text-primary dark:text-white'
const text = 'text-primary-700 dark:text-primary-200'
const card = 'rounded-xl border border-primary-100 bg-white p-5 shadow-sm dark:border-primary-800 dark:bg-primary-900 sm:p-7'
const link = 'font-semibold text-primary underline underline-offset-2 dark:text-accent'

// Server-rendered content of the VAT calculator page. The calculator itself is
// passed in as children and is not changed here.
export function VatPageContent({ copy, locale, children }: { copy: Copy; locale: Locale; children: React.ReactNode }) {
  const { how, examples, services, sources } = copy
  const hrefs = {
    services: `/${locale}#services`,
    deadlines: `/${locale}/${DEADLINES_SLUG[locale]}`,
    salary: `/${locale}/kalkulatori`,
  }
  return (
    <div className="mx-auto w-full max-w-5xl min-w-0">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="mb-4 text-3xl font-extrabold leading-tight text-primary dark:text-white md:text-4xl">{copy.h1}</h1>
        {copy.intro.map((p) => (
          <p key={p} className="mt-2 text-base text-primary-600 dark:text-primary-200">{p}</p>
        ))}
      </header>

      <div className="mt-8 w-full min-w-0 overflow-hidden">{children}</div>

      <article className="mx-auto mt-12 max-w-3xl space-y-8">
        <section className={card}>
          <h2 className={h2}>{how.title}</h2>
          <p className={text}>{how.intro}</p>
          {how.ways.map((way) => (
            <div key={way.title}>
              <h3 className={h3}>{way.title}</h3>
              <p className="font-semibold text-primary dark:text-white">{way.formula}</p>
              <p className={`mt-1 ${text}`}>{way.text}</p>
            </div>
          ))}
        </section>

        <section className={card}>
          <h2 className={h2}>{examples.title}</h2>
          <p className={`text-sm ${text}`}>{examples.note}</p>
          <table className={`zz-stack mt-3 w-full text-left text-sm ${text}`}>
            <thead>
              <tr className="border-b border-primary-200 dark:border-primary-700">
                {examples.columns.map((col) => (
                  <th key={col} scope="col" className="py-2 pr-2 font-semibold text-primary dark:text-white">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {examples.rows.map((row) => (
                <tr key={row.join('|')} className="border-b border-primary-100 dark:border-primary-800">
                  {row.map((cell, i) => (
                    <td key={i} data-label={examples.columns[i]} className="py-2 pr-2">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className={card}>
          <h2 className={h2}>{copy.faqTitle}</h2>
          {copy.faq.map((item) => (
            <details key={item.question} className="border-b border-primary-100 py-3 last:border-b-0 dark:border-primary-800">
              <summary className="cursor-pointer text-primary dark:text-white">
                <h3 className="inline text-base font-semibold">{item.question}</h3>
              </summary>
              <p className={`mt-2 ${text}`}>{item.answer}</p>
            </details>
          ))}
          <p className={`mt-4 text-sm ${text}`}>
            <a href={hrefs.deadlines} className={link}>{copy.links.deadlines}</a>
            {' · '}
            <a href={hrefs.salary} className={link}>{copy.links.salary}</a>
          </p>
        </section>

        <section className="rounded-xl bg-gradient-to-br from-[#185b9e] to-[#050032] p-6 text-white sm:p-8">
          <h2 className="mb-3 text-2xl font-bold">{services.title}</h2>
          <p className="text-white/90">{services.intro}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {services.items.map((item) => (
              <li key={item}>
                <a href={hrefs.services} className="underline underline-offset-2">{item}</a>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <a href={`/${locale}#contact`} className="inline-flex w-full justify-center rounded-md bg-[#31aeff] px-5 py-3 text-center text-sm font-semibold text-[#050032] transition-transform hover:-translate-y-0.5 sm:w-auto">{services.button}</a>
          </div>
          <p className="mt-4 text-sm">
            <a href={SITE.phoneHref} className="underline">{SITE.phoneDisplay}</a>
            {' · '}
            <a href={SITE.emailHref} className="underline">{SITE.email}</a>
          </p>
        </section>

        <section className={card}>
          <h2 className="mb-3 text-lg font-bold text-primary dark:text-white">{sources.title}</h2>
          <ul className="space-y-1 text-sm">
            {sources.links.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener" className={link}>{s.label}</a>
              </li>
            ))}
          </ul>
          <p className={`mt-4 text-sm ${text}`}>{sources.author}</p>
        </section>
      </article>
    </div>
  )
}
