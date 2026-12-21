<script lang="ts">
  import { tick } from 'svelte';
  import { random } from '../../topics/engine.ts';
  import type { Topic } from '../../topics/types.ts';
  import { progress } from '../lib/progress.svelte.ts';
  import { blank, isRight, PASS, QUESTIONS, retryMissed, score } from '../lib/scoring.ts';
  import { t } from '../lib/settings.svelte.ts';
  import { ui } from '../lib/ui.ts';

  type Props = { topic: Topic; next: Topic | undefined };
  const { topic, next }: Props = $props();

  const seed = Math.floor(Math.random() * 1e6);
  const answers = $derived(progress.topics[topic.id] ?? blank());
  const firstOpen = $derived(answers.indexOf(null));

  /** The answered question still on screen with its explanation, if any. */
  let reviewing = $state<number>();
  const current = $derived(reviewing ?? firstOpen);
  const question = $derived(topic.quiz[current]);
  const picked = $derived(answers[current]);
  const total = $derived(score(answers));
  const missed = $derived(topic.quiz.filter((_, index) => !isRight(answers[index])));
  let heading = $state<HTMLElement>();

  /** Options in a mixed order that stays the same while the page is open. */
  const options = $derived.by(() => {
    if (!question) return [];
    const roll = random(seed + current * 101);
    return [question.right, ...question.wrong]
      .map((text, choice) => ({ text, choice, order: roll() }))
      .toSorted((a, b) => a.order - b.order);
  });

  function answer(choice: number): void {
    if (picked !== null) return;
    reviewing = current;
    progress.save(topic.id, answers.with(current, choice));
  }

  async function go(change: () => void): Promise<void> {
    change();
    reviewing = undefined;
    await tick();
    heading?.focus();
  }
</script>

<section aria-label={t(ui.quiz)}>
  <ol class="track" aria-hidden="true">
    {#each answers as given, index (index)}
      <li
        class={{
          current: index === current,
          right: isRight(given),
          wrong: given !== null && !isRight(given),
        }}
      ></li>
    {/each}
  </ol>

  {#if question}
    <p class="count">{t(ui.question(current + 1, QUESTIONS))}</p>
    <h2 tabindex="-1" bind:this={heading}>{t(question.ask)}</h2>
    <div class="options">
      {#each options as { text, choice } (choice)}
        <button
          type="button"
          aria-disabled={picked !== null}
          class={{
            right: picked !== null && choice === 0,
            wrong: picked === choice && choice !== 0,
          }}
          onclick={() => answer(choice)}
        >
          {t(text)}
          {#if picked !== null && choice === 0}
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m3 10.500 5 5L17 5" /></svg>
          {:else if picked === choice}
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" /></svg>
          {/if}
        </button>
      {/each}
    </div>
    <div role="status">
      {#if picked !== null}
        <p class="feedback">
          {#if isRight(picked)}
            <strong>{t(ui.right)}</strong>
          {:else}
            <strong>{t(ui.wrong)}</strong> {t(ui.answerIs)} {t(question.right)}.
          {/if}
          <br />{t(question.why)}
        </p>
      {/if}
    </div>
    {#if picked !== null}
      <button class="button main" type="button" onclick={() => go(() => {})}>
        {t(firstOpen === -1 ? ui.seeResult : ui.nextQuestion)}
      </button>
    {:else if firstOpen === 0}
      <p class="count">{t(ui.quizLead(QUESTIONS, PASS))}</p>
    {/if}
  {:else}
    <h2 tabindex="-1" bind:this={heading}>{t(ui.score(total, QUESTIONS))}</h2>
    <p>{t(total >= PASS ? ui.passed : ui.notPassed(PASS))}</p>
    {#if missed.length}
      <h3>{t(ui.missed)}</h3>
      <dl>
        {#each missed as { ask, right, why } (ask.en)}
          <dt>{t(ask)}</dt>
          <dd><strong>{t(right)}.</strong> {t(why)}</dd>
        {/each}
      </dl>
    {/if}
    <div class="actions">
      {#if total >= PASS && next}
        <a class="button main" href="#/{next.id}">{t(ui.resumeTopic(next.title))}</a>
      {/if}
      {#if missed.length}
        <button
          class={['button', total < PASS && 'main']}
          type="button"
          onclick={() => go(() => progress.save(topic.id, retryMissed(answers)))}
        >
          {t(ui.retryMissed)}
        </button>
      {/if}
      <button
        class="button"
        type="button"
        onclick={() => go(() => progress.save(topic.id, blank()))}
      >
        {t(ui.startAgain)}
      </button>
    </div>
  {/if}
</section>

<style>
  section {
    display: grid;
    justify-items: start;
    gap: var(--gap-3);
    width: 100%;
    max-width: 46rem;
  }
  .track {
    display: flex;
    align-items: center;
    gap: 4px;
    width: 100%;
    height: 0.5rem;
    list-style: none;
  }
  .track li {
    flex: 1;
    height: 0.375rem;
    border-radius: 0.25rem;
    background: var(--line);
  }
  .track .right {
    background: var(--good);
  }
  /* Thinner, so right and wrong differ by more than colour. */
  .track .wrong {
    height: 0.125rem;
    background: var(--over);
  }
  .track .current {
    height: 0.5rem;
    background: var(--ink);
  }
  .count {
    color: var(--muted);
  }
  .count + h2 {
    margin-top: calc(-1 * var(--gap-2));
  }
  .options {
    display: grid;
    gap: 0.5rem;
    width: 100%;
  }
  .options button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--gap-2);
    min-height: 3.75rem;
    padding: 0.8rem 1.25rem;
    border: 2px solid transparent;
    border-radius: var(--corner);
    background: var(--tile);
    line-height: 1.35;
    text-align: left;
    cursor: pointer;
  }
  .options button:hover:not([aria-disabled='true']) {
    border-color: var(--ink);
  }
  .options button[aria-disabled='true'] {
    cursor: default;
  }
  .options .right {
    border-color: var(--good);
    font-weight: 600;
  }
  .options .wrong {
    border-color: var(--over);
  }
  .options svg {
    flex: none;
    width: 1.25rem;
    fill: none;
    stroke: var(--good);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .options .wrong svg {
    stroke: var(--over);
  }
  dl {
    max-width: var(--measure);
  }
  dt {
    font-weight: 600;
  }
  dd {
    padding-bottom: var(--gap-3);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  @media (max-width: 52rem) {
    .track {
      gap: 2px;
    }
  }
</style>
