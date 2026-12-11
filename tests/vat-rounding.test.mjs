// VAT rounding: pins what the calculator does TODAY and lists what would change under
// each rounding rule. No rule is chosen here. "todo" tests are expected to fail until
// a rule is decided; they do not make `npm test` fail.
// The calculator itself handles ONE amount: it has no invoice lines. The multi-line
// cases below only compare methods, using the calculator's own compute() per line.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const html = readFileSync(new URL('../public/kalkulatori-tvsh.html', import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const r2Line = (html.match(/^const r2=.*$/m) || [])[0]
const fnStart = html.indexOf('function compute(){')
const computeSrc = html.slice(fnStart, html.indexOf('\n}', fnStart) + 2)
assert.ok(r2Line && fnStart > 0 && computeSrc.length > 100, 'could not extract r2/compute from the calculator')

const st = { rate: 18, src: 'base' }
let amount = 0
const compute = new Function('st', 'parse', '$', `${r2Line}\n${computeSrc}\nreturn compute`)(st, (v) => v, () => ({ value: amount }))
const run = (rate, src, value) => { st.rate = rate; st.src = src; amount = value; return compute() }

// Exact arithmetic in integer cents
const cents = (x) => Math.round(x * 100)
const divHalfUp = (n, d) => Math.floor((2 * n + d) / (2 * d))
const divHalfEven = (n, d) => {
  const q = Math.floor(n / d), r = n - q * d
  if (2 * r < d) return q
  if (2 * r > d) return q + 1
  return q % 2 === 0 ? q : q + 1
}
const vatOf = (baseCents, rate, div) => div(baseCents * rate, 100)

test('current: 13.25 at 18% gives VAT 2.38 and total 15.63', () => {
  assert.deepEqual(run(18, 'base', 13.25), { b: 13.25, v: 2.38, tot: 15.63 })
})

test('13.25 at 18% is an exact half cent (2.385)', () => {
  assert.equal((1325 * 18) % 100, 50)
  assert.equal(vatOf(1325, 18, divHalfUp), 239)
  assert.equal(vatOf(1325, 18, divHalfEven), 238)
})

// base, VAT today, half-up, half-even (all in cents)
const HALF_CENT_BASES = [
  [25, 5, 5, 4], [75, 14, 14, 14], [125, 23, 23, 22], [175, 32, 32, 32],
  [1325, 238, 239, 238], [1375, 248, 248, 248], [1675, 301, 302, 302], [2325, 418, 419, 418],
]

test('current: half-cent bases at 18%', () => {
  const got = HALF_CENT_BASES.map(([b]) => cents(run(18, 'base', b / 100).v))
  assert.deepEqual(got, HALF_CENT_BASES.map((r) => r[1]))
})

test('rule table is consistent', () => {
  for (const [b, , up, even] of HALF_CENT_BASES) {
    assert.equal((b * 18) % 100, 50, `${b} is a half cent`)
    assert.equal(vatOf(b, 18, divHalfUp), up)
    assert.equal(vatOf(b, 18, divHalfEven), even)
  }
})

test('IF the rule is half-up: every half cent goes up', { todo: 'waiting for the rounding decision' }, () => {
  for (const [b, , up] of HALF_CENT_BASES) assert.equal(cents(run(18, 'base', b / 100).v), up, `base ${b / 100}`)
})

test('IF the rule is half-even: every half cent goes to the even cent', { todo: 'waiting for the rounding decision' }, () => {
  for (const [b, , , even] of HALF_CENT_BASES) assert.equal(cents(run(18, 'base', b / 100).v), even, `base ${b / 100}`)
})

test('half cents exist only for base at 18% and VAT at 8%', () => {
  const ties = (num, den) => { let n = 0; for (let c = 1; c <= 10000; c++) if ((2 * c * num) % (2 * den) === den) n++; return n }
  assert.ok(ties(18, 100) > 0) // base -> VAT, 18%
  assert.ok(ties(100, 8) > 0) // VAT -> base, 8%
  assert.equal(ties(8, 100), 0) // base -> VAT, 8%
  assert.equal(ties(100, 18), 0) // VAT -> base, 18%
  assert.equal(ties(100, 118), 0) // total -> base, 18%
  assert.equal(ties(100, 108), 0) // total -> base, 8%
})

// ---------- invoices with several lines (comparison only) ----------
function invoice(lines, rate) {
  const baseCents = lines.reduce((a, b) => a + b, 0)
  const perLine = (f) => lines.reduce((a, b) => a + f(b), 0)
  return {
    base: baseCents,
    perLineToday: perLine((b) => cents(run(rate, 'base', b / 100).v)),
    onTotalToday: cents(run(rate, 'base', baseCents / 100).v),
    perLineHalfUp: perLine((b) => vatOf(b, rate, divHalfUp)),
    onTotalHalfUp: vatOf(baseCents, rate, divHalfUp),
    perLineHalfEven: perLine((b) => vatOf(b, rate, divHalfEven)),
    onTotalHalfEven: vatOf(baseCents, rate, divHalfEven),
  }
}
// fixed pseudo-random lines, the same on every run
function lines(count, seed) {
  let s = seed
  return Array.from({ length: count }, () => { s = (s * 48271) % 2147483647; return 1 + (s % 50000) })
}

const INVOICES = [
  ['10 lines of 13.25', Array(10).fill(1325), 18],
  ['3 lines: 13.25, 16.75, 23.25', [1325, 1675, 2325], 18],
  ['100 mixed lines, 18%', lines(100, 7), 18],
  ['500 mixed lines, 18%', lines(500, 11), 18],
  ['500 mixed lines, 8%', lines(500, 11), 8],
]

test('invoice comparison table (informational)', (t) => {
  for (const [name, l, rate] of INVOICES) {
    const r = invoice(l, rate)
    t.diagnostic(`${name}: ` + Object.entries(r).map(([k, v]) => `${k}=${(v / 100).toFixed(2)}`).join(' '))
  }
})

test('current: 10 lines of 13.25, per line 23.80 but on the total 23.85', () => {
  const r = invoice(Array(10).fill(1325), 18)
  assert.equal(r.perLineToday, 2380)
  assert.equal(r.onTotalToday, 2385)
  assert.equal(r.perLineHalfUp, 2390)
})

test('every line keeps base + VAT = total', () => {
  for (const [, l, rate] of INVOICES)
    for (const b of l) {
      const r = run(rate, 'base', b / 100)
      assert.equal(cents(r.b) + cents(r.v), cents(r.tot))
    }
})

test('VAT field focus handler does not change the source or recalculate', () => {
  const focus = (html.match(/el\.addEventListener\('focus',[^\n]*/) || [])[0]
  assert.ok(focus)
  assert.ok(!/st\.src|render\(/.test(focus), focus)
})
