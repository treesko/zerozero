// Every example in the VAT page's table, in all three languages, is what the
// calculator's own compute() returns.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { vatCalculator, read } from './calculators.mjs'

const vat = vatCalculator()
const num = (s) => Number(s.replace(/[€\s,]/g, ''))
const SRC = { Baza: 'base', Net: 'base', Netto: 'base', Totali: 'total', Total: 'total', Gesamt: 'total', TVSH: 'vat', VAT: 'vat', 'MwSt.': 'vat' }

for (const lang of ['sq', 'en', 'de']) {
  test(`VAT examples (${lang})`, () => {
    const dict = read(`../lib/dictionaries/${lang}.ts`)
    const block = dict.slice(dict.indexOf('    tvsh: {'), dict.indexOf('\n    deadlines: {') + 1)
    const tvsh = new Function(`return ({${block}})`)().tvsh
    assert.equal(tvsh.examples.rows.length, 6)
    for (const [rate, from, base, tax, total] of tvsh.examples.rows) {
      const src = SRC[from]
      const r = vat(parseInt(rate, 10), src, num({ base, vat: tax, total }[src]))
      assert.deepEqual([r.b, r.v, r.tot], [num(base), num(tax), num(total)], `${rate} from ${from}`)
    }
  })
}
