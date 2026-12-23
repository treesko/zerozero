"use client"
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { Button } from './Button'
import { ThemeToggle } from './ThemeToggle'
import { cn } from '@/lib/cn'
import { useActiveSection } from '@/lib/useActiveSection'
import { SITE, DEADLINES_SLUG } from '@/lib/site'
import { BUSINESS_SETUP } from '@/lib/businessSetup'

type Dict = any
type Locale = 'en' | 'sq' | 'de' | 'tr'

const SECTION_IDS = ['services', 'about', 'faq', 'contact']

export function NavBar({ locale, t, logoAlt }: { locale: Locale, t: Dict, logoAlt?: string }) {
  const [open, setOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const toolsRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const base = `/${locale}`
  const isHome = pathname === base
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  // Move keyboard focus into the mobile menu when it opens; Escape closes it.
  useEffect(() => {
    if (!open) return
    const focus = window.setTimeout(() => closeRef.current?.focus(), 50)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => { window.clearTimeout(focus); document.removeEventListener('keydown', onKey) }
  }, [open])

  // Close the tools dropdown on outside click or Escape.
  useEffect(() => {
    if (!toolsOpen) return
    const onClick = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) setToolsOpen(false)
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setToolsOpen(false) }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [toolsOpen])

  const sectionHref = (id: string) => (isHome ? `#${id}` : `${base}#${id}`)

  const links: Array<{ key: string; label: string; href: string; active: boolean }> = [
    { key: 'services', label: t.nav.services, href: sectionHref('services'), active: isHome && activeSection === 'services' },
    { key: 'business', label: BUSINESS_SETUP[locale].navLabel, href: `${base}/business-setup`, active: pathname.startsWith(`${base}/business-setup`) },
    { key: 'about', label: t.nav.about, href: sectionHref('about'), active: isHome && activeSection === 'about' },
    { key: 'tools', label: t.nav.tools, href: '', active: false },
    { key: 'resources', label: t.nav.resources, href: `${base}/resources`, active: pathname.startsWith(`${base}/resources`) },
    { key: 'faq', label: t.nav.faq, href: sectionHref('faq'), active: isHome && activeSection === 'faq' },
    { key: 'contact', label: t.nav.contact, href: sectionHref('contact'), active: isHome && activeSection === 'contact' },
  ]

  const tools = [
    { label: t.nav.salaryCalc, href: `${base}/kalkulatori` },
    { label: t.nav.vatCalc, href: `${base}/tvsh` },
    { label: t.nav.deadlines, href: `${base}/${DEADLINES_SLUG[locale]}` },
  ]
  const toolsActive = tools.some((x) => pathname === x.href)

  const logo = (size: 'lg' | 'sm') => (
    <>
      <Image src="/images/logo.svg" alt={logoAlt ?? t.brand} width={size === 'lg' ? 160 : 140} height={size === 'lg' ? 35 : 30} priority={size === 'lg'} className={cn(size === 'lg' ? 'h-8' : 'h-7', 'w-auto dark:hidden')} />
      <Image src="/images/logo-white.svg" alt={logoAlt ?? t.brand} width={size === 'lg' ? 160 : 140} height={size === 'lg' ? 35 : 30} priority={size === 'lg'} className={cn(size === 'lg' ? 'h-8' : 'h-7', 'hidden w-auto dark:block')} />
    </>
  )

  const mobileMenu = (
    <div
      id="mobile-menu"
      className={cn(
        'xl:hidden fixed inset-0 z-[9999] w-full max-w-full overflow-x-hidden bg-white dark:bg-primary-950 transition-all duration-300',
        // invisible also removes the closed menu from the keyboard and screen readers
        open ? 'visible pointer-events-auto opacity-100' : 'invisible pointer-events-none opacity-0'
      )}
      aria-hidden={!open}
    >
      <div className="flex items-center justify-between border-b border-primary-100 bg-white px-6 py-4 dark:border-primary-800 dark:bg-primary-950">
        <a href={base} onClick={() => setOpen(false)} className="flex-shrink-0">{logo('sm')}</a>
        <button
          ref={closeRef}
          onClick={() => setOpen(false)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-primary-200 text-primary-700 hover:bg-primary-50 active:bg-primary-100 dark:border-primary-700 dark:text-primary-200 dark:hover:bg-primary-800"
          aria-label={t.nav.menuClose}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="flex h-[calc(100%-73px)] flex-col overflow-y-auto bg-white px-6 py-6 dark:bg-primary-950">
        <div className="mb-6 flex items-center gap-4">
          <LangSwitcher locale={locale} mobile />
          <ThemeToggle />
        </div>
        <nav className="flex flex-col gap-1">
          {links.map((l) =>
            l.key === 'tools' ? (
              <div key="tools" className="px-4 py-3">
                <div className="text-lg font-semibold text-primary dark:text-white">{l.label}</div>
                <div className="mt-2 flex flex-col gap-1 border-l-2 border-accent/40 pl-4">
                  {tools.map((x) => (
                    <a key={x.href} href={x.href} onClick={() => setOpen(false)} className="rounded-md py-2 text-base font-medium text-primary-700 hover:text-accent dark:text-primary-200">
                      {x.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a
                key={l.key}
                href={l.href}
                className="rounded-lg px-4 py-3 text-lg font-semibold text-primary transition-colors hover:bg-primary-50 hover:text-accent active:bg-primary-100 dark:text-white dark:hover:bg-primary-800 dark:hover:text-accent"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            )
          )}
        </nav>
        <div className="mt-6 flex flex-col gap-3">
          <Button as="a" href={sectionHref('contact')} className="w-full" onClick={() => setOpen(false)}>{t.nav.cta}</Button>
          <a href={SITE.phoneHref} className="text-center text-sm font-semibold text-primary dark:text-white">{SITE.phoneDisplay}</a>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <header
        className={cn('sticky top-0 z-50 w-full transition-colors', scrolled ? 'bg-white/80 backdrop-blur-10 border-b border-primary-100 dark:bg-primary-950/90 dark:border-primary-800' : 'bg-transparent')}
        aria-label="Main Navigation"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 md:px-8 2xl:max-w-[1440px]">
          <a href={base} aria-label={`${t.brand}, ${t.nav.home}`} className="flex-shrink-0">{logo('lg')}</a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
            {links.map((l) =>
              l.key === 'tools' ? (
                <div
                  key="tools"
                  ref={toolsRef}
                  className="relative"
                  onMouseEnter={() => setToolsOpen(true)}
                  onMouseLeave={() => setToolsOpen(false)}
                >
                  <button
                    type="button"
                    className={cn(
                      'nav-underline inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors',
                      toolsActive ? 'text-primary dark:text-accent' : 'text-primary-700 hover:text-primary dark:text-primary-200 dark:hover:text-white'
                    )}
                    aria-haspopup="true"
                    aria-expanded={toolsOpen}
                    onClick={() => setToolsOpen((v) => !v)}
                  >
                    {l.label}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cn('transition-transform', toolsOpen && 'rotate-180')}><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className={cn('absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3', toolsOpen ? 'block' : 'hidden')}>
                    <div className="w-60 rounded-xl border border-primary-100 bg-white p-2 shadow-subtle dark:border-primary-800 dark:bg-primary-900">
                      {tools.map((x) => (
                        <a
                          key={x.href}
                          href={x.href}
                          className={cn(
                            'block rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-primary-50 dark:hover:bg-primary-800',
                            pathname === x.href ? 'text-primary dark:text-accent' : 'text-primary-700 dark:text-primary-200'
                          )}
                          onClick={() => setToolsOpen(false)}
                        >
                          {x.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={l.key}
                  href={l.href}
                  className={cn(
                    'nav-underline whitespace-nowrap text-sm font-medium transition-colors',
                    l.active ? 'text-primary dark:text-accent' : 'text-primary-700 hover:text-primary dark:text-primary-200 dark:hover:text-white'
                  )}
                  aria-current={l.active ? 'page' : undefined}
                >
                  {l.label}
                </a>
              )
            )}
          </nav>

          <div className="hidden flex-shrink-0 items-center gap-3 xl:flex">
            <LangSwitcher locale={locale} />
            <ThemeToggle />
            <a
              href={SITE.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold text-primary hover:text-accent dark:text-white 2xl:inline-flex"
            >
              <PhoneIcon />
              {SITE.phoneDisplay}
            </a>
            <Button as="a" href={sectionHref('contact')} className="whitespace-nowrap px-4">{t.nav.cta}</Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="xl:hidden inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md border border-primary-200 text-primary-700 hover:bg-primary-50 active:bg-primary-100 dark:border-primary-700 dark:text-primary-200 dark:hover:bg-primary-800"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </header>

      {mounted && createPortal(mobileMenu, document.body)}
    </>
  )
}

export function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

// Maps the deadline calendar slug between languages, e.g. /sq/afatet <-> /en/deadlines.
function localizedRest(rest: string, target: Locale): string {
  const slugs = Object.values(DEADLINES_SLUG).join('|')
  return rest.replace(new RegExp(`^/(${slugs})(?=/|$)`), `/${DEADLINES_SLUG[target]}`)
}

function LangSwitcher({ locale, mobile }: { locale: Locale, mobile?: boolean }) {
  const pathname = usePathname()
  const rest = pathname.replace(/^\/(en|sq|de|tr)/, '') || ''
  const langs: Array<{ code: Locale, label: string }> = [
    { code: 'en', label: 'EN' },
    { code: 'sq', label: 'SQ' },
    { code: 'de', label: 'DE' },
    { code: 'tr', label: 'TR' },
  ]
  return (
    <nav className="flex items-center gap-1" aria-label="Language selector">
      {langs.map(l => (
        <a
          key={l.code}
          href={`/${l.code}${localizedRest(rest, l.code)}`}
          className={cn(
            'font-semibold uppercase tracking-wide transition-colors',
            mobile ? 'px-3 py-2 text-sm' : 'px-1.5 py-1 text-xs',
            l.code === locale
              ? 'text-primary underline underline-offset-4 dark:text-white'
              : 'text-primary-600 hover:text-primary dark:text-primary-300 dark:hover:text-white'
          )}
        >
          {l.label}
        </a>
      ))}
    </nav>
  )
}
