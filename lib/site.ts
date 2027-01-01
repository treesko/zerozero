// Official business and contact details. Use these everywhere instead of hardcoding.
export const SITE = {
  name: 'ZEROZERO ACCOUNTING',
  legalName: 'ZEROZERO ACCOUNTING L.L.C.',
  // The one address used for canonical, hreflang, Open Graph, sitemap, robots,
  // schema and llms.txt. Fixed on purpose: no environment variable overrides it.
  url: 'https://www.zerozero-ks.com',
  // The website address shown to visitors as text.
  website: 'https://www.zerozero-ks.com',
  phoneDisplay: '049 140 450',
  phoneIntl: '+383 49 140 450',
  phoneHref: 'tel:+38349140450',
  email: 'info@zerozero-ks.com',
  emailHref: 'mailto:info@zerozero-ks.com',
  address: 'Rruga Egnatia, Ulpianë, 10000 Prishtinë, Kosovë',
  streetAddress: 'Rruga Egnatia, Ulpianë',
  locality: 'Prishtinë',
  postalCode: '10000',
  lat: 42.6525622,
  lng: 21.1604877,
  mapsUrl:
    'https://www.google.com/maps/place/ZEROZERO+ACCOUNTING+LLC/@42.6525622,21.1604877,17z/data=!4m6!3m5!1s0x13549faaef0508b1:0x7e679c1accce7e3!8m2!3d42.6525622!4d21.1604877!16s%2Fg%2F11zbmdn_pf',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=42.6525622,21.1604877&z=17&output=embed',
  facebook: 'https://www.facebook.com/profile.php?id=61561896255149',
  instagram: 'https://www.instagram.com/zerozeroaccounting/',
  whatsapp: 'https://wa.me/38349140450',
  tiktok: 'https://www.tiktok.com/@zerozeroks',
} as const

export type Locale = 'en' | 'sq' | 'de' | 'tr'

// Slug of the tax deadline calendar page in each language.
export const DEADLINES_SLUG: Record<Locale, string> = {
  sq: 'afatet',
  en: 'deadlines',
  de: 'fristen',
  tr: 'son-tarihler',
}
