<script lang="ts">
  import { untrack, type Snippet } from 'svelte';
  import type { Experiment, Run, Tone, Topic } from '../../topics/types.ts';
  import { format } from '../../topics/format.ts';
  import { settings, t } from '../lib/settings.svelte.ts';
  import { ui } from '../lib/ui.ts';
  import Board from './Board.svelte';
  import Chart from './Chart.svelte';
  import Controls from './Controls.svelte';

  type Props = {
    topic: Topic;
    /** What to try now. Only the controls it uses are shown. */
    experiment: Experiment;
    /** Offers the other controls, the chart and the calculation below the diagram. */
    more?: boolean;
    /** Shown under the text of the experiment. */
    children?: Snippet;
  };
  const { topic, experiment, more = false, children }: Props = $props();

  // A run changes many times per frame, so it stays outside Svelte's tracking and the page reads a
  // snapshot of it four times per second.
  const read = (from: Run) => ({
    params: { ...from.params },
    actions: from.actions().map((label, index) => ({ label, index })),
    metrics: from.metrics(),
    working: from.working(),
    history: [...from.history],
    limit: from.limit(),
  });
  // The page is rebuilt for every topic, so the first value is the only one needed.
  let run = $state.raw(untrack(() => topic.start()));
  let view = $state.raw(untrack(() => read(run)));
  let paused = $state(false);
  let speed = $state(1);

  const used = (key: string | number) => experiment.uses.includes(key);
  /** The system is doing as badly as its worst reading. */
  const tone = $derived(
    (['bad', 'warn'] as const).find((bad) => view.metrics.some((m) => m.tone === bad)) ??
      ('good' satisfies Tone),
  );
  const causes = $derived(
    tone === 'good' ? [] : view.metrics.filter((m) => m.tone === tone).map((m) => t(m.label)),
  );
  const refresh = () => (view = read(run));

  function onset(id: string, value: number | boolean | string): void {
    run.set(id, value);
    refresh();
  }
  function onact(index: number): void {
    run.act(index);
    refresh();
  }
  function restart(): void {
    run = topic.start();
    refresh();
  }
</script>

