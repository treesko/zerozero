import { MONTHLY_DEADLINES, ANNUAL_DEADLINES, type DeadlineLabel } from '../data/deadlines'
import { holidaysFor, type HolidayName } from '../data/holidays'
import { nextWorkingDay, parseIso, toIso, weekday, isWeekend } from './workingDays'
import type { Locale } from './site'

export type MoveReason =
  | { type: 'weekend'; weekday: number }
  | { type: 'holiday'; name: HolidayName }

export type CalendarItem = {
  id: string
  label: DeadlineLabel
  short: DeadlineLabel
  due: string // the legal deadline date
  actual: string // after moving to the next working day
  reason: MoveReason | null
}

export type CalendarMonth = { year: number; month: number; items: CalendarItem[] }

const holidayCache = new Map<number, Map<string, HolidayName>>()

export function holidayOn(isoDate: string): HolidayName | undefined {
  const { y } = parseIso(isoDate)
  if (!holidayCache.has(y)) holidayCache.set(y, holidaysFor(y))
  return holidayCache.get(y)!.get(isoDate)
}

export function shiftDeadline(due: string): { actual: string; reason: MoveReason | null } {
  const actual = nextWorkingDay(due, holidayOn)
  if (actual === due) return { actual, reason: null }
  const holiday = holidayOn(due)
  if (holiday && !isWeekend(due)) return { actual, reason: { type: 'holiday', name: holiday } }
  return { actual, reason: { type: 'weekend', weekday: weekday(due) } }
}

// Today's date in Kosovo, as YYYY-MM-DD.
export function todayInKosovo(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Belgrade',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

// The current month and the following ones, with every deadline whose (moved)
// date falls inside them.
export function buildCalendar(today: string, monthCount = 3): CalendarMonth[] {
  const { y, m } = parseIso(today)
  const months: CalendarMonth[] = []
  for (let i = 0; i < monthCount; i++) {
    const { y: yy, m: mm } = parseIso(toIso(y, m + i, 1))
    months.push({ year: yy, month: mm, items: [] })
  }

  // Look one month back too: a deadline at the end of a month can move into the next.
  for (let i = -1; i < monthCount; i++) {
    const { y: yy, m: mm } = parseIso(toIso(y, m + i, 1))
    const due: Array<{ id: string; label: DeadlineLabel; short: DeadlineLabel; date: string }> = [
      ...MONTHLY_DEADLINES.map((d) => ({ id: d.id, label: d.label, short: d.short, date: toIso(yy, mm, d.day) })),
      ...ANNUAL_DEADLINES.filter((d) => d.month === mm).map((d) => ({ id: d.id, label: d.label, short: d.short, date: toIso(yy, mm, d.day) })),
    ]
    for (const d of due) {
      const { actual, reason } = shiftDeadline(d.date)
      const { y: ay, m: am } = parseIso(actual)
      const target = months.find((x) => x.year === ay && x.month === am)
      if (target) target.items.push({ id: `${d.id}-${d.date}`, label: d.label, short: d.short, due: d.date, actual, reason })
    }
  }

  for (const month of months) {
    month.items.sort((a, b) => (a.actual === b.actual ? a.due.localeCompare(b.due) : a.actual.localeCompare(b.actual)))
  }
  return months
}

// Upcoming deadlines from today on, grouped by date: [{ date, items }], soonest first.
export function upcomingByDate(today: string, groups = 3): Array<{ date: string; items: CalendarItem[] }> {
  const items = buildCalendar(today, 4).flatMap((m) => m.items).filter((i) => i.actual >= today)
  const out: Array<{ date: string; items: CalendarItem[] }> = []
  for (const item of items) {
    const last = out[out.length - 1]
    if (last && last.date === item.actual) last.items.push(item)
    else if (out.length < groups) out.push({ date: item.actual, items: [item] })
    else break
  }
  return out
}

/* ---------- Formatting in sq / en / de ---------- */

const SQ_MONTHS = ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor']
const SQ_WEEKDAYS = ['e diel', 'e hënë', 'e martë', 'e mërkurë', 'e enjte', 'e premte', 'e shtunë']
const SQ_WEEKDAYS_ACC = ['dielën', 'hënën', 'martën', 'mërkurën', 'enjten', 'premten', 'shtunën']

function intlDate(isoDate: string, locale: 'en' | 'de' | 'tr', opts: Intl.DateTimeFormatOptions): string {
  const { y, m, d } = parseIso(isoDate)
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : locale === 'tr' ? 'tr-TR' : 'de-DE', { timeZone: 'UTC', ...opts }).format(
    new Date(Date.UTC(y, m - 1, d)),
  )
}

export function monthTitle(year: number, month: number, locale: Locale): string {
  if (locale === 'sq') {
    const name = SQ_MONTHS[month - 1]
    return `${name.charAt(0).toUpperCase()}${name.slice(1)} ${year}`
  }
  return intlDate(toIso(year, month, 1), locale, { month: 'long', year: 'numeric' })
}

// e.g. "21 dhjetor" / "21 December" / "21. Dezember"
export function dayMonth(isoDate: string, locale: Locale): string {
  const { m, d } = parseIso(isoDate)
  if (locale === 'sq') return `${d} ${SQ_MONTHS[m - 1]}`
  return intlDate(isoDate, locale, { day: 'numeric', month: 'long' })
}

export function weekdayName(isoDate: string, locale: Locale): string {
  if (locale === 'sq') return SQ_WEEKDAYS[weekday(isoDate)]
  return intlDate(isoDate, locale, { weekday: 'long' })
}

// The small note shown when a deadline was moved.
export function moveNote(item: CalendarItem, locale: Locale): string | null {
  if (!item.reason) return null
  const from = dayMonth(item.due, locale)
  const to = dayMonth(item.actual, locale)
  if (item.reason.type === 'weekend') {
    if (locale === 'sq') return `${from} bie të ${SQ_WEEKDAYS_ACC[item.reason.weekday]}, afati kalon më ${to}.`
    const day = weekdayName(item.due, locale)
    if (locale === 'en') return `${from} falls on a ${day}, so the deadline moves to ${to}.`
    if (locale === 'tr') return `${from} bir ${day} gününe denk gelir, bu nedenle son tarih ${to} tarihine kayar.`
    return `Der ${from} fällt auf einen ${day}, die Frist verschiebt sich auf den ${to}.`
  }
  const name = item.reason.name[locale]
  if (locale === 'sq') return `${from} është ditë pushimi (${name}), afati kalon më ${to}.`
  if (locale === 'en') return `${from} is a public holiday (${name}), so the deadline moves to ${to}.`
  if (locale === 'tr') return `${from} resmi tatildir (${name}), bu nedenle son tarih ${to} tarihine kayar.`
  return `Der ${from} ist ein Feiertag (${name}), die Frist verschiebt sich auf den ${to}.`
}
