import { notFound } from 'next/navigation'
import { locales } from '@/lib/i18n'

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  // Anything that is not /sq, /en or /de (e.g. /llms.txt when the file is missing,
  // or /xyz) must be a real 404, not the home page.
  if (!(locales as readonly string[]).includes(locale)) notFound()
  return children as React.ReactElement
}
