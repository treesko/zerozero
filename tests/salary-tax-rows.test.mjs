// The bracket rows shown on screen and in the PDF add up to the shown tax total.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { salaryCalculator } from './calculators.mjs'

const pay = salaryCalculator()
const { st, set, fromGross, fromNet, taxRows } = pay
const c = (x) => Math.round(x * 100)
function check(R) {
  if (!R.parts.length) return
  const rows = taxRows(R)
  assert.equal(rows.reduce((s, p) => s + c(p[1]), 0), c(R.tax), `base ${R.base}`)
  // with half-up rounding the plain rows already add up: the helper changes nothing
  assert.deepEqual(rows, R.parts, `base ${R.base}`)
}

test('473.95: rows 16.00 + 0.03 = tax 16.03', () => {
  set({})
  const R = fromGross(473.95)
  assert.equal(R.tax, 16.03)
  assert.deepEqual(taxRows(R).map((p) => p[1]), [0, 16, 0.03])
})

test('every gross cent up to 10,000.00, primary and secondary', () => {
  for (const emp of ['p', 's']) {
    set({ emp })
    for (let i = 1; i <= 1000000; i++) check(fromGross(i / 100))
  }
})

test('pension off and rates 5% to 15%', () => {
  for (const emp of ['p', 's']) {
    set({ emp, pen: 0 })
    for (let i = 1; i <= 200000; i++) check(fromGross(i / 100))
    for (let ee = 6; ee <= 15; ee++) {
      set({ emp, ee, er: ee })
      for (let i = 1; i <= 200000; i += 3) check(fromGross(i / 100))
    }
  }
})

test('net to gross, and the amounts around the 250 and 450 limits', () => {
  for (const emp of ['p', 's']) {
    set({ emp })
    for (let i = 1; i <= 300000; i += 7) check(fromNet(i / 100))
  }
  for (const pen of [0, 1]) {
    set({ pen })
    for (const limit of [250, 450]) {
      const gross = pen ? limit / 0.95 : limit
      for (let d = -300; d <= 300; d++) check(fromGross(Math.round(gross * 100 + d) / 100))
    }
  }
})

