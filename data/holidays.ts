// Public holidays in Kosovo, used to move tax deadlines to the next working day.
// Keep this file free of imports so the tests in /tests can load it directly.

export type HolidayName = { sq: string; en: string; de: string; tr: string }
export type Holiday = { date: string; name: HolidayName } // date: YYYY-MM-DD

// Holidays with a fixed date every year (month, day).
export const FIXED_HOLIDAYS: Array<{ month: number; day: number; name: HolidayName }> = [
  { month: 1, day: 1, name: { sq: 'Viti i Ri', en: "New Year's Day", de: 'Neujahr', tr: 'Yılbaşı' } },
  { month: 1, day: 2, name: { sq: 'Viti i Ri', en: "New Year's Day", de: 'Neujahr', tr: 'Yılbaşı' } },
  { month: 1, day: 7, name: { sq: 'Krishtlindjet ortodokse', en: 'Orthodox Christmas', de: 'Orthodoxe Weihnachten', tr: 'Ortodoks Noeli' } },
  { month: 2, day: 17, name: { sq: 'Dita e Pavarësisë', en: 'Independence Day', de: 'Unabhängigkeitstag', tr: 'Bağımsızlık Günü' } },
  { month: 4, day: 9, name: { sq: 'Dita e Kushtetutës', en: 'Constitution Day', de: 'Verfassungstag', tr: 'Anayasa Günü' } },
  { month: 5, day: 1, name: { sq: 'Dita e Punës', en: 'Labour Day', de: 'Tag der Arbeit', tr: 'Emek Günü' } },
  { month: 5, day: 9, name: { sq: 'Dita e Evropës', en: 'Europe Day', de: 'Europatag', tr: 'Avrupa Günü' } },
  { month: 12, day: 25, name: { sq: 'Krishtlindjet katolike', en: 'Catholic Christmas', de: 'Katholische Weihnachten', tr: 'Katolik Noeli' } },
]

const CATHOLIC_EASTER = { sq: 'Pashkët katolike', en: 'Catholic Easter', de: 'Katholisches Ostern', tr: 'Katolik Paskalyası' }
const ORTHODOX_EASTER = { sq: 'Pashkët ortodokse', en: 'Orthodox Easter', de: 'Orthodoxes Ostern', tr: 'Ortodoks Paskalyası' }
const EID_AL_FITR = { sq: 'Fitër Bajrami', en: 'Eid al-Fitr', de: 'Ramadan-Bayram', tr: 'Ramazan Bayramı' }
const EID_AL_ADHA = { sq: 'Kurban Bajrami', en: 'Eid al-Adha', de: 'Opferfest', tr: 'Kurban Bayramı' }

// Movable holidays per year. IMPORTANT: confirm these each year with the official
// decision of the Government of Kosovo. The Bajram dates are estimates.
export const MOVABLE_HOLIDAYS: Record<number, Holiday[]> = {
  2026: [
    { date: '2026-03-20', name: EID_AL_FITR },
    { date: '2026-04-05', name: CATHOLIC_EASTER },
    { date: '2026-04-12', name: ORTHODOX_EASTER },
    { date: '2026-05-27', name: EID_AL_ADHA },
  ],
  2027: [
    { date: '2027-03-10', name: EID_AL_FITR },
    { date: '2027-03-28', name: CATHOLIC_EASTER },
    { date: '2027-05-02', name: ORTHODOX_EASTER },
    { date: '2027-05-17', name: EID_AL_ADHA },
  ],
}

function iso(y: number, m: number, d: number): string {
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

function addDaysIso(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d + days))
  return iso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate())
}

function isSunday(date: string): boolean {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 0
}

// All non-working holidays of a year, keyed by YYYY-MM-DD.
// When a holiday falls on a Sunday, the following Monday is also a day off.
export function holidaysFor(year: number): Map<string, HolidayName> {
  const list: Holiday[] = [
    ...FIXED_HOLIDAYS.map((h) => ({ date: iso(year, h.month, h.day), name: h.name })),
    ...(MOVABLE_HOLIDAYS[year] || []),
  ]
  const map = new Map<string, HolidayName>()
  for (const h of list) map.set(h.date, h.name)
  for (const h of list) {
    if (isSunday(h.date)) {
      let next = addDaysIso(h.date, 1)
      // If that Monday is already a holiday, the extra day off moves on.
      while (map.has(next)) next = addDaysIso(next, 1)
      map.set(next, h.name)
    }
  }
  return map
}
