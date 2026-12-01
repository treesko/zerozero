import { Button } from './Button'

type Copy = { h1: string; intro: string; howTitle: string; how: string[]; cta: string }

// Server-rendered heading, intro and "how is it calculated" block around a calculator,
// so search engines see real content even before the calculator's JavaScript loads.
export function ToolPage({ copy, contactHref, children }: { copy: Copy; contactHref: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-5xl min-w-0">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="mb-4 text-3xl font-extrabold leading-tight text-primary dark:text-white md:text-4xl">{copy.h1}</h1>
        <p className="text-base text-primary-600 dark:text-primary-200 md:text-lg">{copy.intro}</p>
      </div>
      <div className="mt-8 w-full min-w-0 overflow-hidden">{children}</div>
      <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-primary-100 bg-white p-6 shadow-sm dark:border-primary-800 dark:bg-primary-900">
        <h2 className="mb-3 text-xl font-bold text-primary dark:text-white">{copy.howTitle}</h2>
        <ul className="space-y-2 text-sm text-primary-700 dark:text-primary-200">
          {copy.how.map((line) => (
            <li key={line} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Button as="a" href={contactHref}>{copy.cta}</Button>
        </div>
      </div>
    </div>
  )
}
