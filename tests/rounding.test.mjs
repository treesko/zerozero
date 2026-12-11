// Rounding rule (approved): half a cent rounds up, in both calculators.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ZZNum, vatCalculator, salaryCalculator, cents, halfUp } from './calculators.mjs'

const vat = vatCalculator()
const pay = salaryCalculator()

test('cents are read from the digits, half a cent up', () => {
  for (const [x, c] of [[13.25, 1325], [100.005, 10001], [100.004, 10000], [1.005, 101], [0.1, 10], [999999999.99, 99999999999], [-0.03, -3]])
    assert.equal(ZZNum.cents(x), c, String(x))
  assert.equal(ZZNum.divUp(5, 2), 3)
  assert.equal(ZZNum.divUp(1325 * 18, 100), 239)
})

test('13.25 at 18% gives VAT 2.39 and total 15.64', () => {
  assert.deepEqual(vat(18, 'base', 13.25), { b: 13.25, v: 2.39, tot: 15.64 })
})

test('tax 16.025 rounds to 16.03: gross 473.95 gives net 434.22', () => {
  pay.set({})
  const R = pay.fromGross(473.95)
  assert.equal(R.base, 450.25)
  assert.equal(R.tax, 16.03)
  assert.equal(R.net, 434.22)
  assert.deepEqual(pay.taxRows(R).map((p) => p[1]), [0, 16, 0.03])
})

test('rates and limits are unchanged: 18% and 8%; 250 and 450; 8% and 10%; 5%', () => {
  assert.deepEqual(vat(18, 'base', 100), { b: 100, v: 18, tot: 118 })
  assert.deepEqual(vat(8, 'base', 100), { b: 100, v: 8, tot: 108 })
  pay.set({ pen: 0 })
  assert.equal(pay.fromGross(250).tax, 0)
  assert.equal(pay.fromGross(450).tax, 16)
  assert.equal(pay.fromGross(1450).tax, 116)
  pay.set({ emp: 's', pen: 0 })
  assert.equal(pay.fromGross(1000).tax, 100)
  pay.set({})
  assert.equal(pay.fromGross(1000).pe, 50)
})

test('reference values from the instructions', () => {
  assert.deepEqual(vat(18, 'total', 100), { b: 84.75, v: 15.25, tot: 100 })
  assert.deepEqual(vat(18, 'vat', 18), { b: 100, v: 18, tot: 118 })
  assert.deepEqual(vat(8, 'total', 108), { b: 100, v: 8, tot: 108 })
  pay.set({})
  assert.equal(pay.fromGross(800).net, 713)
  assert.equal(pay.fromNet(800).g, 901.76)
  pay.set({ emp: 's' })
  assert.equal(pay.fromGross(800).net, 684)
  assert.equal(pay.fromNet(800).g, 935.67)
})

test('VAT: every cent up to 20,000.00 equals the exact half-up reference', () => {
  for (const rate of [18, 8]) {
    for (let c = 1; c <= 2000000; c++) {
      const a = c / 100
      let r = vat(rate, 'base', a)
      if (cents(r.v) !== halfUp(c * rate, 100) || cents(r.tot) !== c + cents(r.v)) assert.fail(`${rate}% base ${a}`)
      r = vat(rate, 'vat', a)
      if (cents(r.b) !== halfUp(c * 100, rate) || cents(r.tot) !== c + cents(r.b)) assert.fail(`${rate}% vat ${a}`)
      r = vat(rate, 'total', a)
      if (cents(r.b) !== halfUp(c * 100, 100 + rate) || cents(r.v) !== c - cents(r.b)) assert.fail(`${rate}% total ${a}`)
    }
  }
})

test('salary: every gross cent up to 10,000.00 equals the exact half-up reference', () => {
  for (const emp of ['p', 's']) {
    for (const pen of [1, 0]) {
      pay.set({ emp, pen })
      for (let c = 1; c <= 1000000; c++) {
        const R = pay.fromGross(c / 100)
        const pe = pen ? halfUp(c * 5, 100) : 0
        const base = c - pe
        const tax = halfUp(emp === 's' ? base * 10 : (Math.max(0, Math.min(base, 45000) - 25000) * 8 + Math.max(0, base - 45000) * 10), 100)
        if (cents(R.pe) !== pe || cents(R.base) !== base || cents(R.tax) !== tax || cents(R.net) !== base - tax || cents(R.cost) !== c + pe) assert.fail(`${emp} pen=${pen} gross ${c / 100}`)
      }
    }
  }
})

test('net to gross reaches every net, with the smallest gross that gives it', () => {
  for (const emp of ['p', 's']) {
    pay.set({ emp })
    // smallest gross for each net, found by trying every gross
    const smallest = new Map()
    for (let c = 1; c <= 400000; c++) {
      const n = cents(pay.fromGross(c / 100).net)
      if (!smallest.has(n)) smallest.set(n, c)
    }
    for (let n = 1; n <= 250000; n++) {
      const R = pay.fromNet(n / 100)
      if (cents(R.net) !== n) assert.fail(`${emp}: net ${n / 100} not reached (got ${R.net})`)
      if (cents(R.g) !== smallest.get(n)) assert.fail(`${emp}: net ${n / 100} gross ${R.g}, smallest is ${smallest.get(n) / 100}`)
    }
  }
})

test('invoices of several lines: per line and on the total, both half up (comparison)', (t) => {
  const per = (lines) => lines.reduce((a, c) => a + cents(vat(18, 'base', c / 100).v), 0)
  const whole = (lines) => cents(vat(18, 'base', lines.reduce((a, c) => a + c, 0) / 100).v)
  const ten = Array(10).fill(1325)
  assert.equal(per(ten), 2390)
  assert.equal(whole(ten), 2385)
  t.diagnostic(`10 lines of 13.25: per line ${per(ten) / 100}, on the total ${whole(ten) / 100}`)
})

test('VAT field focus handler does not change the source or recalculate', async () => {
  const { read } = await import('./calculators.mjs')
  const focus = (read('../public/kalkulatori-tvsh.html').match(/el\.addEventListener\('focus',[^\n]*/) || [])[0]
  assert.ok(focus)
  assert.ok(!/st\.src|render\(/.test(focus), focus)
})
