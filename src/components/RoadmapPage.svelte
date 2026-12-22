<script lang="ts">
  import { topics } from '../../topics/index.ts';
  import type { Phrase, Roadmap } from '../../topics/types.ts';
  import { route } from '../lib/route.svelte.ts';
  import { t } from '../lib/settings.svelte.ts';
  import { ui } from '../lib/ui.ts';

  const { roadmap }: { roadmap: Roadmap } = $props();

  const steps = $derived(roadmap.areas.flatMap((area) => area.steps));
  const place = $derived(Number(route.part));
  const step = $derived(steps[place - 1]);
  /** Without a step in the address, the page is the list of all of them. */
  const page = $derived(step ?? roadmap);
  let heading: HTMLElement;

  $effect(() => {
    if (!page) return;
    scrollTo(0, 0);
    heading.focus({ preventScroll: true });
  });
</script>

<!-- Text between backticks is code. -->
{#snippet prose(text: Phrase)}
  {#each t(text).split('`') as part, index (index)}{#if index % 2}<code>
        {part}
      </code>{:else}{part}{/if}{/each}
{/snippet}

<article>
  <header>
    {#if step}<a href="#/{roadmap.id}">{t(ui.allSteps)}</a>{/if}
    <h1 tabindex="-1" bind:this={heading}>{t(page.title)}</h1>
    <p>{@render prose(step ? step.text : roadmap.intro)}</p>
  </header>

  {#if step}
    <ul class="subjects">
      {#each step.subjects as { title, text, tools, links, topic } (title.en)}
        {const live = $derived(topics.find(({ id }) => id === topic))}
        <li>
          <h2>{t(title)}</h2>
          <div>
            <p>{@render prose(text)}</p>
            {#if tools}<p class="tools">{t(ui.tools)}: {tools.join(', ')}</p>{/if}
            <p class="links">
              {#if live}<a class="live" href="#/{live.id}">{t(ui.tryLive(live.title))}</a>{/if}
              {#each links as { name, url } (url)}<a href={url}>{name}</a>{/each}
            </p>
          </div>
        </li>
      {/each}
    </ul>
    {#if step.project}
      <section>
        <h2>{t(ui.project(step.project.title))}</h2>
        <p>{@render prose(step.project.text)}</p>
      </section>
    {/if}
    <nav aria-label={t(roadmap.title)}>
      {#if place > 1}<a class="button" href="#/{roadmap.id}/{place - 1}">{t(ui.back)}</a>{/if}
      <span>{t(ui.step(place, steps.length))}</span>
      {#if place < steps.length}
        <a class="button main" href="#/{roadmap.id}/{place + 1}">{t(ui.nextStep)}</a>
      {/if}
    </nav>
  {:else}
    {#each roadmap.areas as area (area)}
      <div class="area">
        {#if area.title && area.text}
          <h2>{t(area.title)}</h2>
          <p>{t(area.text)}</p>
        {/if}
        <ol>
          {#each area.steps as step (step)}
            {const number = $derived(steps.indexOf(step) + 1)}
            <li>
              <span class="number">{number}</span>
              <div>
                <a href="#/{roadmap.id}/{number}">{t(step.title)}</a>
                <p>{@render prose(step.text)}</p>
              </div>
              <small>{t(ui.subjects(step.subjects.length))}</small>
            </li>
          {/each}
        </ol>
      </div>
    {/each}
  {/if}
</article>

<style>
  article {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--gap-4);
  }
  header {
    display: grid;
    justify-items: start;
    gap: var(--gap-2);
  }
  header p {
    color: var(--muted);
    font-size: var(--step-1);
    line-height: 1.45;
  }
  code {
    padding: 0.1em 0.35em;
    border-radius: 0.35em;
    background: var(--tile);
    color: var(--ink);
    font: inherit;
    overflow-wrap: anywhere;
    box-decoration-break: clone;
  }
  ul,
  ol {
    display: grid;
    list-style: none;
  }
  li {
    max-width: none;
  }

  .subjects {
    gap: var(--gap-4);
  }
  .subjects li {
    display: grid;
    grid-template-columns: 15rem minmax(0, 1fr);
    gap: 0.4rem var(--gap-4);
  }
  .subjects h2 {
    font-size: var(--step-1);
    letter-spacing: -0.02em;
    line-height: 1.25;
  }
  .tools,
  .links {
    margin-top: 0.5rem;
    color: var(--muted);
    font-size: var(--step--1);
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1.25rem;
  }
  .live {
    color: var(--ink);
    font-weight: 600;
  }
  section {
    display: grid;
    gap: var(--gap-2);
    padding: var(--gap-3);
    border-radius: var(--corner-large);
    background: var(--tile);
  }
  section h2 {
    font-size: var(--step-1);
  }
  section code {
    background: var(--node);
  }
  nav {
    display: flex;
    align-items: center;
    gap: var(--gap-2);
  }
  nav span {
    min-width: 4.5rem;
    color: var(--muted);
    text-align: center;
  }

  .area > p {
    margin-top: 0.4rem;
    color: var(--muted);
  }
  .area h2 ~ ol {
    margin-top: var(--gap-3);
  }
  ol {
    gap: var(--gap-3);
  }
  ol li {
    position: relative;
    display: grid;
    grid-template-columns: 1.75rem minmax(0, 1fr) auto;
    gap: 0 var(--gap-2);
  }
  .number {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  ol a {
    font-weight: 600;
    text-decoration: none;
  }
  ol li:hover a {
    text-decoration: underline;
  }
  /* The whole row opens the step. */
  ol a::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: var(--corner);
  }
  ol a:focus-visible {
    outline: none;
  }
  ol a:focus-visible::after {
    outline: 3px solid var(--ink);
    outline-offset: 4px;
  }
  small {
    color: var(--muted);
    font-size: var(--step--1);
  }

  @media (max-width: 52rem) {
    article {
      gap: var(--gap-3);
    }
    .subjects {
      gap: var(--gap-3);
    }
    .subjects li {
      grid-template-columns: minmax(0, 1fr);
    }
    .area:not(:first-of-type) {
      margin-top: var(--gap-3);
    }
    ol li {
      grid-template-columns: 1.75rem minmax(0, 1fr);
    }
    small {
      grid-column: 2;
    }
  }
</style>
