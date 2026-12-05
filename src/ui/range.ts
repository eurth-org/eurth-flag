/**
 * What a slider's number box does with a typed number: it keeps it within the slider's own
 * limits and on its steps, so the box, the slider and the flag always agree. `past` says
 * which limit a typed number went beyond, so the box can say so (and do its little spin).
 */
export interface Kept {
  value: number;
  past: 'over' | 'under' | null;
}

const decimals = (step: number): number => {
  const text = String(step);
  const dot = text.indexOf('.');
  return dot < 0 ? 0 : text.length - dot - 1;
};

export function keepInRange(n: number, min: number, max: number, step = 1): Kept {
  const past = n > max ? 'over' : n < min ? 'under' : null;
  const within = Math.min(max, Math.max(min, n));
  const snapped = min + Math.round((within - min) / step) * step;
  const value = Number(Math.min(max, Math.max(min, snapped)).toFixed(decimals(step)));
  return { value, past };
}

/** The plain words a number box says when it kept a typed number within its limits. */
export function keptNote(label: string, kept: Kept, min: number, max: number, unit = ''): string {
  const limit = kept.past === 'over' ? `${max}${unit} at most` : `${min}${unit} at least`;
  return `${label}: ${limit}, so it’s ${kept.value}${unit} now.`;
}
