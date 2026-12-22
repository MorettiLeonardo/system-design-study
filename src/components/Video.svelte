<script lang="ts">
  import type { Topic } from '../../topics/types.ts';
  import { settings, t } from '../lib/settings.svelte.ts';
  import { ui } from '../lib/ui.ts';

  const { topic }: { topic: Topic } = $props();

  /** The videos stay out of git, so a fresh copy of the project does not have them. */
  let missing = $state(false);
  let time = $state(0);
  let chapters = $state.raw<VTTCue[]>([]);
  let video = $state<HTMLVideoElement>();
  const folder = $derived(`/lessons/${topic.id}`);
  const current = $derived(chapters.findLast(({ startTime }) => startTime <= time));

  function readChapters({ currentTarget }: Event): void {
    if (!(currentTarget instanceof HTMLTrackElement)) return;
    chapters = [...(currentTarget.track.cues ?? [])].filter((cue) => cue instanceof VTTCue);
  }

  function open({ startTime }: VTTCue): void {
    if (!video) return;
    video.currentTime = startTime;
    // Rejected when another chapter is chosen before this one starts. The newer choice wins.
    video.play().catch(() => {});
  }
</script>

{#if missing}
  <p>{t(ui.noVideo)}</p>
{:else}
  <div class="video">
    {#if settings.lang === 'en'}<p class="note">{t(ui.videoLanguage)}</p>{/if}
    <video
      controls
      preload="metadata"
      src="{folder}/video.mp4"
      poster="{folder}/poster.jpg"
      aria-label={t(topic.title)}
      bind:this={video}
      bind:currentTime={time}
      onerror={() => (missing = true)}
    >
      <track kind="captions" srclang="pt" label="Português" src="{folder}/captions.vtt" />
      <track
        kind="chapters"
        srclang="pt"
        src="{folder}/chapters.vtt"
        default
        onload={readChapters}
      />
    </video>
    <nav aria-label={t(ui.chapters)}>
      <ol lang="pt">
        {#each chapters as chapter (chapter.startTime)}
          <li>
            <button
              type="button"
              aria-current={chapter === current ? 'step' : undefined}
              onclick={() => open(chapter)}
            >
              {chapter.text}
            </button>
          </li>
        {/each}
      </ol>
    </nav>
  </div>
{/if}
<a class="button main" href="#/{topic.id}/1">{t(ui.toExperiment)}</a>

<style>
  .video {
    display: grid;
    gap: var(--gap-3);
    width: 100%;
  }
  .note {
    color: var(--muted);
  }
  video {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    border-radius: var(--corner);
    background: var(--tile);
  }
  ol {
    display: flex;
    flex-wrap: wrap;
    gap: var(--gap-1);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  button {
    padding: 0.35rem 1rem;
    border: 0;
    border-radius: var(--pill);
    background: none;
    color: var(--muted);
    font: inherit;
    font-size: var(--step--1);
    cursor: pointer;
  }
  button:hover {
    color: var(--ink);
  }
  button[aria-current] {
    background: var(--tile);
    color: var(--ink);
    font-weight: 600;
  }
</style>
