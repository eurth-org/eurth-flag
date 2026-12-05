<script lang="ts">
  import { calm, niceWatcher, toast } from '@eurth/style';
  import { keepInRange, keptNote } from './range';

  // A number as a slider with its value beside it, editable either way.
  let {
    value,
    label,
    min,
    max,
    step = 1,
    unit = '',
    typedMin = min,
    typedMax = max,
    onchange,
  }: {
    value: number;
    label: string;
    min: number;
    max: number;
    step?: number;
    unit?: string;
    /** Wider limits for a typed number than the slider's own (an emblem's place may go off the flag). */
    typedMin?: number;
    typedMax?: number;
    onchange: (value: number) => void;
  } = $props();

  const fill = $derived(Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)));

  let range: HTMLInputElement | undefined = $state();
  let spinning = $state(false);

  function set(raw: string) {
    const n = Number(raw);
    if (raw !== '' && Number.isFinite(n)) onchange(keepInRange(n, typedMin, typedMax, step).value);
  }

  // A typed number is kept within the slider's limits, so the box, the slider and the flag
  // agree. Past a limit, the box says so, and does one full spin (nothing for reduced motion).
  /** While typing: a number already past the top is kept at once, without waiting for Enter. */
  function typing(box: HTMLInputElement) {
    if (Number(box.value) > typedMax) typed(box);
  }

  function typed(box: HTMLInputElement) {
    const n = Number(box.value);
    if (box.value === '' || !Number.isFinite(n)) {
      box.value = String(value);
      return;
    }
    const kept = keepInRange(n, typedMin, typedMax, step);
    box.value = String(kept.value);
    onchange(kept.value);
    if (!kept.past) return;
    toast(keptNote(label, kept, typedMin, typedMax, unit));
    if (!calm()) spinning = true;
  }

  // The suite's wink: "Nice." when a number settles on 69.
  const watch = niceWatcher();
  $effect(() => watch(value, () => range));
</script>

<label class="slider">
  <span class="name">{label}</span>
  <input bind:this={range} class="range" type="range" {min} {max} {step} {value} style:--fill="{fill}%" oninput={(e) => set(e.currentTarget.value)} />
  <span class="number">
    <input type="number" min={typedMin} max={typedMax} {step} {value} class:spinning aria-label="{label}{unit ? ` (${unit})` : ''}" oninput={(e) => typing(e.currentTarget)} onchange={(e) => typed(e.currentTarget)} onanimationend={() => (spinning = false)} />
    <span class="unit" aria-hidden="true">{unit}</span>
  </span>
</label>

<style>
  .slider {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr) 78px;
    align-items: center;
    gap: var(--space-2);
  }

  .name {
    color: var(--ink-muted);
    font-size: 13px;
  }

  .number {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  .number input {
    width: 58px;
    padding: 2px 4px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-control);
    background: var(--surface);
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  /* Nosrama's full tilt spin, once, when a typed number went past the limit. */
  .number input.spinning {
    animation: spin 0.6s cubic-bezier(0.3, 1.2, 0.5, 1);
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .unit {
    width: 14px;
    color: var(--ink-muted);
    font-size: 12px;
  }

  @media (max-width: 420px) {
    .slider {
      grid-template-columns: 72px minmax(0, 1fr) 70px;
    }
  }
</style>
