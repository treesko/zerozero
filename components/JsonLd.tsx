import { getDictionary } from '@/lib/i18n'
import type { Locale } from '@/lib/i18n'
import { SITE } from '@/lib/site'

const BASE_URL = SITE.url

const descriptions: Record<Locale, { org: string; site: string }> = {
  tr: {
    org: "ZEROZERO ACCOUNTING, Priştine'de bir muhasebe ofisidir: muhasebe, ATK vergi beyannameleri, bordro, şirket kuruluşu, denetim, mali danışmanlık ve mali bilirkişilik.",
    site: "ZEROZERO ACCOUNTING: Priştine, Kosova'da muhasebe, vergi ve mali bilirkişilik.",
  },
  sq: {
    org: 'ZEROZERO ACCOUNTING është zyrë kontabiliteti në Prishtinë: kontabilitet, deklarime tatimore në ATK, paga, hapje biznesi, auditim, konsulencë financiare dhe ekspertiza financiare.',
    site: 'ZEROZERO ACCOUNTING: kontabilitet, tatime dhe ekspertiza financiare në Prishtinë, Kosovë.',
  },
  en: {
    org: 'ZEROZERO ACCOUNTING is an accounting office in Prishtina: accounting, tax filings with TAK, payroll, business registration, audit, financial advisory and financial expertise.',
    site: 'ZEROZERO ACCOUNTING: accounting, tax and financial expertise in Prishtina, Kosovo.',
  },
  de: {
    org: 'ZEROZERO ACCOUNTING ist ein Buchhaltungsbüro in Prishtina: Buchhaltung, Steuererklärungen bei der ATK, Lohnabrechnung, Firmengründung, Prüfung, Finanzberatung und Finanzgutachten.',
    site: 'ZEROZERO ACCOUNTING: Buchhaltung, Steuern und Finanzgutachten in Prishtina, Kosovo.',
  },
}

const sameAs = [SITE.facebook, SITE.instagram, SITE.tiktok, SITE.mapsUrl]

const address = {
  '@type': 'PostalAddress',
  streetAddress: SITE.streetAddress,
  addressLocality: SITE.locality,
  postalCode: SITE.postalCode,
  addressCountry: 'XK',
}

function JsonLdScript({ schema }: { schema: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export function OrganizationJsonLd({ locale }: { locale: string }) {
  const l = (locale as Locale) || 'sq'
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE.name,
        legalName: SITE.legalName,
        url: SITE.url,
        logo: `${SITE.url}/images/logo.svg`,
        description: descriptions[l]?.org ?? descriptions.sq.org,
        telephone: SITE.phoneIntl,
        email: SITE.email,
        address,
        sameAs,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: SITE.phoneIntl,
          email: SITE.email,
          areaServed: 'XK',
          availableLanguage: ['Albanian', 'English', 'German'],
        },
      }}
    />
  )
}

export function AccountingServiceJsonLd({ locale }: { locale: string }) {
  const l: Locale = locale === 'en' || locale === 'de' || locale === 'tr' ? locale : 'sq'
  const t = getDictionary(l)
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'AccountingService',
        name: SITE.name,
        legalName: SITE.legalName,
        url: SITE.url,
        logo: `${SITE.url}/images/logo.svg`,
        image: `${SITE.url}/images/logo.svg`,
        description: descriptions[l].org,
        telephone: SITE.phoneIntl,
        email: SITE.email,
        address,
        geo: { '@type': 'GeoCoordinates', latitude: SITE.lat, longitude: SITE.lng },
        hasMap: SITE.mapsUrl,
        areaServed: { '@type': 'Country', name: 'Kosovo' },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '17:00',
          },
        ],
        sameAs,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t.services.title,
          itemListElement: t.services.items.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item.title,
              description: item.subs.length > 0 ? `${item.desc} ${item.subs.join(', ')}.` : item.desc,
            },
          })),
        },
      }}
    />
  )
}

export function WebSiteJsonLd({ locale }: { locale: string }) {
  const l = (locale as Locale) || 'sq'
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE.name,
        url: SITE.url,
        description: descriptions[l]?.site ?? descriptions.sq.site,
        inLanguage: ['sq', 'en', 'de', 'tr'],
      }}
    />
  )
}

export function WebPageJsonLd({ locale, url, name, description }: { locale: string; url: string; name: string; description: string }) {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url,
        name,
        description,
        inLanguage: locale,
        isPartOf: { '@type': 'WebSite', name: SITE.name, url: SITE.url },
        publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
      }}
    />
  )
}

type FAQItem = { question: string; answer: string }

export function FAQPageJsonLd({ items }: { items: FAQItem[] }) {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }}
    />
  )
}

type BreadcrumbItem = { name: string; url: string }

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      }}
    />
  )
}

type ArticleJsonLdProps = {
  title: string
  description: string
  url: string
  datePublished: string
  dateModified: string
}

export function ArticleJsonLd({ title, description, url, datePublished, dateModified }: ArticleJsonLdProps) {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        url,
        datePublished,
        dateModified,
        author: { '@type': 'Organization', name: SITE.name },
        publisher: {
          '@type': 'Organization',
          name: SITE.name,
          logo: { '@type': 'ImageObject', url: `${BASE_URL}/images/logo.svg` },
        },
      }}
    />
  )
}
