/* ZEROZERO ACCOUNTING: shared number format for all calculators.
   American format: comma = thousands, dot = decimals, e.g. 1,500.50 */
(function (root) {
  function parse(input) {
    var s = String(input == null ? '' : input).replace(/[\s €]/g, '')
    if (s === '') return 0
    if (/^\d{1,3}(,\d{3})+(\.\d*)?$/.test(s)) s = s.replace(/,/g, '') // 1,500.00
    else if (/^(\d+(\.\d*)?|\.\d+)$/.test(s)) { /* 1500 or 1500.50 */ }
    // A comma followed by 1 or 2 digits cannot be a thousands separator. Many phone
    // keypads in Kosovo only offer a comma, so "800,50" means 800.50.
    else if (/^\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.')
    else if (/^\d{1,3}(\.\d{3})+,\d{1,2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.') // 1.500,00
    // While typing, e.g. "1,5000" on the way to 15,000, or "1,"
    else if (/^\d+(,\d*)*(,\d{3,}|,)(\.\d*)?$/.test(s)) s = s.replace(/,/g, '')
    else if (/^\d{1,3}(,\d{3})+,\d{1,2}$/.test(s)) s = s.replace(/,/g, '') // typing 1,234,567
    else return null // not a number we can read safely
    var x = parseFloat(s)
    return isFinite(x) ? x : null
  }
  function format(x) {
    return Number(x).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }
  // Used when a field gets focus: remove thousands commas so editing is unambiguous.
  function ungroup(s) {
    return /^\d{1,3}(,\d{3})+(\.\d*)?$/.test(String(s)) ? String(s).replace(/,/g, '') : s
  }
  // Largest amount a visitor may enter. Results stay exact to the cent up to this limit
  // (see tests/large-amounts.test.mjs).
  var MAX = 999999999.99
  var api = { parse: parse, format: format, ungroup: ungroup, MAX: MAX }
  if (typeof module !== 'undefined' && module.exports) module.exports = api
  else root.ZZNum = api
})(this)
