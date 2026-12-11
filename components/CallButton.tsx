import { SITE } from '@/lib/site'
import { PhoneIcon } from './NavBar'

// Small fixed "Call" button, shown on phones only (bottom right).
// The back-to-top button sits above it on phones so they never overlap.
export function CallButton({ label }: { label: string }) {
  return (
    <a
      href={SITE.phoneHref}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 ring-2 ring-white py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 md:hidden"
      aria-label={`${label} ${SITE.phoneDisplay}`}
    >
      <PhoneIcon />
      {label}
    </a>
  )
}
