// The bracket rows shown on screen and in the PDF add up to the shown tax total.
// The total itself, and every formula, stays exactly as calculated.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const html = readFileSync(new URL('../public/kalkulatori-pagave.html', import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const fn = (name) => {
  const i = html.indexOf(`function ${name}(`)
  assert.ok(i > 0, name + ' not found')
  return html.slice(i, html.indexOf('\n}', i) + 2)
}
const st = { emp: 'p', tax: 1, pen: 1, ee: 5, er: 5 }
const { fromGross, fromNet, taxRows } = new Function('st', 't', `${html.match(/^const r2=.*$/m)[0]}
${fn('taxOf')}\n${fn('taxRows')}\n${fn('fromGross')}\n${fn('fromNet')}\nreturn { fromGross, fromNet, taxRows }`)(st, { b0: '0', b8: '8', b10: '10', bS: 'S' })

const c = (x) => Math.round(x * 100)
let changed = 0
function check(R) {
  if (!R.parts.length) return
  const rows = taxRows(R)
  assert.equal(rows.reduce((a, p) => a + c(p[1]), 0), c(R.tax), `base ${R.base}: ${rows.map((p) => p[1])} vs ${R.tax}`)
  rows.forEach((p, i) => {
    const diff = c(p[1]) - c(R.parts[i][1])
    if (!diff) return
    changed++
    // only the last row, only by one cent, and only when it was an exact half cent
    assert.equal(i, rows.length - 1)
    assert.equal(Math.abs(diff), 1)
    assert.equal((c(R.base) - 45000) % 10, 5, `base ${R.base} is not a half cent case`)
    assert.ok(c(p[1]) >= 0)
  })
}
const set = (o) => Object.assign(st, { emp: 'p', tax: 1, pen: 1, ee: 5, er: 5 }, o)

test('473.95: rows 16.00 + 0.02 = tax 16.02 (the plain rows would give 16.03)', () => {
  set({})
  const R = fromGross(473.95)
  assert.equal(R.tax, 16.02)
  assert.deepEqual(R.parts.map((p) => p[1]), [0, 16, 0.03])
  assert.deepEqual(taxRows(R).map((p) => p[1]), [0, 16, 0.02])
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

test('some rows were actually adjusted', () => assert.ok(changed > 1000, String(changed)))
