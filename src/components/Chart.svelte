<script lang="ts">
  import type { Topic } from '../../topics/types.ts';
  import { format } from '../../topics/format.ts';
  import { settings, t } from '../lib/settings.svelte.ts';
  import { ui } from '../lib/ui.ts';

  type Props = {
    chart: NonNullable<Topic['chart']>;
    history: number[][];
    limit: number | undefined;
  };
  const { chart, history, limit }: Props = $props();

  const SECONDS = 60;
  const HEIGHT = 150;
  const TOP = 18;
  const BOTTOM = HEIGHT - 22;
  const LEFT = 56;
  let width = $state(600);
  let hovered = $state<number>();

  const right = $derived(width - 10);
  const top = $derived(ceiling(Math.max(1, limit ?? 0, ...history.flat()) * 1.05));
  const x = $derived(
    (index: number) => right - ((history.length - 1 - index) / (SECONDS - 1)) * (right - LEFT),
  );
  const y = $derived((value: number) => BOTTOM - (value / top) * (BOTTOM - TOP));
  const show = (value: number) => format(value, chart.unit, settings.lang);
  const reading = $derived(history[hovered ?? history.length - 1]);

  /** The next clean number, so that the axis labels are easy to read. */
  function ceiling(value: number): number {
    const power = 10 ** Math.floor(Math.log10(value));
    return ([1, 2, 4, 5, 10].find((step) => step * power >= value) ?? 10) * power;
  }

  function hover(event: PointerEvent & { currentTarget: SVGElement }): void {
    const share =
      (right - (event.clientX - event.currentTarget.getBoundingClientRect().left)) / (right - LEFT);
    const index = Math.round(history.length - 1 - share * (SECONDS - 1));
    hovered = index >= 0 && index < history.length ? index : undefined;
  }
</script>

<figure bind:clientWidth={width}>
  <figcaption>
    <strong>{t(chart.label)}</strong>
    {#each chart.series as series, i (series.color)}
      <span class="key">
        <i style:background="var(--{series.color})"></i>{t(series.label)}
        <b>{show(reading?.[i] ?? 0)}</b>
      </span>
    {/each}
  </figcaption>
  <svg
    {width}
    height={HEIGHT}
    role="img"
    aria-label={t(chart.label)}
    onpointermove={hover}
    onpointerleave={() => (hovered = undefined)}
  >
    {#each [0, top / 2, top] as tick (tick)}
      <line class="grid" x1={LEFT} x2={right} y1={y(tick)} y2={y(tick)} />
      <text x={LEFT - 8} y={y(tick) + 4} text-anchor="end">{show(tick)}</text>
    {/each}
    {#if limit !== undefined && chart.limit}
      <line class="limit" x1={LEFT} x2={right} y1={y(limit)} y2={y(limit)} />
      <text class="limit-name" x={LEFT + 4} y={y(limit) - 5}>
        {t(chart.limit.label)}: {show(limit)}
      </text>
    {/if}
    {#each chart.series as series, i (series.color)}
      <polyline
        style:stroke="var(--{series.color})"
        points={history.map((sample, at) => `${x(at)},${y(sample[i] ?? 0)}`).join(' ')}
      />
    {/each}
    {#if hovered !== undefined}
      <line class="cursor" x1={x(hovered)} x2={x(hovered)} y1={TOP} y2={BOTTOM} />
    {/if}
    {#each chart.series as series, i (series.color)}
      {#if reading}
        <circle
          r="4.5"
          cx={x(hovered ?? history.length - 1)}
          cy={y(reading[i] ?? 0)}
          style:fill="var(--{series.color})"
        />
      {/if}
    {/each}
    <text x={LEFT} y={HEIGHT - 5}>{t(ui.ago)}</text>
    <text x={right} y={HEIGHT - 5} text-anchor="end">{t(ui.now)}</text>
  </svg>
</figure>

<style>
  figure {
    margin: 0;
    min-width: 0;
  }
  figcaption {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.15rem var(--gap-3);
    font-size: var(--step--1);
  }
  strong {
    font-weight: 600;
    font-size: var(--step-0);
  }
  .key {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
  .key b {
    min-width: 3.5em;
  }
  i {
    align-self: center;
    width: 1rem;
    height: 3px;
  }
  svg {
    display: block;
    touch-action: pan-y;
  }
  text {
    fill: var(--muted);
    font: 400 12px var(--font);
  }
  .limit-name {
    fill: var(--ink);
    paint-order: stroke;
    stroke: var(--page);
    stroke-width: 4px;
  }
  .grid {
    stroke: var(--line);
    stroke-opacity: 0.6;
  }
  .limit {
    stroke: var(--muted);
    stroke-width: 1.5;
    stroke-dasharray: 6 4;
  }
  .cursor {
    stroke: var(--ink);
  }
  polyline {
    fill: none;
    stroke-width: 2.5;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  circle {
    stroke: var(--page);
    stroke-width: 2;
  }
</style>
