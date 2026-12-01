// Working-day logic for tax deadlines. Dates are plain YYYY-MM-DD strings so the
// result never depends on the server's time zone.
// Keep this file free of imports so the tests in /tests can load it directly.

export type HolidayLookup<T> = (isoDate: string) => T | undefined

export function parseIso(date: string): { y: number; m: number; d: number } {
  const [y, m, d] = date.split('-').map(Number)
  return { y, m, d }
}

export function toIso(y: number, m: number, d: number): string {
  // Normalises overflow, e.g. (2026, 13, 1) becomes 2027-01-01.
  const dt = new Date(Date.UTC(y, m - 1, d))
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`
}

export function addDays(date: string, days: number): string {
  const { y, m, d } = parseIso(date)
  return toIso(y, m, d + days)
}

// 0 = Sunday, 6 = Saturday
export function weekday(date: string): number {
  const { y, m, d } = parseIso(date)
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay()
}

export function isWeekend(date: string): boolean {
  const w = weekday(date)
  return w === 0 || w === 6
}

// Returns the date itself when it is a working day, otherwise the first working
// day after it (skipping weekends and holidays).
export function nextWorkingDay<T>(date: string, holiday: HolidayLookup<T>): string {
  let current = date
  while (isWeekend(current) || holiday(current) !== undefined) {
    current = addDays(current, 1)
  }
  return current
}
