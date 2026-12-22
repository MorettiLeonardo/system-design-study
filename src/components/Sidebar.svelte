<script lang="ts">
  import { topics } from '../../topics/index.ts';
  import { roadmaps } from '../../topics/roadmaps/index.ts';
  import { settings, t } from '../lib/settings.svelte.ts';
  import { ui } from '../lib/ui.ts';
  import Ring from './Ring.svelte';

  const { current }: { current: string } = $props();
  let open = $state(false);
</script>

<header>
  <a class="name" href="#/" onclick={() => (open = false)}>
    <svg viewBox="0 0 28 28" aria-hidden="true">
      <rect width="28" height="28" rx="8" />
      <path d="M7 11.500h14M7 19.500h14" /><path class="level" d="M7 19.500h9" />
    </svg>
    {t(ui.name)}
  </a>
  <button
    class="button menu"
    type="button"
    aria-expanded={open}
    aria-controls="menu"
    onclick={() => (open = !open)}
  >
    {t(ui.menu)}
  </button>

  <div id="menu" class={{ open }}>
    <nav aria-label={t(ui.path)}>
      <ol>
        {#each topics as topic (topic.id)}
          <li>
            <a
              href="#/{topic.id}"
              aria-current={topic.id === current ? 'page' : undefined}
              onclick={() => (open = false)}
            >
              <Ring topic={topic.id} />
              {t(topic.title)}
            </a>
          </li>
        {/each}
      </ol>
    </nav>
    <nav aria-labelledby="roadmaps-menu">
      <p id="roadmaps-menu">{t(ui.roadmaps)}</p>
      <ul>
        {#each roadmaps as { id, title } (id)}
          <li>
            <a
              href="#/{id}"
              aria-current={id === current ? 'page' : undefined}
              onclick={() => (open = false)}
            >
              {t(title)}
            </a>
          </li>
        {/each}
      </ul>
    </nav>

    <div class="settings">
      <fieldset class="segmented">
        <legend class="sr-only">{t(ui.language)}</legend>
        <label>
          <input class="sr-only" type="radio" value="en" bind:group={settings.lang} />English
        </label>
        <label>
          <input class="sr-only" type="radio" value="pt" bind:group={settings.lang} />Português
        </label>
      </fieldset>
      <label class="theme">
        <input
          type="checkbox"
          role="switch"
          checked={settings.theme === 'dark'}
          onchange={(event) => (settings.theme = event.currentTarget.checked ? 'dark' : 'light')}
        />
        {t(ui.darkTheme)}
      </label>
    </div>
  </div>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    gap: var(--gap-3);
    height: 100vh;
    overflow-y: auto;
    padding: var(--gap-3) var(--gap-2);
    background: var(--tile);
  }
  .name {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.25rem 0.5rem;
    font-weight: 600;
    font-size: 1.1875rem;
    letter-spacing: -0.03em;
    text-decoration: none;
  }
  .name svg {
    width: 1.75rem;
    fill: var(--ink);
  }
  .name path {
    stroke: var(--page);
    stroke-width: 4;
    stroke-linecap: round;
    stroke-opacity: 0.4;
  }
  .name .level {
    stroke-opacity: 1;
  }
  .menu {
    display: none;
  }
  #menu {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: var(--gap-3);
  }
  ol,
  ul {
    display: grid;
    gap: 2px;
    list-style: none;
  }
  li a {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.45rem 0.5rem;
    border-radius: var(--corner);
    font-size: 0.9375rem;
    font-weight: 500;
    line-height: 1.25;
    text-decoration: none;
  }
  li a:hover {
    background: var(--line);
  }
  li a[aria-current] {
    background: var(--node);
    font-weight: 600;
  }
  nav p {
    padding: 0.25rem 0.5rem;
    font-weight: 600;
    font-size: 0.9375rem;
  }
  .settings {
    display: grid;
    justify-items: start;
    margin-top: auto;
    gap: var(--gap-2);
    padding: 0 0.5rem;
  }
  .theme {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-size: var(--step--1);
    font-weight: 500;
    cursor: pointer;
  }
  @media (max-width: 64rem) {
    header {
      position: static;
      flex-flow: row wrap;
      align-items: center;
      justify-content: space-between;
      height: auto;
      padding: var(--gap-2) 1rem;
      background: none;
    }
    .name {
      padding: 0;
    }
    .menu {
      display: inline-flex;
    }
    #menu {
      display: none;
      flex: 1 0 100%;
      padding: var(--gap-2);
      border-radius: var(--corner-large);
      background: var(--tile);
    }
    #menu.open {
      display: flex;
    }
    .settings {
      grid-auto-flow: column;
      align-items: center;
      justify-content: space-between;
    }
  }
</style>
