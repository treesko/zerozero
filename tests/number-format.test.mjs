import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { parse, format, ungroup } = createRequire(import.meta.url)('../public/zz-number-format.js')

test('American format is read correctly', () => {
  for (const [input, value] of [['1,000.00', 1000], ['1,500.00', 1500], ['10,000.00', 10000], ['1,500.50', 1500.5], ['1.50', 1.5], ['500.00', 500], ['1500', 1500], ['1,500', 1500], ['1,234,567.89', 1234567.89], ['€1,500.00', 1500], [' 1,500.00 € ', 1500], ['', 0]])
    assert.equal(parse(input), value, input)
})

test('comma keypad input is never mis-scaled', () => {
  assert.equal(parse('800,50'), 800.5)
  assert.equal(parse('800,5'), 800.5)
  assert.equal(parse('1.500,00'), 1500)
  assert.equal(parse('1.500'), 1.5) // dot is the decimal separator
})

test('half-typed and unreadable input', () => {
  assert.equal(parse('1,'), 1)
  assert.equal(parse('1,5000'), 15000)
  for (const bad of ['abc', '-5', '1,50.00', '1.2.3', '1,,5x']) assert.equal(parse(bad), null, bad)
})

test('typing large amounts never shows an error', () => {
  for (const full of ['1,234,567', '12,345,678.50', '1,000,000'])
    for (let i = 1; i <= full.length; i++) assert.notEqual(parse(full.slice(0, i)), null, full.slice(0, i))
  assert.equal(parse('1,234,567'), 1234567)
})

test('format and round trip', () => {
  assert.equal(format(1000), '1,000.00')
  assert.equal(format(1.5), '1.50')
  assert.equal(format(10000), '10,000.00')
  for (let cents = 0; cents <= 3000000; cents += 137) assert.equal(parse(format(cents / 100)), cents / 100)
  assert.equal(ungroup('10,000.00'), '10000.00')
  assert.equal(ungroup('800,50'), '800,50')
})
