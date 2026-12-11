// Every example in the VAT page's table, in all three languages, is what the
// calculator's own compute() returns.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const html = read('../public/kalkulatori-tvsh.html')
const i = html.indexOf('function compute(){')
const st = {}
let amount = 0
const compute = new Function('st', 'parse', '$', `${html.match(/^const r2=.*$/m)[0]}\n${html.slice(i, html.indexOf('\n}', i) + 2)}\nreturn compute`)(st, (v) => v, () => ({ value: amount }))
const num = (s) => Number(s.replace(/[€\s,]/g, ''))
const SRC = { Baza: 'base', Net: 'base', Netto: 'base', Totali: 'total', Total: 'total', Gesamt: 'total', TVSH: 'vat', VAT: 'vat', 'MwSt.': 'vat' }

for (const lang of ['sq', 'en', 'de']) {
  test(`VAT examples (${lang})`, () => {
    const dict = read(`../lib/dictionaries/${lang}.ts`)
    const block = dict.slice(dict.indexOf('    tvsh: {'), dict.indexOf('\n    deadlines: {') + 1)
    const tvsh = new Function(`return ({${block}})`)().tvsh
    assert.equal(tvsh.examples.rows.length, 6)
    for (const [rate, from, base, vat, total] of tvsh.examples.rows) {
      st.rate = parseInt(rate, 10)
      st.src = SRC[from]
      amount = num({ base, vat, total }[st.src])
      const r = compute()
      assert.deepEqual([r.b, r.v, r.tot], [num(base), num(vat), num(total)], `${rate} from ${from}`)
      // none of the examples sits on an exact half cent (the rounding rule is open)
      const c = Math.round(amount * 100)
      const [n, d] = st.src === 'base' ? [st.rate, 100] : st.src === 'vat' ? [100, st.rate] : [100, 100 + st.rate]
      assert.notEqual((2 * c * n) % (2 * d), d, `${amount} is a half cent case`)
    }
  })
}
