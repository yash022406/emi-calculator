const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export const formatCurrency = (value) => currencyFormatter.format(Math.round(value))

/**
 * Adds Indian-style digit grouping to a raw numeric string while typing:
 * "12345678.5" → "1,23,45,678.5". Works on the string (not Number) so no
 * precision is lost, and returns invalid input untouched for validation.
 */
export function formatIndianNumber(raw) {
  const [integer, decimal] = raw.split('.')
  if (!/^\d+$/.test(integer)) return raw

  const lastThree = integer.slice(-3)
  const rest = integer.slice(0, -3).replace(/\B(?=(\d{2})+$)/g, ',')
  const grouped = rest ? `${rest},${lastThree}` : lastThree

  return raw.includes('.') ? `${grouped}.${decimal}` : grouped
}

/** Short labels for slider bounds: 1000 → "₹1K", 100000000 → "₹10Cr". */
export function formatShortCurrency(value) {
  const units = [
    [1e7, 'Cr'],
    [1e5, 'L'],
    [1e3, 'K'],
  ]
  const [divisor, suffix] = units.find(([d]) => value >= d) ?? [1, '']
  return `₹${+(value / divisor).toFixed(2)}${suffix}`
}
