import { useId, useLayoutEffect, useRef } from 'react'

const identity = (value) => value

/**
 * Text input paired with a range slider. The text box is the source of truth;
 * the slider is clamped so it stays usable while the text is invalid.
 *
 * `format` only changes what is displayed (e.g. adding commas). The value
 * passed to `onChange` is always the raw string without commas.
 *
 * `scale` (optional, see utils/sliderScale) maps slider position to value
 * non-linearly and marks the breakpoint on the track.
 */
export default function InputField({
  label,
  value,
  onChange,
  error,
  min,
  max,
  step,
  prefix,
  suffix,
  addon,
  format = identity,
  formatLimit = identity,
  scale,
}) {
  const id = useId()
  const errorId = `${id}-error`
  const inputRef = useRef(null)
  const caretRef = useRef(null)

  const displayValue = format(value)
  const numeric = Number(value)
  const clamped = Number.isFinite(numeric) ? Math.min(Math.max(numeric, min), max) : min

  // With a scale the slider works in positions (0–100); otherwise in real values.
  const slider = scale
    ? { min: 0, max: 100, step: 0.01, value: scale.toPosition(clamped), toValue: scale.fromPosition }
    : { min, max, step, value: clamped, toValue: identity }
  const progress = ((slider.value - slider.min) / (slider.max - slider.min)) * 100
  const mark = scale?.mark

  // Re-formatting moves the caret to the end. Put it back after the same
  // number of non-comma characters it had before the edit.
  useLayoutEffect(() => {
    const input = inputRef.current
    const charsBeforeCaret = caretRef.current
    if (charsBeforeCaret === null || document.activeElement !== input) return

    let position = 0
    for (let seen = 0; position < displayValue.length && seen < charsBeforeCaret; position++) {
      if (displayValue[position] !== ',') seen++
    }
    input.setSelectionRange(position, position)
    caretRef.current = null
  }, [displayValue])

  const handleTextChange = (e) => {
    const { value: typed, selectionStart } = e.target
    caretRef.current = typed.slice(0, selectionStart).replace(/,/g, '').length
    onChange(typed.replace(/,/g, ''))
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-slate-300">
          {label}
        </label>
        {addon}
      </div>

      <div
        className={`flex items-center rounded-xl border bg-white/5 px-4 transition focus-within:ring-2 ${
          error
            ? 'border-rose-500/60 focus-within:ring-rose-500/30'
            : 'border-white/10 focus-within:border-violet-400/60 focus-within:ring-violet-500/30'
        }`}
      >
        {prefix && <span className="mr-2 text-slate-400">{prefix}</span>}
        <input
          ref={inputRef}
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={displayValue}
          onChange={handleTextChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="w-full bg-transparent py-3 text-lg font-semibold text-white tabular-nums outline-none placeholder:text-slate-600"
        />
        {suffix && <span className="ml-2 whitespace-nowrap text-sm text-slate-400">{suffix}</span>}
      </div>

      <div className="space-y-1.5">
        <div className="relative flex items-center">
          <input
            type="range"
            min={slider.min}
            max={slider.max}
            step={slider.step}
            value={slider.value}
            onChange={(e) => onChange(String(slider.toValue(Number(e.target.value))))}
            aria-label={`${label} slider`}
            aria-valuetext={formatLimit(clamped)}
            style={{ '--progress': `${progress}%` }}
            className="range-slider"
          />
          {mark && (
            <span
              aria-hidden="true"
              style={{ left: `${mark.position}%` }}
              className="pointer-events-none absolute h-3.5 w-0.5 -translate-x-1/2 rounded-full bg-white/40"
            />
          )}
        </div>

        <div className="relative flex justify-between text-[11px] text-slate-500" aria-hidden="true">
          <span>{formatLimit(min)}</span>
          {mark && (
            <span
              style={{ left: `${mark.position}%` }}
              className={`absolute -translate-x-1/2 transition-colors ${
                clamped >= mark.value ? 'font-medium text-violet-300' : ''
              }`}
            >
              {formatLimit(mark.value)}
            </span>
          )}
          <span>{formatLimit(max)}</span>
        </div>
      </div>

      <p
        id={errorId}
        role="alert"
        className={`min-h-5 text-xs text-rose-400 transition-opacity ${error ? 'opacity-100' : 'opacity-0'}`}
      >
        {error}
      </p>
    </div>
  )
}
