<script lang="ts">
  import { topics } from '../../topics/index.ts';
  import { roadmaps } from '../../topics/roadmaps/index.ts';
  import { progress } from '../lib/progress.svelte.ts';
  import { isDone, nextTopic, QUESTIONS, score } from '../lib/scoring.ts';
  import { t } from '../lib/settings.svelte.ts';
  import { ui } from '../lib/ui.ts';
  import Ring from './Ring.svelte';
  import Simulation from './Simulation.svelte';
  import Thumb from './Thumb.svelte';

  const ids = topics.map(({ id }) => id);
  const demo = topics.find(({ id }) => id === 'caching');
  const groups = (['core', 'example'] as const).map((group) => ({
    group,
    name: group === 'core' ? ui.core : ui.examples,
    topics: topics.filter((topic) => topic.group === group),
  }));

  const done = $derived(ids.filter((id) => isDone(progress.topics[id])).length);
  const next = $derived(topics.find(({ id }) => id === nextTopic(ids, progress.topics)));
  const right = (id: string) => score(progress.topics[id] ?? []);
</script>

<header>
  <h1>{t(ui.headline)}</h1>
  <p>{t(ui.lead)}</p>
  {#if next && progress.loaded}
    <a class="button main" href="#/{next.id}">
      {t((done || right(next.id) ? ui.resumeTopic : ui.start)(next.title))}
    </a>
  {/if}
</header>

{#if demo}
  <Simulation topic={demo} experiment={{ uses: ['rate', 0], text: ui.tryHome }} />
{/if}

<section aria-labelledby="path">
  <h2 id="path">{t(ui.path)}</h2>
  <p>{t(ui.pathLead(done, topics.length))}</p>

  {#each groups as { group, name, topics } (group)}
    <h3>{t(name)}</h3>
    <ol class={group}>
      {#each topics as topic (topic.id)}
        <li>
          <Thumb {topic} />
          <div>
            <div class="title">
              <Ring topic={topic.id} />
              <a href="#/{topic.id}">{t(topic.title)}</a>
            </div>
            <p>{t(topic.tagline)}</p>
            <small>
              {#if isDone(progress.topics[topic.id])}
                {t(ui.done)}
              {:else if right(topic.id)}
                {t(ui.score(right(topic.id), QUESTIONS))}
              {:else}
                {t(ui.levels[topic.level - 1] ?? ui.name)}, {t(ui.minutes(topic.minutes))}
              {/if}
            </small>
          </div>
        </li>
      {/each}
    </ol>
  {/each}
</section>

<section aria-labelledby="roadmaps">
  <h2 id="roadmaps">{t(ui.roadmaps)}</h2>
  <p>{t(ui.roadmapsLead)}</p>
  <ul>
    {#each roadmaps as { id, title, tagline, areas } (id)}
      {const steps = $derived(areas.flatMap((area) => area.steps))}
      <li>
        <a href="#/{id}">{t(title)}</a>
        <p>{t(tagline)}</p>
        <small>{t(ui.roadmapSize(steps.length, steps.flatMap((s) => s.subjects).length))}</small>
      </li>
    {/each}
  </ul>
</section>

<style>
  header {
    display: grid;
    justify-items: center;
    gap: var(--gap-3);
    padding: var(--gap-4) 0 var(--gap-5);
    text-align: center;
  }
  h1 {
    max-width: 15ch;
    font-size: clamp(2.75rem, 1.4rem + 4.4vw, 5rem);
    line-height: 1;
    letter-spacing: -0.04em;
  }
  header p {
    max-width: 44ch;
    color: var(--muted);
    font-size: var(--step-1);
    line-height: 1.4;
  }
  section {
    margin-top: calc(1.5 * var(--gap-5));
  }
  h2 + p {
    margin-top: 0.4rem;
    color: var(--muted);
  }
  h3 {
    margin: var(--gap-4) 0 var(--gap-3);
  }
  ol,
  ul {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--gap-4) var(--gap-3);
    list-style: none;
  }
  .example {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: var(--gap-3);
  }
  ul li {
    gap: 0.3rem;
  }
  li {
    position: relative;
    display: grid;
    align-content: start;
    gap: var(--gap-2);
  }
  .title {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 0.3rem;
  }
  li a {
    font-weight: 600;
    font-size: 1.1875rem;
    line-height: 1.25;
    letter-spacing: -0.02em;
    text-decoration: none;
  }
  /* The whole tile opens the topic. */
  li a::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: var(--corner);
  }
  li a:focus-visible {
    outline: none;
  }
  li a:focus-visible::after {
    outline: 3px solid var(--ink);
    outline-offset: 4px;
  }
  li:hover a {
    text-decoration: underline;
  }
  li p {
    font-size: var(--step--1);
    line-height: 1.5;
  }
  small {
    display: block;
    margin-top: 0.3rem;
    color: var(--muted);
    font-size: var(--step--1);
  }
  @media (max-width: 75rem) {
    ol,
    .example {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 40rem) {
    header {
      padding-top: var(--gap-3);
    }
    ol,
    ul,
    .example {
      grid-template-columns: minmax(0, 1fr);
      gap: var(--gap-3);
    }
    ol li {
      grid-template-columns: 6.5rem minmax(0, 1fr);
      gap: 0.875rem;
    }
  }
</style>
