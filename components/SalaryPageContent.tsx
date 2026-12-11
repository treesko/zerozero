import { SITE } from '@/lib/site'
import type { Dict } from '@/lib/i18n'

type Copy = Dict['calculator']

const h2 = 'mb-3 text-2xl font-bold text-primary dark:text-white'
const h3 = 'mb-2 mt-5 text-lg font-semibold text-primary dark:text-white'
const text = 'text-primary-700 dark:text-primary-200'
const card = 'rounded-xl border border-primary-100 bg-white p-5 shadow-sm dark:border-primary-800 dark:bg-primary-900 sm:p-7'
const link = 'font-semibold text-primary underline underline-offset-2 hover:text-accent dark:text-accent'

function List({ items }: { items: string[] }) {
  return (
    <ul className={`mt-2 list-disc space-y-1 pl-5 ${text}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

// Server-rendered content of the salary calculator page. The calculator itself is
// passed in as children and is not changed here.
export function SalaryPageContent({ copy, contactHref, children }: { copy: Copy; contactHref: string; children: React.ReactNode }) {
  const { gross, how, employer, can, examples, services, sources } = copy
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
          <h2 className={h2}>{gross.title}</h2>
          {gross.paragraphs.map((p) => (
            <p key={p} className={`mt-2 ${text}`}>{p}</p>
          ))}
        </section>

        <section className={card}>
          <h2 className={h2}>{how.title}</h2>
          <p className={text}>{how.intro}</p>
          <h3 className={h3}>{how.pensionTitle}</h3>
          <p className={text}>{how.pensionIntro}</p>
          <List items={how.pension} />
          <p className={`mt-3 ${text}`}>{how.pensionNote}</p>
          <h3 className={h3}>{how.taxTitle}</h3>
          <p className={text}>{how.taxIntro}</p>
          <List items={how.tax} />
          <p className={`mt-3 ${text}`}>{how.taxNote}</p>
        </section>

        <section className={card}>
          <h2 className={h2}>{employer.title}</h2>
          {employer.paragraphs.map((p) => (
            <p key={p} className={`mt-2 ${text}`}>{p}</p>
          ))}
        </section>

        <section className={card}>
          <h2 className={h2}>{can.title}</h2>
          <p className={text}>{can.intro}</p>
          <List items={can.items} />
        </section>

        <section className={card}>
          <h2 className={h2}>{examples.title}</h2>
          <p className={`text-sm ${text}`}>{examples.note}</p>
          <div className="mt-3">
            <table className={`zz-stack w-full text-left text-sm ${text}`}>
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
          </div>
        </section>

        <section className={card}>
          <h2 className={h2}>{copy.faqTitle}</h2>
          {copy.faq.map((item) => (
            <details key={item.question} className="group border-b border-primary-100 py-3 last:border-b-0 dark:border-primary-800">
              <summary className="cursor-pointer text-primary dark:text-white">
                <h3 className="inline text-base font-semibold">{item.question}</h3>
              </summary>
              <p className={`mt-2 ${text}`}>{item.answer}</p>
            </details>
          ))}
        </section>

        <section className="rounded-xl bg-gradient-to-br from-[#185b9e] to-[#050032] p-6 text-white sm:p-8">
          <h2 className="mb-3 text-2xl font-bold">{services.title}</h2>
          <p className="text-white/90">{services.intro}</p>
          <p className="mt-4 font-semibold">{services.listIntro}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-white/90">
            {services.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-6">
            <a href={contactHref} className="inline-flex w-full justify-center rounded-md bg-[#31aeff] px-5 py-3 text-center text-sm font-semibold text-[#050032] transition-transform hover:-translate-y-0.5 sm:w-auto">{services.button}</a>
          </div>
          <dl className="mt-5 space-y-1 text-sm">
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold">{services.phone}:</dt>
              <dd><a href={SITE.phoneHref} className="underline">{SITE.phoneDisplay}</a></dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold">{services.email}:</dt>
              <dd><a href={SITE.emailHref} className="underline">{SITE.email}</a></dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold">{services.website}:</dt>
              <dd><a href={SITE.website} className="underline">{SITE.website}</a></dd>
            </div>
          </dl>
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
