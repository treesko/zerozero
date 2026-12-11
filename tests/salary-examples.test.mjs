// Every row of the salary page's example table, in all three languages, is what the
// calculator returns.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { salaryCalculator, read, cents } from './calculators.mjs'

const pay = salaryCalculator()
const num = (s) => Number(s.replace(/[€\s,]/g, ''))

for (const lang of ['sq', 'en', 'de']) {
  test(`salary examples (${lang})`, () => {
    const dict = read(`../lib/dictionaries/${lang}.ts`)
    const from = dict.indexOf('    calculator: {')
    const block = dict.slice(from, dict.indexOf('\n    tvsh: ', from))
    const { rows } = new Function(`return ({${block}})`)().calculator.examples
    assert.equal(rows.length, 5)
    for (const [employer, gross, net, cost] of rows) {
      pay.set({ emp: /Sek|Sec|Neben/.test(employer) ? 's' : 'p' })
      const R = pay.fromGross(num(gross))
      assert.deepEqual([cents(R.net), cents(R.cost)], [cents(num(net)), cents(num(cost))], `${employer} ${gross}: net ${R.net} cost ${R.cost}`)
    }
  })
}
