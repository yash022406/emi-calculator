/** Slider positions run from 0 to 100; the breakpoint always sits at the middle. */
const MID = 50

const roundTo = (value, step) => Math.round(value / step) * step

/**
 * Two-part slider scale: the first half of the track covers 0 → breakpoint
 * and the second half covers breakpoint → max, each with its own rounding
 * step. Gives fine control over common amounts and still reaches the top.
 * The first half is anchored at 0 (then clamped to min) so dragging lands on
 * round values such as 5,00,000 rather than 5,01,000.
 */
export function createSplitScale({ min, max, breakpoint, lowStep, highStep }) {
  const toPosition = (value) =>
    value <= breakpoint
      ? (value / breakpoint) * MID
      : MID + ((value - breakpoint) / (max - breakpoint)) * MID

  const fromPosition = (position) => {
    const value =
      position <= MID
        ? roundTo((position / MID) * breakpoint, lowStep)
        : roundTo(breakpoint + ((position - MID) / MID) * (max - breakpoint), highStep)

    return Math.min(Math.max(value, min), max)
  }

  return { toPosition, fromPosition, mark: { position: MID, value: breakpoint } }
}
