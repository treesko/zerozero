// PROPOSAL, NOT USED BY ANY CALCULATOR. Money as whole cents (BigInt), so no binary
// floating point is involved. The rule for an exact half cent must be passed in;
// there is deliberately no default until it is approved.

export const MODES = ['half-up', 'half-even']

// "1234.5" -> 123450n. Reads digits directly, never through a float.
export function toCents(text) {
  const m = /^(\d+)(?:\.(\d{0,2}))?$/.exec(String(text))
  if (!m) throw new Error('not a plain amount with at most 2 decimals: ' + text)
  return BigInt(m[1]) * 100n + BigInt((m[2] || '').padEnd(2, '0') || '0')
}

export function fromCents(c) {
  const sign = c < 0n ? '-' : ''
  const a = c < 0n ? -c : c
  return `${sign}${a / 100n}.${String(a % 100n).padStart(2, '0')}`
}

// num / den rounded to a whole number. Non-negative values only.
export function divRound(num, den, mode) {
  if (!MODES.includes(mode)) throw new Error('choose a rounding rule: ' + MODES.join(' or '))
  if (num < 0n || den <= 0n) throw new Error('expected num >= 0 and den > 0')
  const q = num / den
  const twice = 2n * (num - q * den)
  if (twice < den) return q
  if (twice > den) return q + 1n
  return mode === 'half-up' || q % 2n === 1n ? q + 1n : q
}

// The same VAT formulas as the calculator, in cents.
export function vat(source, amountCents, ratePercent, mode) {
  const R = BigInt(ratePercent)
  if (source === 'base') {
    const v = divRound(amountCents * R, 100n, mode)
    return { b: amountCents, v, tot: amountCents + v }
  }
  if (source === 'vat') {
    const b = divRound(amountCents * 100n, R, mode)
    return { b, v: amountCents, tot: b + amountCents }
  }
  if (source === 'total') {
    const b = divRound(amountCents * 100n, 100n + R, mode)
    return { b, v: amountCents - b, tot: amountCents }
  }
  throw new Error('source must be base, vat or total')
}
