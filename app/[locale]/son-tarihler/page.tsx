import type { Metadata } from 'next'
import { DeadlinesPage, deadlinesMetadata, ensureDeadlinesSlug } from '@/components/DeadlinesPage'
import type { Locale } from '@/lib/site'

// Rebuild hourly so "today" and the highlighted next deadline stay current.
export const revalidate = 3600

type Params = Promise<{ locale: Locale }>

export default async function Page({ params }: { params: Params }) {
  const { locale } = await params
  ensureDeadlinesSlug(locale, 'son-tarihler')
  return <DeadlinesPage locale={locale} />
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  return deadlinesMetadata(locale)
}