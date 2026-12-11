export const locales = ['en', 'sq', 'de', 'tr'] as const
export type Locale = typeof locales[number]
export const defaultLocale: Locale = 'sq'

import { dictionary as enDict } from './dictionaries/en'
import { dictionary as sqDict } from './dictionaries/sq'
import { dictionary as deDict } from './dictionaries/de'
import { dictionary as trDict } from './dictionaries/tr'

export type Dict = ReturnType<typeof enDict>

export function getDictionary(locale: Locale) {
  switch (locale) {
    case 'sq':
      return sqDict()
    case 'tr':
      return trDict()
    case 'de':
      return deDict()
    case 'en':
    default:
      return enDict()
  }
}
