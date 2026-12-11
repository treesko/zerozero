import { SITE, type Locale } from '@/lib/site'
import { BUSINESS_SETUP } from '@/lib/businessSetup'

const h2 = 'mb-3 text-2xl font-bold text-primary dark:text-white'
const text = 'text-primary-700 dark:text-primary-200'
const card = 'rounded-xl border border-primary-100 bg-white p-5 shadow-sm dark:border-primary-800 dark:bg-primary-900 sm:p-7'
const btn = 'inline-flex w-full items-center justify-center rounded-md px-5 py-3 text-center text-sm font-semibold transition-transform hover:-translate-y-0.5 sm:w-auto'

// Server-rendered "Business Setup" page for foreign investors.
export function BusinessSetupPage({ locale }: { locale: Locale }) {
  const c = BUSINESS_SETUP[locale]
  const whatsapp = `${SITE.whatsapp}?text=${encodeURIComponent(c.whatsappMessage)}`
  return (
    <div className="mx-auto w-full max-w-5xl min-w-0">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="mb-4 text-3xl font-extrabold leading-tight text-primary dark:text-white md:text-4xl">{c.h1}</h1>
        <p className="mt-2 text-base text-primary-600 dark:text-primary-200">{c.subtitle}</p>
        <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a href={`/${locale}#contact`} className={`${btn} bg-[#31aeff] text-[#050032]`}>{c.consultButton}</a>
          <a href={whatsapp} target="_blank" rel="noopener" className={`${btn} border border-[#185b9e] text-[#185b9e] dark:border-[#31aeff] dark:text-[#31aeff]`}>{c.whatsappButton}</a>
        </div>
      </header>

      <article className="mx-auto mt-12 max-w-3xl space-y-8">
        <section className={card}>
          <h2 className={h2}>{c.doTitle}</h2>
          <ul className={`list-disc space-y-2 pl-5 ${text}`}>
            {c.doItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className={card}>
          <h2 className={h2}>{c.whyTitle}</h2>
          <ul className={`space-y-3 ${text}`}>
            {c.why.map((w) => (
              <li key={w.title}><strong className="text-primary dark:text-white">{w.title}</strong> {w.text}</li>
            ))}
          </ul>
        </section>

        <section className={card}>
          <h2 className={h2}>{c.howTitle}</h2>
          <ol className={`list-decimal space-y-2 pl-5 ${text}`}>
            {c.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </section>

        <section className={card}>
          <h2 className={h2}>{c.faqTitle}</h2>
          {c.faq.map((item) => (
            <details key={item.question} className="border-b border-primary-100 py-3 last:border-b-0 dark:border-primary-800">
              <summary className="cursor-pointer text-primary dark:text-white">
                <h3 className="inline text-base font-semibold">{item.question}</h3>
              </summary>
              <p className={`mt-2 ${text}`}>{item.answer}</p>
            </details>
          ))}
        </section>

        <section className="rounded-xl bg-gradient-to-br from-[#185b9e] to-[#050032] p-6 text-white sm:p-8">
          <h2 className="mb-3 text-2xl font-bold">{c.ctaTitle}</h2>
          <p className="text-white/90">{c.ctaText}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={`/${locale}#contact`} className={`${btn} bg-[#31aeff] text-[#050032]`}>{c.consultButton}</a>
            <a href={whatsapp} target="_blank" rel="noopener" className={`${btn} border border-white text-white`}>{c.whatsappButton}</a>
            <a href={SITE.emailHref} className={`${btn} border border-white text-white`}>{c.emailButton}</a>
          </div>
          <p className="mt-4 text-sm">
            <a href={SITE.phoneHref} className="underline">{SITE.phoneIntl}</a>
            {' · '}
            <a href={SITE.emailHref} className="underline">{SITE.email}</a>
          </p>
        </section>
      </article>
    </div>
  )
}
