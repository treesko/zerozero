// Up to the input limit, the calculators' results are the exact value rounded to the
// nearest cent. The only open cases are exact half cents (rounding rule not decided).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const { MAX } = createRequire(import.meta.url)('../public/zz-number-format.js')
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const fnSrc = (html, name) => {
  const i = html.indexOf(`function ${name}(`)
  assert.ok(i > 0, name + ' not found')
  // single-line functions end on their own line, others at the first "\n}"
  const line = html.slice(i, html.indexOf('\n', i))
  return line.endsWith('}') && line.split('{').length === line.split('}').length ? line : html.slice(i, html.indexOf('\n}', i) + 2)
}
const r2Line = (html) => html.match(/^const r2=.*$/m)[0]

const vatHtml = read('../public/kalkulatori-tvsh.html')
const vatSt = { rate: 18, src: 'base' }
let vatAmount = 0
const compute = new Function('st', 'parse', '$', `${r2Line(vatHtml)}\n${fnSrc(vatHtml, 'compute')}\nreturn compute`)(vatSt, (v) => v, () => ({ value: vatAmount }))

const payHtml = read('../public/kalkulatori-pagave.html')
const paySt = { emp: 'p', tax: 1, pen: 1, ee: 5, er: 5 }
const pay = new Function('st', 't', `${r2Line(payHtml)}\n${fnSrc(payHtml, 'taxOf')}\n${fnSrc(payHtml, 'fromGross')}\n${fnSrc(payHtml, 'fromNet')}\nreturn { fromGross, fromNet }`)(paySt, {})

const cents = (x) => BigInt(Math.round(x * 100))
// got must be num/den rounded to the nearest integer; at an exact half either neighbour
const nearest = (got, num, den, label) => {
  const twice = 2n * num - 2n * got * den
  assert.ok(twice <= den && -twice <= den, `${label}: got ${got}, exact ${num}/${den}`)
}
let seed = 12345
const rand = (maxCents) => { seed = (seed * 48271) % 2147483647; const hi = seed; seed = (seed * 48271) % 2147483647; return 1 + Math.floor(((hi + seed / 2147483647) / 2147483647) * (maxCents - 1)) }
const MAXC = Math.round(MAX * 100)
const SAMPLES = 20000

test('the input limit is 999,999,999.99', () => assert.equal(MAX, 999999999.99))

test('VAT: exact to the cent from every field up to the limit', () => {
  for (const rate of [18, 8]) {
    const R = BigInt(rate)
    for (let i = 0; i < SAMPLES; i++) {
      const c = i === 0 ? MAXC : rand(MAXC)
      const C = BigInt(c)
      for (const src of ['base', 'vat', 'total']) {
        vatSt.rate = rate; vatSt.src = src; vatAmount = c / 100
        const r = compute()
        if (src === 'base') nearest(cents(r.v), C * R, 100n, `${rate}% base ${c}`)
        if (src === 'vat') nearest(cents(r.b), C * 100n, R, `${rate}% vat ${c}`)
        if (src === 'total') nearest(cents(r.b), C * 100n, 100n + R, `${rate}% total ${c}`)
        assert.equal(cents(r.b) + cents(r.v), cents(r.tot), `${rate}% ${src} ${c}: base + VAT = total`)
      }
    }
  }
})

test('salary gross to net: exact to the cent up to the limit', () => {
  for (const emp of ['p', 's']) {
    paySt.emp = emp
    for (let i = 0; i < SAMPLES; i++) {
      const c = i === 0 ? MAXC : rand(MAXC)
      const r = pay.fromGross(c / 100)
      nearest(cents(r.pe), BigInt(c) * 5n, 100n, `pension ${c}`)
      const base = cents(r.base)
      assert.equal(base, BigInt(c) - cents(r.pe))
      // tax in hundredths of a cent
      const over = (a) => (base > a ? base - a : 0n)
      const taxNum = emp === 's' ? base * 10n : (over(25000n) - over(45000n)) * 8n + over(45000n) * 10n
      nearest(cents(r.tax), taxNum, 100n, `tax ${emp} ${c}`)
      assert.equal(cents(r.net), base - cents(r.tax))
      assert.equal(cents(r.cost), BigInt(c) + cents(r.pr))
    }
  }
})

test('salary net to gross returns the requested net for large amounts', () => {
  let missed = 0
  for (const emp of ['p', 's']) {
    paySt.emp = emp
    for (let i = 0; i < 4000; i++) {
      const c = i === 0 ? MAXC : rand(MAXC)
      if (cents(pay.fromNet(c / 100).net) !== BigInt(c)) missed++
    }
  }
  assert.equal(missed, 0)
})

test('derived values above the limit stay exact: gross found from net, and yearly figures', () => {
  for (const emp of ['p', 's']) {
    paySt.emp = emp
    for (let i = 0; i < 2000; i++) {
      const c = i === 0 ? MAXC : MAXC - rand(MAXC / 10)
      const r = pay.fromNet(c / 100) // the gross is larger than the input limit
      const g = cents(r.g)
      nearest(cents(r.pe), g * 5n, 100n, `pension at gross ${r.g}`)
      assert.equal(cents(r.base), g - cents(r.pe))
      assert.equal(cents(r.net), cents(r.base) - cents(r.tax))
      assert.equal(cents(r.cost), g + cents(r.pr))
      for (const x of [r.g, r.net, r.cost]) assert.equal(cents(Math.round((x * 12 + Number.EPSILON) * 100) / 100), cents(x) * 12n)
    }
  }
})
