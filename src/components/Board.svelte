<script lang="ts">
  import { TICK } from '../../topics/engine.ts';
  import type { Run } from '../../topics/types.ts';
  import { boardHeight, drawBoard, readPalette } from '../lib/board.ts';
  import { settings } from '../lib/settings.svelte.ts';

  type Props = {
    run: Run;
    /** Simulated seconds per real second. 0 is paused. */
    speed: number;
    label: string;
    /** Called four times per second, for the readings around the board. */
    onupdate: () => void;
  };
  const { run, speed, label, onupdate }: Props = $props();

  const UPDATE_MS = 250;
  let canvas: HTMLCanvasElement;
  let width = $state(0);
  const height = $derived(width ? boardHeight(width, run.scene()) : 300);

  $effect(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx || !width) return;
    const { lang, theme } = settings;
    canvas.dataset.theme = theme;
    const palette = readPalette(canvas);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const size = { width, height };
    canvas.width = width * devicePixelRatio;
    canvas.height = height * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);

    let previous = performance.now();
    let updated = 0;
    let owed = 0;
    let frame = requestAnimationFrame(loop);

    function loop(now: number): void {
      // After a pause in rendering, catch up by a tenth of a second at most.
      owed += Math.min(0.1, (now - previous) / 1000) * speed;
      previous = now;
      for (; owed >= TICK; owed -= TICK) run.step(TICK);
      if (ctx) drawBoard(ctx, size, run.scene(), reduced.matches ? [] : run.dots, palette, lang);
      if (now - updated > UPDATE_MS) {
        updated = now;
        onupdate();
      }
      frame = requestAnimationFrame(loop);
    }
    return () => cancelAnimationFrame(frame);
  });
</script>

<div class="board" role="img" aria-label={label} bind:clientWidth={width}>
  <canvas bind:this={canvas} style:height="{height}px"></canvas>
</div>

<style>
  .board {
    min-width: 0;
  }
  canvas {
    display: block;
    width: 100%;
  }
</style>
