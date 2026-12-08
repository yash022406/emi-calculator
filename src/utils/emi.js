/** Allowed input ranges. Shared by validation, sliders and error messages. */
export const LIMITS = {
  amount: { min: 1_000, max: 10_00_00_000, step: 1_000 },
  rate: { min: 0, max: 50, step: 0.05 },
  tenure: {
    years: { min: 1, max: 30, step: 1 },
    months: { min: 1, max: 360, step: 1 },
  },
}

/**
 * Standard reducing-balance EMI formula:
 *   EMI = P · r · (1 + r)^n / ((1 + r)^n − 1)
 * where r is the monthly rate and n the number of monthly instalments.
 * A 0% rate falls back to simple division.
 */
export function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100

  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * (1 + monthlyRate) ** months) /
        ((1 + monthlyRate) ** months - 1)

  const totalPayment = emi * months

  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal,
  }
}

/**
 * Validates a raw input string against a { min, max } range.
 * Returns an error message, or null when the value is valid.
 */
export function validateNumber(raw, { min, max }, { integer = false } = {}) {
  const value = raw.trim()

  if (value === '') return 'This field is required'
  if (!/^\d*\.?\d+$/.test(value)) return 'Enter a valid positive number'

  const number = Number(value)
  if (integer && !Number.isInteger(number)) return 'Enter a whole number'
  if (number < min) return `Must be at least ${min.toLocaleString('en-IN')}`
  if (number > max) return `Must be at most ${max.toLocaleString('en-IN')}`

  return null
}
