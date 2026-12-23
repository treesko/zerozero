import type { Metadata } from 'next'
import './globals.css'
import { Poppins } from 'next/font/google'
import { cookies } from 'next/headers'
import { OrganizationJsonLd, AccountingServiceJsonLd, WebSiteJsonLd } from '@/components/JsonLd'
import type { Locale } from '@/lib/i18n'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import { ThemeProvider } from '@/components/ThemeProvider'
import { ToastProvider } from '@/components/Toast'
import { SITE } from '@/lib/site'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap'
})

const BASE_URL = SITE.url

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  // Every page sets its full title (already ending in "| ZEROZERO ACCOUNTING"),
  // so the template must not add the name a second time.
  title: {
    default: 'ZEROZERO ACCOUNTING | Kontabilitet, Tatime dhe Ekspertiza Financiare në Prishtinë',
    template: '%s',
  },
  description:
    'ZEROZERO ACCOUNTING në Prishtinë: kontabilitet, deklarime në ATK, paga, hapje biznesi, auditim dhe ekspertiza financiare. Kontabilist i certifikuar.',
  keywords: [
    'kontabilitet', 'kontabilist Prishtinë', 'kontabilist Kosovë',
    'mbajtje e librave', 'deklarime tatimore', 'ATK', 'TVSH Kosovë',
    'pagat Kosovë', 'hapje biznesi', 'auditim', 'ekspertiza financiare',
    'ZEROZERO ACCOUNTING',
  ],
  // Bing Webmaster Tools site verification
  other: { 'msvalidate.01': '89F577E49CD1839751CE2C0B661CA1D7' },
  authors: [{ name: 'ZEROZERO ACCOUNTING' }],
  creator: 'ZEROZERO ACCOUNTING',
  publisher: 'ZEROZERO ACCOUNTING L.L.C.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/images/logo-mark.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'sq_AL',
    alternateLocale: ['en_US', 'de_DE', 'tr_TR'],
    url: BASE_URL,
    siteName: 'ZEROZERO ACCOUNTING',
    title: 'ZEROZERO ACCOUNTING | Kontabilitet, Tatime dhe Ekspertiza Financiare në Prishtinë',
    description:
      'ZEROZERO ACCOUNTING në Prishtinë: kontabilitet, deklarime në ATK, paga, hapje biznesi, auditim dhe ekspertiza financiare. Kontabilist i certifikuar.',
    images: [
      {
        url: '/api/og?locale=sq',
        width: 1200,
        height: 630,
        alt: 'ZEROZERO ACCOUNTING. Saktësi. Qartësi. Besim.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZEROZERO ACCOUNTING | Kontabilitet, Tatime dhe Ekspertiza Financiare',
    description:
      'Kontabilitet, deklarime në ATK, paga, hapje biznesi, auditim dhe ekspertiza financiare në Prishtinë, Kosovë.',
    images: ['/api/og?locale=sq'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      'en': `${BASE_URL}/en`,
      'sq': `${BASE_URL}/sq`,
      'de': `${BASE_URL}/de`,
      'tr': `${BASE_URL}/tr`,
      'x-default': `${BASE_URL}/sq`,
    },
  },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const store = await cookies()
  const locale = store.get('locale')?.value || 'sq'
  return (
    <html lang={locale} className={poppins.variable}>
      <head>
        <OrganizationJsonLd locale={locale} />
        <AccountingServiceJsonLd locale={locale} />
        <WebSiteJsonLd locale={locale} />
      </head>
      <body className="font-sans">
        <ThemeProvider defaultTheme="light">
          <ToastProvider>
            <GoogleAnalytics />
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
