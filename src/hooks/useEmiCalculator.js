import { useMemo, useState } from 'react'
import { LIMITS, calculateEmi, validateNumber } from '../utils/emi'

const INITIAL_VALUES = { amount: '500000', rate: '8.5', tenure: '5' }

/**
 * Owns the calculator state. Inputs are kept as raw strings so the user can
 * type freely (e.g. "8." or an empty field); errors and results are derived.
 */
export function useEmiCalculator() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [tenureUnit, setTenureUnit] = useState('years')

  const setField = (field, value) => setValues((prev) => ({ ...prev, [field]: value }))

  const changeTenureUnit = (unit) => {
    if (unit === tenureUnit) return

    // Convert the current tenure so the loan period stays the same.
    const current = Number(values.tenure)
    if (values.tenure.trim() !== '' && Number.isFinite(current)) {
      const converted = unit === 'months' ? current * 12 : Math.max(1, Math.round(current / 12))
      setField('tenure', String(converted))
    }
    setTenureUnit(unit)
  }

  const errors = useMemo(
    () => ({
      amount: validateNumber(values.amount, LIMITS.amount),
      rate: validateNumber(values.rate, LIMITS.rate),
      tenure: validateNumber(values.tenure, LIMITS.tenure[tenureUnit], { integer: true }),
    }),
    [values, tenureUnit],
  )

  const isValid = Object.values(errors).every((error) => error === null)

  const result = useMemo(() => {
    if (!isValid) return null

    const principal = Number(values.amount)
    const months = Number(values.tenure) * (tenureUnit === 'years' ? 12 : 1)

    return { principal, months, ...calculateEmi(principal, Number(values.rate), months) }
  }, [isValid, values, tenureUnit])

  return {
    values,
    errors,
    result,
    tenureUnit,
    setField,
    changeTenureUnit,
    reset: () => {
      setValues(INITIAL_VALUES)
      setTenureUnit('years')
    },
  }
}
