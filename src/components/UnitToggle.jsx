export default function UnitToggle({ options, value, onChange }) {
  return (
    <div role="radiogroup" className="flex rounded-lg bg-white/5 p-0.5 text-xs ring-1 ring-white/10">
      {options.map((option) => {
        const active = option === value
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option)}
            className={`rounded-md px-3 py-1 capitalize transition ${
              active
                ? 'bg-linear-to-r from-violet-500 to-cyan-500 font-semibold text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
