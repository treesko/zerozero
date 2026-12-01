// Run with: npm test  (uses Node's built-in test runner and TypeScript type stripping)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { nextWorkingDay } from '../lib/workingDays.ts'
import { holidaysFor } from '../data/holidays.ts'

const cache = new Map()
const holiday = (iso) => {
  const y = Number(iso.slice(0, 4))
  if (!cache.has(y)) cache.set(y, holidaysFor(y))
  return cache.get(y).get(iso)
}
const next = (iso) => nextWorkingDay(iso, holiday)

test('a working day stays the same', () => {
  assert.equal(next('2026-12-15'), '2026-12-15') // Tuesday
})

test('Sunday moves to Monday: 20.12.2026 becomes 21.12.2026', () => {
  assert.equal(next('2026-12-20'), '2026-12-21')
})

test('Saturday moves to Monday', () => {
  assert.equal(next('2027-02-20'), '2027-02-22')
})

test('weekend at month end moves into the next month', () => {
  assert.equal(next('2027-01-31'), '2027-02-01') // Sunday
})

test('fixed holiday on a weekday moves to the next working day', () => {
  assert.equal(next('2027-02-17'), '2027-02-18') // Independence Day, Wednesday
})

test('New Year: 1 and 2 January are both skipped', () => {
  assert.equal(next('2026-01-01'), '2026-01-05') // Thu 1, Fri 2, then the weekend
})

test('holiday on Sunday makes the following Monday a day off', () => {
  // Catholic Easter 28.03.2027 is a Sunday, so Monday 29.03.2027 is off too.
  assert.ok(holiday('2027-03-29'))
  assert.equal(next('2027-03-27'), '2027-03-30')
})

test('25 December on a Friday moves past the weekend', () => {
  assert.equal(next('2026-12-25'), '2026-12-28')
})
