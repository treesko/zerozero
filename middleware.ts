import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const locales = ['en', 'sq', 'de', 'tr']
const DEFAULT_LOCALE = 'sq'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // www vs non-www is handled in Vercel > Domains, not here. Redirecting in code
  // as well caused an endless loop when Vercel sends the apex domain to www.

  // Ignore next internals and public files
  if (
    pathname.startsWith('/_next') ||
    pathname.includes('.') // files like /favicon.ico
  ) {
    return
  }

  // Digital business card (QR code): serve public/hafiz.html without a locale prefix
  if (pathname === '/hafiz') {
    return NextResponse.rewrite(new URL('/hafiz.html', request.url))
  }

  // ZEROZERO Libri presentation for clients: serve public/libriprezentim.html without a locale prefix
  if (pathname === '/libriprezentim') {
    return NextResponse.rewrite(new URL('/libriprezentim.html', request.url))
  }

  // If path already has a locale, continue
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))
  if (hasLocale) {
    const matched = pathname.split('/')[1]
    const res = NextResponse.next()
    res.cookies.set('locale', matched, { path: '/' })
    return res
  }

  // Redirect to default locale
  const url = request.nextUrl.clone()
  url.pathname = `/${DEFAULT_LOCALE}${pathname}`
  const res = NextResponse.redirect(url, 301)
  res.cookies.set('locale', DEFAULT_LOCALE, { path: '/' })
  return res
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon\\.ico|images/).*)'],
}
