import type { Params, Run, Topic, TopicSpec, Trip } from './types.ts';

/** Simulations always advance in steps of this many seconds, so results do not depend on the screen. */
export const TICK = 1 / 60;
const HISTORY_SECONDS = 60;
const DOTS_PER_SECOND = 45;

/** Repeatable random numbers from 0 to 1 (mulberry32). */
export function random(seed = 1): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Moves a value towards a target, covering about two thirds of the gap in `seconds`. */
export const ease = (value: number, target: number, dt: number, seconds: number): number =>
  target + (value - target) * Math.exp(-dt / seconds);

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/** Response time of a part at a given load. Waiting grows slowly at first and steeply near 100%. */
export const responseTime = (ms: number, load: number): number => ms / (1 - Math.min(load, 0.98));

/** Share of the requests that a part has to turn away because it is over its limit. */
export const overflow = (load: number): number => (load > 1 ? 1 - 1 / load : 0);

/** Turns a fractional amount per tick into whole events. */
export class Flow {
  #rest = 0;
  take(amount: number): number {
    this.#rest += amount;
    const whole = Math.floor(this.#rest);
    this.#rest -= whole;
    return whole;
  }
}

/** Counts events and publishes the rate once per second. */
export class Rates<K extends string> {
  last: Record<K, number>;
  #counts: Record<K, number>;
  #zero: Record<K, number>;
  #clock = 0;

  constructor(zero: Record<K, number>) {
    this.#zero = zero;
    this.last = { ...zero };
    this.#counts = { ...zero };
  }
  add(key: K, amount = 1): void {
    this.#counts[key] += amount;
  }
  step(dt: number): void {
    this.#clock += dt;
    if (this.#clock < 1) return;
    this.last = this.#counts;
    this.#counts = { ...this.#zero };
    this.#clock -= 1;
  }
}

/** Collects response times and publishes their mean and 95th percentile once per second. */
export class Timings {
  mean = 0;
  p95 = 0;
  #samples: number[] = [];
  #clock = 0;

  add(ms: number): void {
    this.#samples.push(ms);
  }
  step(dt: number): void {
    this.#clock += dt;
    if (this.#clock < 1) return;
    this.#clock -= 1;
    if (this.#samples.length === 0) return;
    const sorted = this.#samples.toSorted((a, b) => a - b);
    this.mean = sorted.reduce((sum, ms) => sum + ms, 0) / sorted.length;
    this.p95 = sorted[Math.floor(sorted.length * 0.95)] ?? 0;
    this.#samples = [];
  }
}

/** Hides a topic's own types so that all topics can share one list and one page. */
export function defineTopic<P extends Params, S>(spec: TopicSpec<P, S>): Topic {
  return { ...spec, start: () => start(spec) };
}

function start<P extends Params, S>(spec: TopicSpec<P, S>): Run {
  const params = { ...spec.defaults };
  const state = spec.init(params);
  const chance = random(7);
  let clock = 0;
  let emitted = 0;
  let emitRate = 0;

  const run: Run = {
    params,
    dots: [],
    history: [],
    set(id, value) {
      Object.assign(params, { [id]: value });
      spec.changed?.(state, params);
    },
    act: (index) => spec.actions?.[index]?.run(state, params),
    step(dt) {
      for (const dot of run.dots) dot.age += dt;
      run.dots = run.dots.filter((dot) => dot.age < dot.seconds);

      emitted = 0;
      spec.step(state, params, dt, emit);
      emitRate = ease(emitRate, emitted / dt, dt, 0.4);

      clock += dt;
      if (spec.chart && clock >= 1) {
        clock -= 1;
        run.history.push(spec.chart.sample(state, params));
        if (run.history.length > HISTORY_SECONDS) run.history.shift();
      }
    },
    actions: () => (spec.actions ?? []).map((action) => action.label(state, params)),
    metrics: () => spec.metrics(state, params),
    scene: () => spec.scene(state, params),
    working: () => spec.working?.(state, params) ?? [],
    limit: () => spec.chart?.limit?.value(state, params),
  };

  // Busy systems handle far more requests than can be drawn, so only a fair sample becomes dots.
  function emit(trip: Trip): void {
    emitted++;
    if (chance() * emitRate < DOTS_PER_SECOND) run.dots.push({ ...trip, age: 0 });
  }

  // The first second only fills the counters, so the page never opens on a row of zeros.
  for (let t = 0; t < 1.05; t += TICK) run.step(TICK);
  run.dots = [];
  return run;
}
