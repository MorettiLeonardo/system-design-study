<script lang="ts">
  import type { AnyControl, Params, Phrase } from '../../topics/types.ts';
  import { format } from '../../topics/format.ts';
  import { settings, t } from '../lib/settings.svelte.ts';

  type Props = {
    controls: AnyControl[];
    params: Params;
    /** With the position of each one, because only some may be shown. */
    actions: { label: Phrase; index: number }[];
    onset: (id: string, value: number | boolean | string) => void;
    onact: (index: number) => void;
  };
  const { controls, params, actions, onset, onact }: Props = $props();
</script>

{#each controls as control (control.id)}
  {const value = $derived(params[control.id])}
  {#if control.kind === 'range'}
    {const index = $derived(control.values.indexOf(Number(value)))}
    {const shown = $derived(format(Number(value), control.unit, settings.lang))}
    <label class="range">
      <span>{t(control.label)}</span>
      <span class="value" aria-hidden="true">{shown}</span>
      <input
        type="range"
        min="0"
        max={control.values.length - 1}
        value={index}
        style:--share={index / (control.values.length - 1)}
        aria-valuetext={shown}
        oninput={(event) =>
          onset(control.id, control.values[event.currentTarget.valueAsNumber] ?? Number(value))}
      />
    </label>
  {:else if control.kind === 'switch'}
    <label class="switch">
      {t(control.label)}
      <input
        type="checkbox"
        role="switch"
        checked={value === true}
        onchange={(event) => onset(control.id, event.currentTarget.checked)}
      />
    </label>
  {:else}
    <fieldset>
      <legend>{t(control.label)}</legend>
      {#each control.options as option (option.value)}
        <label>
          <input
            type="radio"
            name={control.id}
            checked={value === option.value}
            onchange={() => onset(control.id, option.value)}
          />
          {t(option.label)}
        </label>
      {/each}
    </fieldset>
  {/if}
{/each}
{#if actions.length}
  <div class="actions">
    {#each actions as { label, index }, place (index)}
      <button class={['button', place === 0 && 'main']} type="button" onclick={() => onact(index)}>
        {t(label)}
      </button>
    {/each}
  </div>
{/if}

<style>
  .range {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: end;
    gap: 0.35rem var(--gap-2);
  }
  span,
  legend,
  .switch {
    font-weight: 600;
    font-size: 0.9375rem;
    line-height: 1.3;
  }
  legend {
    margin-bottom: 0.4rem;
    padding: 0;
  }
  .switch {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--gap-2);
    cursor: pointer;
  }

  .range input {
    --knob: 1.5rem;
    /* The filled part ends under the middle of the knob. */
    --fill: calc(var(--share) * (100% - var(--knob)) + var(--knob) / 2);
    appearance: none;
    grid-column: 1 / -1;
    width: 100%;
    height: 0.5rem;
    margin: 0.5rem 0;
    border-radius: 0.25rem;
    background: linear-gradient(
      to right,
      var(--ink) var(--fill),
      color-mix(in oklab, var(--page), var(--ink) 20%) var(--fill)
    );
    cursor: pointer;
  }
  .range input::-webkit-slider-thumb {
    appearance: none;
    width: var(--knob);
    height: var(--knob);
    border: 0.375rem solid var(--ink);
    border-radius: 50%;
    background: var(--page);
  }
  .range input::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--knob);
    height: var(--knob);
    border: 0.375rem solid var(--ink);
    border-radius: 50%;
    background: var(--page);
  }
  .range input:focus-visible {
    outline-offset: 0.6rem;
  }

  fieldset label {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-inline: -0.6rem;
    padding: 0.45rem 0.6rem;
    border-radius: var(--corner);
    font-size: 0.9375rem;
    line-height: 1.3;
    cursor: pointer;
  }
  fieldset label:hover {
    background: color-mix(in oklab, var(--page), var(--ink) 6%);
  }
  fieldset label:has(:checked) {
    background: var(--tile);
    font-weight: 600;
  }
  fieldset input {
    flex: none;
    appearance: none;
    width: 1.15rem;
    height: 1.15rem;
    margin: 0;
    border: 2px solid var(--muted);
    border-radius: 50%;
  }
  fieldset input:checked {
    border: 0.35rem solid var(--ink);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  @media (forced-colors: active) {
    input {
      appearance: auto;
    }
  }
</style>
