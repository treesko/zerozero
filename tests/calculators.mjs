// Loads the real functions out of the two calculator pages, for the tests.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

export const ZZNum = createRequire(import.meta.url)('../public/zz-number-format.js')
export const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8').replace(/\r\n/g, '\n')

const grab = (html, name) => {
  const i = html.indexOf(`function ${name}(`)
  assert.ok(i > 0, name + ' not found')
  return html.slice(i, html.indexOf('\n}', i) + 2)
}
const r2 = (html) => html.match(/^const r2=.*$/m)[0]

export function vatCalculator() {
  const html = read('../public/kalkulatori-tvsh.html')
  const st = { rate: 18, src: 'base' }
  let amount = 0
  const compute = new Function('st', 'parse', '$', 'ZZNum', `${r2(html)}\n${grab(html, 'compute')}\nreturn compute`)(st, (v) => v, () => ({ value: amount }), ZZNum)
  return (rate, src, value) => {
    st.rate = rate
    st.src = src
    amount = value
    return compute()
  }
}

export function salaryCalculator() {
  const html = read('../public/kalkulatori-pagave.html')
  const st = { emp: 'p', tax: 1, pen: 1, ee: 5, er: 5 }
  const body = [r2(html), grab(html, 'taxOf'), grab(html, 'taxRows'), grab(html, 'fromGross'), grab(html, 'fromNet')].join('\n')
  const fns = new Function('st', 't', 'ZZNum', `${body}\nreturn { taxRows, fromGross, fromNet }`)(st, { b0: '0', b8: '8', b10: '10', bS: 'S' }, ZZNum)
  const set = (o) => Object.assign(st, { emp: 'p', tax: 1, pen: 1, ee: 5, er: 5 }, o)
  return { st, set, ...fns }
}

export const cents = (x) => Math.round(x * 100)
// independent reference: exact integer arithmetic, half a cent up
export const halfUp = (num, den) => Number((2n * BigInt(num) + BigInt(den)) / (2n * BigInt(den)))
