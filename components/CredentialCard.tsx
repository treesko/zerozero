import Image from 'next/image'
import { cn } from '@/lib/cn'

type Props = {
  name: string
  role: string
  company: string
  className?: string
}

// Brand credential card shown in place of a founder photo.
export function CredentialCard({ name, role, company, className }: Props) {
  return (
    <div
      className={cn(
        'relative flex w-full max-w-sm flex-col items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#185b9e] to-[#050032] px-8 py-10 text-center text-white shadow-lg',
        className
      )}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full border border-[#31aeff]/20" aria-hidden="true" />
      <Image src="/images/logo-mark-white.svg" alt="" width={120} height={82} className="relative h-20 w-auto" aria-hidden="true" />
      <div className="relative mt-8 h-px w-16 bg-[#31aeff]" aria-hidden="true" />
      <p className="relative mt-6 text-2xl font-bold">{name}</p>
      <p className="relative mt-2 text-sm leading-relaxed text-white/85">{role}</p>
      <p className="relative mt-4 text-xs font-semibold uppercase tracking-wider text-[#31aeff]">{company}</p>
    </div>
  )
}
