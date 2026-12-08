import { formatCurrency } from '../utils/format'
import DonutChart from './DonutChart'

function SummaryRow({ label, value, dotClass }) {
  return (
    <div className="flex items-center justify-between py-3 text-sm">
      <span className="flex items-center gap-2 text-slate-400">
        {dotClass && <span className={`size-2.5 rounded-full ${dotClass}`} />}
        {label}
      </span>
      <span className="font-semibold text-white tabular-nums">{value}</span>
    </div>
  )
}

export default function ResultPanel({ result }) {
  if (!result) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
        <span className="text-4xl">🧮</span>
        <p className="font-medium text-slate-300">Fix the highlighted fields</p>
        <p className="text-sm text-slate-500">Your EMI breakdown will appear here.</p>
      </div>
    )
  }

  const { emi, principal, totalInterest, totalPayment, months } = result

  return (
    <div className="flex h-full flex-col" aria-live="polite">
      <p className="text-sm font-medium tracking-wide text-slate-400 uppercase">Monthly EMI</p>
      <p className="mt-1 bg-linear-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-4xl font-extrabold text-transparent tabular-nums sm:text-5xl">
        {formatCurrency(emi)}
      </p>
      <p className="mt-1 text-xs text-slate-500">for {months} months</p>

      <div className="my-6">
        <DonutChart principal={principal} interest={totalInterest} />
      </div>

      <div className="mt-auto divide-y divide-white/10 border-t border-white/10">
        <SummaryRow label="Principal amount" value={formatCurrency(principal)} dotClass="bg-violet-500" />
        <SummaryRow label="Total interest" value={formatCurrency(totalInterest)} dotClass="bg-cyan-400" />
        <SummaryRow label="Total payable" value={formatCurrency(totalPayment)} />
      </div>
    </div>
  )
}
