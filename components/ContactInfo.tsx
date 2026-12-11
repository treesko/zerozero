import { SITE } from '@/lib/site'

type Info = {
  title: string
  phone: string
  email: string
  address: string
  hours: string
  hoursValue: string
  openMaps: string
  mapTitle: string
}

function Row({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary dark:bg-primary-800 dark:text-accent">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-300">{label}</div>
        <div className="text-sm font-medium text-primary-800 dark:text-white">{children}</div>
      </div>
    </div>
  )
}

const iconProps = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

export function ContactInfo({ info }: { info: Info }) {
  return (
    <div className="reveal flex h-full flex-col gap-6 rounded-xl border border-primary-100 bg-white p-4 shadow-sm dark:border-primary-800 dark:bg-primary-900 sm:p-6">
      <h3 className="text-lg font-semibold text-primary dark:text-white">{info.title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Row label={info.phone} icon={<svg {...iconProps}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>}>
          <a href={SITE.phoneHref} className="hover:text-accent">{SITE.phoneDisplay}</a>
        </Row>
        <Row label={info.email} icon={<svg {...iconProps}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>}>
          <a href={SITE.emailHref} className="break-all hover:text-accent">{SITE.email}</a>
        </Row>
        <Row label={info.address} icon={<svg {...iconProps}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>}>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{SITE.address}</a>
        </Row>
        <Row label={info.hours} icon={<svg {...iconProps}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>}>
          {info.hoursValue}
        </Row>
      </div>
      <a
        href={SITE.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-subtle sm:w-auto sm:self-start"
      >
        {info.openMaps}
        <svg {...iconProps} width={16} height={16}><path d="M7 17 17 7M7 7h10v10" /></svg>
      </a>
      <iframe
        src={SITE.mapsEmbedUrl}
        title={info.mapTitle}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[300px] w-full rounded-xl border-0"
        allowFullScreen
      />
    </div>
  )
}
