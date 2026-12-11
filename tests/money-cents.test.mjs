// Tests for the proposed whole-cent module. Nothing here is wired into a calculator.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { toCents, fromCents, divRound, vat } from '../lib/money-cents.mjs'

test('text to cents without floating point', () => {
  assert.equal(toCents('13.25'), 1325n)
  assert.equal(toCents('1500'), 150000n)
  assert.equal(toCents('0.5'), 50n)
  assert.equal(fromCents(toCents('999999999.99')), '999999999.99')
  assert.throws(() => toCents('1.005'))
})

test('a rounding rule must be chosen explicitly', () => {
  assert.throws(() => divRound(1n, 2n))
})

test('13.25 at 18%: the rule decides the cent', () => {
  assert.equal(vat('base', 1325n, 18, 'half-up').v, 239n)
  assert.equal(vat('base', 1325n, 18, 'half-even').v, 238n)
})

test('away from an exact half both rules agree', () => {
  for (let c = 1n; c <= 5000n; c++) {
    if ((c * 18n) % 100n === 50n) continue
    assert.equal(vat('base', c, 18, 'half-up').v, vat('base', c, 18, 'half-even').v)
  }
})

test('base + VAT = total from every source', () => {
  for (const mode of ['half-up', 'half-even'])
    for (const src of ['base', 'vat', 'total'])
      for (let c = 0n; c <= 2000n; c++) {
        const r = vat(src, c, 8, mode)
        assert.equal(r.b + r.v, r.tot)
      }
})
