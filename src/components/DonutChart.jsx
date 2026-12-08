const RADIUS = 42
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** Principal vs. interest split, drawn as two SVG arcs. */
export default function DonutChart({ principal, interest }) {
  const total = principal + interest
  const interestShare = total > 0 ? interest / total : 0
  const interestLength = interestShare * CIRCUMFERENCE

  return (
    <div className="relative mx-auto size-40">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id="principal-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="interest-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="url(#principal-gradient)" strokeWidth="10" />
        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          fill="none"
          stroke="url(#interest-gradient)"
          strokeWidth="10"
          strokeDasharray={`${interestLength} ${CIRCUMFERENCE}`}
          className="transition-[stroke-dasharray] duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-white">{Math.round(interestShare * 100)}%</span>
        <span className="text-xs text-slate-400">interest</span>
      </div>
    </div>
  )
}
