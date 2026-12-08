import { useEmiCalculator } from '../hooks/useEmiCalculator'
import { LIMITS } from '../utils/emi'
import { formatIndianNumber, formatShortCurrency } from '../utils/format'
import { createSplitScale } from '../utils/sliderScale'
import InputField from './InputField'
import ResultPanel from './ResultPanel'
import UnitToggle from './UnitToggle'

// First half of the slider: ₹1K → ₹1Cr in ₹1,000 steps. Second half: ₹1Cr → ₹10Cr in ₹1L steps.
const AMOUNT_SCALE = createSplitScale({
  ...LIMITS.amount,
  breakpoint: 1_00_00_000,
  lowStep: 1_000,
  highStep: 1_00_000,
})

export default function EmiCalculator() {
  const { values, errors, result, tenureUnit, setField, changeTenureUnit, reset } = useEmiCalculator()

  return (
    <section className="grid overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 shadow-2xl shadow-violet-950/40 backdrop-blur-xl md:grid-cols-[1.1fr_1fr]">
      <form className="space-y-4 p-6 sm:p-8" onSubmit={(e) => e.preventDefault()} noValidate>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Loan details</h2>
          <button
            type="button"
            onClick={reset}
            className="text-xs text-slate-400 transition hover:text-violet-300"
          >
            Reset
          </button>
        </div>

        <InputField
          label="Loan amount"
          prefix="₹"
          value={values.amount}
          onChange={(v) => setField('amount', v)}
          error={errors.amount}
          format={formatIndianNumber}
          formatLimit={formatShortCurrency}
          scale={AMOUNT_SCALE}
          {...LIMITS.amount}
        />

        <InputField
          label="Interest rate (p.a.)"
          suffix="%"
          value={values.rate}
          onChange={(v) => setField('rate', v)}
          error={errors.rate}
          formatLimit={(v) => `${v}%`}
          {...LIMITS.rate}
        />

        <InputField
          label="Loan tenure"
          suffix={tenureUnit}
          value={values.tenure}
          onChange={(v) => setField('tenure', v)}
          error={errors.tenure}
          formatLimit={(v) => `${v} ${tenureUnit === 'years' ? 'yr' : 'mo'}`}
          addon={<UnitToggle options={['years', 'months']} value={tenureUnit} onChange={changeTenureUnit} />}
          {...LIMITS.tenure[tenureUnit]}
        />
      </form>

      <div className="border-t border-white/10 bg-linear-to-br from-violet-500/10 via-transparent to-cyan-500/10 p-6 sm:p-8 md:border-t-0 md:border-l">
        <ResultPanel result={result} />
      </div>
    </section>
  )
}
