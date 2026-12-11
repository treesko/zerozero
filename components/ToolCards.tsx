import type { Locale } from '@/lib/site'
import { cn } from '@/lib/cn'
import { DEADLINES_SLUG } from '@/lib/site'

type Dict = any

const iconProps = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

// The three free tools: salary calculator, VAT calculator, deadline calendar.
export function ToolCards({ locale, t, className }: { locale: Locale; t: Dict; className?: string }) {
  const base = `/${locale}`
  const tools = [
    {
      href: `${base}/kalkulatori`,
      ...t.resources.tools.salary,
      icon: <svg {...iconProps}><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h4" /></svg>,
    },
    {
      href: `${base}/tvsh`,
      ...t.resources.tools.vat,
      icon: <svg {...iconProps}><path d="M19 5 5 19" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></svg>,
    },
    {
      href: `${base}/${DEADLINES_SLUG[locale]}`,
      ...t.resources.tools.deadlines,
      icon: <svg {...iconProps}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" /></svg>,
    },
  ]
  return (
    <div className={cn('grid grid-cols-1 gap-6 md:grid-cols-3', className)}>
      {tools.map((tool) => (
        <a
          key={tool.href}
          href={tool.href}
          className="reveal group flex flex-col rounded-xl border border-accent/30 bg-white p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-subtle dark:border-accent/30 dark:bg-primary-900"
        >
          <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-primary dark:text-accent">{tool.icon}</span>
          <h3 className="mb-2 text-base font-semibold text-primary dark:text-white">{tool.title}</h3>
          <p className="mb-4 text-sm text-primary-600 dark:text-primary-300">{tool.desc}</p>
          <span className="mt-auto text-sm font-semibold text-primary dark:text-accent group-hover:underline">{t.resources.openTool}</span>
        </a>
      ))}
    </div>
  )
}
