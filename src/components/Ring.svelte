<script lang="ts">
  import { topics } from '../../topics/index.ts';
  import { progress } from '../lib/progress.svelte.ts';
  import { isDone, QUESTIONS, score } from '../lib/scoring.ts';
  import { t } from '../lib/settings.svelte.ts';
  import { ui } from '../lib/ui.ts';

  const { topic }: { topic: string } = $props();

  const answers = $derived(progress.topics[topic]);
  const right = $derived(answers ? score(answers) : 0);
  const done = $derived(isDone(answers));
  const place = $derived(topics.findIndex(({ id }) => id === topic) + 1);
</script>

<!-- The number is the place in the learning path. The ring fills with right answers. -->
<span class={{ done }}>
  <svg viewBox="0 0 28 28" aria-hidden="true">
    {#if done}
      <circle class="disc" cx="14" cy="14" r="14" />
      <path d="M8.500 14.500 12.500 18.500 19.500 10" />
    {:else}
      <circle cx="14" cy="14" r="12.500" />
      <circle
        class="right"
        cx="14"
        cy="14"
        r="12.500"
        pathLength={QUESTIONS}
        stroke-dasharray="{right} {QUESTIONS}"
      />
      <text x="14" y="18.200">{place}</text>
    {/if}
  </svg>
  <span class="sr-only">
    {t(done ? ui.done : right ? ui.score(right, QUESTIONS) : ui.notStarted)}
  </span>
</span>

<style>
  span {
    flex: none;
    display: block;
    width: 1.75rem;
    height: 1.75rem;
  }
  circle {
    fill: none;
    stroke: var(--line);
    stroke-width: 3;
  }
  .right {
    stroke: var(--good);
    rotate: -90deg;
    transform-origin: center;
  }
  .disc {
    fill: var(--good);
    stroke: none;
  }
  path {
    fill: none;
    stroke: var(--page);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  text {
    fill: var(--ink);
    font: 600 12px var(--font);
    text-anchor: middle;
  }
</style>
