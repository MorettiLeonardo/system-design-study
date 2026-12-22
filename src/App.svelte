<script lang="ts">
  import { topics } from '../topics/index.ts';
  import { roadmaps } from '../topics/roadmaps/index.ts';
  import Home from './components/Home.svelte';
  import RoadmapPage from './components/RoadmapPage.svelte';
  import Sidebar from './components/Sidebar.svelte';
  import TopicPage from './components/TopicPage.svelte';
  import { progress } from './lib/progress.svelte.ts';
  import { route } from './lib/route.svelte.ts';
  import { t } from './lib/settings.svelte.ts';
  import { ui } from './lib/ui.ts';

  const topic = $derived(topics.find(({ id }) => id === route.id));
  const roadmap = $derived(roadmaps.find(({ id }) => id === route.id));
  const title = $derived((topic ?? roadmap)?.title);
</script>

<svelte:head>
  <title>{title ? `${t(title)} | ${t(ui.name)}` : t(ui.name)}</title>
</svelte:head>

<a
  class="skip"
  href="#main"
  onclick={(event) => {
    event.preventDefault();
    document.querySelector<HTMLElement>('main')?.focus();
  }}
>
  {t(ui.skip)}
</a>

<div class="layout">
  <Sidebar current={route.id} />
  <main tabindex="-1">
    {#if progress.failed}
      <div class="notice" role="alert">
        <p>{t(ui.notSaved)}</p>
        <button class="button" type="button" onclick={() => progress.sync()}>
          {t(ui.tryAgain)}
        </button>
      </div>
    {/if}
    {#if topic}
      {#key topic.id}<TopicPage {topic} />{/key}
    {:else if roadmap}
      <RoadmapPage {roadmap} />
    {:else if route.id === ''}
      <Home />
    {:else}
      <h1>{t(ui.notFound)}</h1>
      <p><a href="#/">{t(ui.backHome)}</a></p>
    {/if}
  </main>
</div>

<style>
  .layout {
    display: grid;
    grid-template-columns: 15.5rem minmax(0, 1fr);
  }
  main {
    width: 100%;
    max-width: 68rem;
    margin-inline: auto;
    padding: var(--gap-4) var(--gap-4) var(--gap-5);
    outline: none;
  }
  .skip {
    position: absolute;
    left: -999rem;
    z-index: 1;
    padding: var(--gap-2);
    background: var(--tile);
  }
  .skip:focus {
    left: var(--gap-2);
    top: var(--gap-2);
  }
  .notice {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--gap-2) var(--gap-3);
    margin-bottom: var(--gap-3);
    padding: var(--gap-2) var(--gap-3);
    border-radius: var(--corner);
    background: var(--tile);
  }
  @media (max-width: 64rem) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
    }
    main {
      padding: 0.25rem 1rem var(--gap-4);
    }
  }
</style>