{#snippet sign(tone: Tone)}
  <svg class={tone} viewBox="0 0 20 20" aria-hidden="true">
    {#if tone === 'good'}
      <circle cx="10" cy="10" r="9" /><path class="mark" d="m6 10.500 3 3L14.500 7" />
    {:else}
      <path d="M10 1 19.500 18.500H.5z" /><path class="mark" d="M10 7v5.500M10 14.700v1.500" />
    {/if}
  </svg>
{/snippet}

<section class="simulation" aria-label={t(topic.title)}>
  <div class="task">
    <p aria-live="polite">{t(experiment.text)}</p>
    {#if experiment.uses.length}
      <div class="controls" role="group" aria-label={t(ui.controls)}>
        <Controls
          controls={topic.controls.filter(({ id }) => used(id))}
          params={view.params}
          actions={view.actions.filter(({ index }) => used(index))}
          {onset}
          {onact}
        />
      </div>
    {/if}
    {#if children}<div class="moves">{@render children()}</div>{/if}
  </div>

  <div class="stage">
    <div class="bar">
      <p>
        {@render sign(tone)}
        <span>
          <strong role="status">{t(ui.tones[tone])}</strong>{#if causes.length}<span class="causes">
              : {causes.join(', ')}
            </span>{/if}
        </span>
      </p>
      <div class="run">
        <button class="button" type="button" onclick={() => (paused = !paused)}>
          {t(paused ? ui.resume : ui.pause)}
        </button>
        <button class="button" type="button" onclick={restart}>{t(ui.restart)}</button>
      </div>
    </div>
    <Board
      {run}
      speed={paused ? 0 : speed}
      label="{t(ui.diagram)}: {t(topic.title)}"
      onupdate={refresh}
    />
    <ul class="legend">
      {#each topic.legend as { color, label } (color)}
        <li>
          <i class={{ cross: color === 'bad' }} style:--color="var(--{color})"></i>{t(label)}
        </li>
      {/each}
    </ul>
  </div>

  <dl class={{ six: view.metrics.length === 6 }} aria-label={t(ui.readings)}>
    {#each view.metrics as { label, value, unit, tone } (label.en)}
      <div class={tone}>
        <dt>{t(label)}</dt>
        <dd>
          {format(value, unit, settings.lang)}
          {#if tone === 'warn' || tone === 'bad'}
            {@render sign(tone)}<span class="sr-only">{t(ui.tones[tone])}</span>
          {/if}
        </dd>
      </div>
    {/each}
  </dl>

  {#if more}
    <div class="more">
      <details>
        <summary>{t(ui.moreControls)}</summary>
        <div class="controls" role="group" aria-label={t(ui.moreControls)}>
          <Controls
            controls={topic.controls.filter(({ id }) => !used(id))}
            params={view.params}
            actions={view.actions.filter(({ index }) => !used(index))}
            {onset}
            {onact}
          />
          <fieldset class="speed">
            <legend>{t(ui.speed)}</legend>
            <div class="segmented">
              {#each [0.5, 1, 2] as value (value)}
                <label>
                  <input class="sr-only" type="radio" {value} bind:group={speed} />
                  {format(value, 'x', settings.lang)}
                </label>
              {/each}
            </div>
          </fieldset>
        </div>
      </details>
      {#if topic.chart || view.working.length}
        <details>
          <summary>{t(ui.numbers)}</summary>
          <div class="numbers">
            {#each view.working as sentence, index (index)}
              <p>{t(sentence)}</p>
            {/each}
            {#if topic.chart}
              <Chart chart={topic.chart} history={view.history} limit={view.limit} />
            {/if}
          </div>
        </details>
      {/if}
    </div>
  {/if}
</section>

<style>
  .simulation {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--gap-3);
    width: 100%;
  }
  .task {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 18rem;
    gap: var(--gap-3) var(--gap-5);
  }
  /* An introduction has no controls beside it. */
  .task:not(:has(.controls)) p {
    grid-column: 1 / -1;
  }
  /* The height fits the longest text, so the buttons and the diagram stay put from step to step. */
  .task:has(.moves) {
    grid-template-rows: 1fr auto;
    min-height: 16rem;
  }
  .task .controls {
    grid-area: 1 / 2 / span 2;
  }
  .moves {
    grid-area: 2 / 1;
  }
  .task p {
    max-width: 52ch;
    font-size: 1.625rem;
    line-height: 1.35;
    letter-spacing: -0.015em;
  }
  .controls {
    display: grid;
    align-content: start;
    gap: var(--gap-3);
  }

  .stage {
    min-width: 0;
    border-radius: var(--corner-large);
    background: var(--tile);
  }
  .bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--gap-1) var(--gap-3);
    padding: 1rem 1.25rem 0 1.5rem;
  }
  .bar p {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    line-height: 1.3;
  }
  .run {
    display: flex;
    gap: var(--gap-1);
  }
  .run .button {
    min-height: 2.25rem;
    padding: 0.3rem 0.95rem;
    background: var(--node);
    font-size: var(--step--1);
  }
  .run .button:hover {
    background: var(--line);
  }
  svg {
    flex: none;
    width: 1.3rem;
  }
  svg.good {
    fill: var(--good);
  }
  svg.warn {
    fill: var(--strain);
  }
  svg.bad {
    fill: var(--over);
  }
  .mark {
    fill: none;
    stroke: var(--page);
    stroke-width: 2.2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.15rem 1.25rem;
    padding: 0.25rem 1.25rem 1.25rem;
    color: var(--muted);
    font-size: var(--step--1);
    list-style: none;
  }
  .legend li {
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }
  .legend i {
    flex: none;
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 50%;
    background: var(--color);
  }
  .legend .cross {
    border-radius: 0;
    background:
      linear-gradient(45deg, transparent 38%, var(--color) 38% 62%, transparent 62%),
      linear-gradient(-45deg, transparent 38%, var(--color) 38% 62%, transparent 62%);
  }

  dl {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--gap-3);
    padding-inline: 1.5rem;
  }
  .six {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  /* The label comes first for screen readers, and below the number for the eye. */
  dl > div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
  }
  dt {
    color: var(--muted);
    font-size: var(--step--1);
    line-height: 1.35;
  }
  dd {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    font-weight: 600;
    font-size: var(--step-2);
    line-height: 1.25;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }
  .warn dd {
    color: var(--strain);
  }
  .bad dd {
    color: var(--over);
  }

  .more {
    display: grid;
    border-bottom: 1px solid var(--line);
  }
  details {
    border-top: 1px solid var(--line);
  }
  summary {
    padding: 1rem 1.5rem;
    font-weight: 600;
    cursor: pointer;
  }
  details .controls {
    align-items: start;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    gap: var(--gap-3) var(--gap-5);
    padding: 0.25rem 1.5rem var(--gap-4);
  }
  .speed legend {
    margin-bottom: 0.4rem;
    padding: 0;
    font-weight: 600;
  }
  .speed .segmented {
    background: var(--tile);
  }
  .numbers {
    display: grid;
    gap: var(--gap-2);
    padding: 0.25rem 1.5rem var(--gap-4);
  }

  @media (max-width: 52rem) {
    .task,
    .task:has(.moves) {
      display: flex;
      flex-direction: column;
      min-height: 0;
    }
    .task p {
      font-size: var(--step-1);
    }
    /* The bar keeps its height in every state, so the diagram does not jump. The readings below name
       the cause too. */
    .causes {
      display: none;
    }
    .bar p {
      font-size: var(--step--1);
      line-height: 1.2;
    }
    .bar {
      flex-wrap: nowrap;
      padding: 0.875rem 0.875rem 0 1rem;
    }
    dl {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--gap-2);
      padding-inline: 1rem;
    }
    .six {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    dd {
      font-size: 1.5rem;
    }
    .six dd {
      font-size: 1.125rem;
    }
    summary,
    details .controls,
    .numbers {
      padding-inline: 1rem;
    }
  }
</style>
