<script lang="ts">
  import type { Topic } from '../../topics/types.ts';

  const { topic }: { topic: Topic } = $props();

  // The miniature is the topic's own diagram, so it never goes out of date.
  const scene = $derived(topic.start().scene());
  const spots = $derived(
    new Map(scene.nodes.map(({ id, at }) => [id, [28 + at[0] * 144, 20 + at[1] * 60] as const])),
  );
  const wires = $derived(
    scene.links.flatMap(({ from, to }) => {
      const [a, b] = [spots.get(from), spots.get(to)];
      return a && b ? `M${a[0]} ${a[1]}H${(a[0] + b[0]) / 2}V${b[1]}H${b[0]}` : [];
    }),
  );
</script>

<svg viewBox="0 0 200 100" aria-hidden="true">
  <path d={wires.join('')} />
  {#each spots as [id, [x, y]] (id)}
    <rect x={x - 17} y={y - 7.5} width="34" height="15" rx="4" />
  {/each}
</svg>

<style>
  svg {
    display: block;
    width: 100%;
    border-radius: var(--corner);
    background: var(--tile);
  }
  path {
    fill: none;
    stroke: var(--wire);
    stroke-width: 1.5;
    stroke-linejoin: round;
  }
  rect {
    fill: var(--node);
  }
</style>
