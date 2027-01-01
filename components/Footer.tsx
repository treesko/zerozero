import { BUSINESS_SETUP } from '@/lib/businessSetup'
import { FAQ_PAGE } from '@/lib/faqPage'
import type { Locale } from '@/lib/site'
import React from 'react'
import Image from 'next/image'
import { SITE, DEADLINES_SLUG } from '@/lib/site'

type Dict = any

export function Footer({ locale, t, logoAlt }: { locale: Locale, t: Dict, logoAlt?: string }) {
  const year = new Date().getFullYear()
  const base = `/${locale}`
  const linkClass = 'hover:text-primary dark:hover:text-white'
  return (
    <footer className="border-t border-primary-100 dark:border-primary-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <a href={base} className="inline-block">
              <Image src="/images/logo.svg" alt={logoAlt ?? t.brand} width={140} height={30} className="h-7 w-auto dark:hidden" />
              <Image src="/images/logo-white.svg" alt={logoAlt ?? t.brand} width={140} height={30} className="hidden h-7 w-auto dark:block" />
            </a>
            <p className="text-sm text-primary-600 dark:text-primary-300">{t.slogan}</p>
            <div className="flex gap-3">
              <a aria-label="Facebook" href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary-200 text-primary-700 hover:bg-primary-50 dark:border-primary-700 dark:text-primary-200 dark:hover:bg-primary-800">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 10-11.5 9.9v-7H8v-3h2.5V9.5A3.5 3.5 0 0114 6h3v3h-3a1 1 0 00-1 1V12h4l-.6 3h-3.4v7A10 10 0 0022 12z"/></svg>
              </a>
              <a aria-label="Instagram" href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary-200 text-primary-700 hover:bg-primary-50 dark:border-primary-700 dark:text-primary-200 dark:hover:bg-primary-800">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a aria-label="WhatsApp" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary-200 text-primary-700 hover:bg-primary-50 dark:border-primary-700 dark:text-primary-200 dark:hover:bg-primary-800">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a aria-label="TikTok" href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary-200 text-primary-700 hover:bg-primary-50 dark:border-primary-700 dark:text-primary-200 dark:hover:bg-primary-800">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary dark:text-white">{t.footer.linksTitle}</h2>
            <nav className="flex flex-col gap-2 text-sm text-primary-700 dark:text-primary-200">
              <a href={`${base}#services`} className={linkClass}>{t.nav.services}</a>
              <a href={`${base}/business-setup`} className={linkClass}>{BUSINESS_SETUP[locale].navLabel}</a>
              <a href={`${base}#about`} className={linkClass}>{t.nav.about}</a>
              <a href={`${base}/resources`} className={linkClass}>{t.nav.resources}</a>
              <a href={`${base}#faq`} className={linkClass}>{t.nav.faq}</a>
              <a href={`${base}/faq`} className={linkClass}>{FAQ_PAGE[locale].navLabel}</a>
              <a href={`${base}#contact`} className={linkClass}>{t.nav.contact}</a>
            </nav>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary dark:text-white">{t.footer.toolsTitle}</h2>
            <nav className="flex flex-col gap-2 text-sm text-primary-700 dark:text-primary-200">
              <a href={`${base}/kalkulatori`} className={linkClass}>{t.nav.salaryCalc}</a>
              <a href={`${base}/tvsh`} className={linkClass}>{t.nav.vatCalc}</a>
              <a href={`${base}/${DEADLINES_SLUG[locale]}`} className={linkClass}>{t.nav.deadlines}</a>
            </nav>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary dark:text-white">{t.footer.contactTitle}</h2>
            <ul className="space-y-2 text-sm text-primary-700 dark:text-primary-200">
              <li><a href={SITE.phoneHref} className={linkClass}>{SITE.phoneDisplay}</a></li>
              <li><a href={SITE.emailHref} className={`${linkClass} break-all`}>{SITE.email}</a></li>
              <li>{SITE.address}</li>
              <li>{t.contact.info.hoursValue}</li>
              <li>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary dark:text-accent hover:underline">
                  {t.contact.info.openMaps}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-primary-100 pt-6 text-xs text-primary-500 dark:border-primary-800 dark:text-primary-400 md:flex-row md:items-center md:justify-between">
          <p>© {year} {t.legalName} {t.footer.rights}</p>
          <a href={`${base}/privacy`} className={linkClass}>{t.footer.privacy}</a>
        </div>
      </div>
    </footer>
  )
}
