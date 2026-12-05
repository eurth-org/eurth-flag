import { describe, expect, it } from 'vitest';
import { keepInRange, keptNote } from '../src/ui/range';

describe('a slider’s number box', () => {
  it('keeps a number above the limit at the limit (48 rays, Nosrama’s test)', () => {
    expect(keepInRange(60, 4, 48, 2)).toEqual({ value: 48, past: 'over' });
    expect(keepInRange(1000, 4, 48, 2)).toEqual({ value: 48, past: 'over' });
  });

  it('keeps a number below the limit at the limit (stripe width 0.25, Nosrama’s test)', () => {
    expect(keepInRange(0.25, 0.5, 10, 0.5)).toEqual({ value: 0.5, past: 'under' });
    expect(keepInRange(-3, 1, 16)).toEqual({ value: 1, past: 'under' });
  });

  it('puts a number within the limits on the slider’s steps, without a note', () => {
    expect(keepInRange(7, 4, 48, 2)).toEqual({ value: 8, past: null });
    expect(keepInRange(2.3, 0.5, 10, 0.5)).toEqual({ value: 2.5, past: null });
    expect(keepInRange(0.1 + 0.2, 0, 1, 0.1)).toEqual({ value: 0.3, past: null });
    expect(keepInRange(5, 1, 16)).toEqual({ value: 5, past: null });
  });

  it('says what happened in plain words', () => {
    expect(keptNote('Rays', keepInRange(60, 4, 48, 2), 4, 48)).toBe('Rays: 48 at most, so it’s 48 now.');
    expect(keptNote('Width', keepInRange(0.25, 0.5, 10, 0.5), 0.5, 10)).toBe('Width: 0.5 at least, so it’s 0.5 now.');
  });
});
