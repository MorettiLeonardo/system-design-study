<script lang="ts">
  import { topics } from '../../topics/index.ts';
  import type { Topic } from '../../topics/types.ts';
  import { progress } from '../lib/progress.svelte.ts';
  import { route } from '../lib/route.svelte.ts';
  import { t } from '../lib/settings.svelte.ts';
  import { ui } from '../lib/ui.ts';
  import Quiz from './Quiz.svelte';
  import Simulation from './Simulation.svelte';
  import Video from './Video.svelte';

  const { topic }: { topic: Topic } = $props();

  /** The introduction is the first step, so nothing has to be read before the page makes sense. */
  const steps = $derived([{ uses: [], text: topic.intro }, ...topic.tryThis]);
  const step = $derived(steps[Number(route.part)] ? Number(route.part) : 0);
  const last = $derived(step === steps.length - 1);
  const part = $derived(
    (['video', 'summary', 'quiz'] as const).find((name) => name === route.part) ?? 'steps',
  );
  const parts = $derived([
    { name: 'steps', href: `#/${topic.id}`, label: ui.steps },
    { name: 'video', href: `#/${topic.id}/video`, label: ui.video },
    { name: 'summary', href: `#/${topic.id}/summary`, label: ui.summary },
    { name: 'quiz', href: `#/${topic.id}/quiz`, label: ui.quiz },
  ]);
  const next = $derived(topics[topics.indexOf(topic) + 1]);
  let heading: HTMLElement;

  $effect(() => {
    // Moving between steps keeps the place, so the diagram stays in view. A new part starts on top.
    if (!part) return;
    scrollTo(0, 0);
    heading.focus({ preventScroll: true });
  });
  $effect(() => progress.visit(topic.id));
</script>

<article>
  <header>
    <h1 tabindex="-1" bind:this={heading}>{t(topic.title)}</h1>
    <nav class="segmented" aria-label={t(topic.title)}>
      {#each parts as { name, href, label } (name)}
        <a {href} aria-current={name === part ? 'page' : undefined}>{t(label)}</a>
      {/each}
    </nav>
  </header>

  {#if part === 'steps'}
    <Simulation {topic} experiment={steps[step] ?? { uses: [], text: topic.intro }} more>
      <nav class="moves" aria-label={t(ui.steps)}>
        {#if step > 0}
          <a class="button" href="#/{topic.id}/{step - 1}">{t(ui.back)}</a>
          <span>{t(ui.step(step, steps.length - 1))}</span>
        {/if}
        <!-- One link for every step, so the keyboard focus stays on it. -->
        <a
          class={['button', (step === 0 || last) && 'main']}
          href="#/{topic.id}/{last ? 'summary' : step + 1}"
        >
          {t(last ? ui.toSummary : step === 0 ? ui.begin : ui.nextStep)}
        </a>
      </nav>
    </Simulation>
  {:else if part === 'video'}
    <Video {topic} />
  {:else if part === 'summary'}
    <dl>
      <dt>{t(ui.what)}</dt>
      <dd>{t(topic.summary.what)}</dd>
      <dt>{t(ui.why)}</dt>
      <dd>{t(topic.summary.why)}</dd>
      <dt>{t(ui.tradeoff)}</dt>
      <dd>{t(topic.summary.tradeoff)}</dd>
    </dl>
    <a class="button main" href="#/{topic.id}/quiz">{t(ui.toQuiz)}</a>
  {:else}
    <Quiz {topic} {next} />
  {/if}
</article>

<style>
  article {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: var(--gap-4);
  }
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--gap-2) var(--gap-4);
    width: 100%;
  }
  .moves {
    display: flex;
    align-items: center;
    gap: var(--gap-2);
  }
  .moves span {
    min-width: 3.5rem;
    color: var(--muted);
    text-align: center;
  }
  dl {
    display: grid;
    grid-template-columns: 11rem minmax(0, 1fr);
    gap: var(--gap-4);
    max-width: 52rem;
    padding-block: var(--gap-3);
    font-size: var(--step-1);
    line-height: 1.45;
  }
  dt {
    font-weight: 600;
  }
  dd {
    text-wrap: pretty;
  }
  @media (max-width: 52rem) {
    article {
      gap: var(--gap-3);
    }
    header .segmented {
      width: 100%;
      overflow-x: auto;
    }
    header .segmented a {
      padding-inline: 0.25rem;
    }
    dl {
      grid-template-columns: minmax(0, 1fr);
      gap: 0.25rem;
    }
    dd {
      margin-bottom: var(--gap-3);
    }
  }
</style>
