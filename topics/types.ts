export type Lang = 'en' | 'pt';
export type Phrase = Record<Lang, string>;

/** Every visible text goes through here, so a missing translation is a type error. */
export const p = (en: string, pt: string): Phrase => ({ en, pt });
/** For text that reads the same in both languages, such as numbers and product names. */
export const same = (text: string): Phrase => ({ en: text, pt: text });

export type Unit =
  'count' | 'rate' | 'ms' | 'seconds' | 'percent' | 'bytes' | 'bits' | 'days' | 'x';
export type Tone = 'good' | 'warn' | 'bad';
export type Color = 'a' | 'b' | 'c' | 'bad';

export type Params = Record<string, number | boolean | string>;
type KeysOf<P, V> = Extract<{ [K in keyof P]: P[K] extends V ? K : never }[keyof P], string>;

type Range<Id> = { kind: 'range'; id: Id; label: Phrase; values: number[]; unit: Unit };
type Switch<Id> = { kind: 'switch'; id: Id; label: Phrase };
type Choice<Id, V> = {
  kind: 'choice';
  id: Id;
  label: Phrase;
  options: { value: V; label: Phrase }[];
};
export type AnyControl = Range<string> | Switch<string> | Choice<string, string>;
type Control<P> =
  | Range<KeysOf<P, number>>
  | Switch<KeysOf<P, boolean>>
  | { [K in KeysOf<P, string>]: Choice<K, Extract<P[K], string>> }[KeysOf<P, string>];

export type Metric = { label: Phrase; value: number; unit: Unit; tone?: Tone | undefined };

/** A box on the board. `at` is [along the flow, across it], both 0 to 1. */
export type Node = {
  id: string;
  at: [number, number];
  label: Phrase;
  /** Used when the label does not fit. */
  short?: string;
  note?: Phrase | undefined;
  /** How full the box is. 1 is its limit. */
  load?: number;
  down?: boolean;
};
export type Link = { from: string; to: string; closed?: boolean };
/** Key ownership: one cell per sample key, showing the number of its owner. */
export type Cells = { kind: 'cells'; label: Phrase; owners: number[]; moved: boolean[] };
/** Bars on a time axis, in milliseconds. */
export type Timeline = {
  kind: 'timeline';
  label: Phrase;
  rows: { label: Phrase; bars: { start: number; end: number; color: Color }[] }[];
  end: number;
  now: number;
};
/** Stacked accepted and refused requests per time slot. */
export type Columns = {
  kind: 'columns';
  label: Phrase;
  slots: { ok: number; refused: number; edge: boolean }[];
};
export type Scene = { nodes: Node[]; links: Link[]; extra?: Cells | Timeline | Columns };

/** A request moving through the listed nodes. */
export type Trip = { path: string[]; color: Color; seconds: number };
export type Emit = (trip: Trip) => void;

export type Question = {
  ask: Phrase;
  right: Phrase;
  wrong: [Phrase, Phrase, Phrase];
  why: Phrase;
};

export type Group = 'core' | 'example';

/** One thing to try. `uses` lists the controls it needs. A number is the position of an action. */
export type Experiment = { text: Phrase; uses: (string | number)[] };

type About = {
  id: string;
  group: Group;
  level: 1 | 2 | 3;
  minutes: number;
  title: Phrase;
  tagline: Phrase;
  intro: Phrase;
  legend: { color: Color; label: Phrase }[];
  tryThis: Experiment[];
  summary: { what: Phrase; why: Phrase; tradeoff: Phrase };
  quiz: Question[];
};

type ChartAbout = {
  label: Phrase;
  unit: Unit;
  series: { color: Color; label: Phrase }[];
};

export type TopicSpec<P extends Params, S> = About & {
  defaults: P;
  controls: Control<P>[];
  actions?: { label(state: S, params: P): Phrase; run(state: S, params: P): void }[];
  init(params: P): S;
  /** Runs after a control moves. May correct other parameters. */
  changed?(state: S, params: P): void;
  step(state: S, params: P, dt: number, emit: Emit): void;
  metrics(state: S, params: P): Metric[];
  scene(state: S, params: P): Scene;
  /** One or more sentences that explain the current numbers. */
  working?(state: S, params: P): Phrase[];
  chart?: ChartAbout & {
    /** One value per series, read once per simulated second. */
    sample(state: S, params: P): number[];
    limit?: { label: Phrase; value(state: S, params: P): number };
  };
};

/** One running simulation, with the parameter and state types hidden. */
export type Run = {
  params: Params;
  dots: (Trip & { age: number })[];
  history: number[][];
  set(id: string, value: number | boolean | string): void;
  act(index: number): void;
  step(dt: number): void;
  actions(): Phrase[];
  metrics(): Metric[];
  scene(): Scene;
  working(): Phrase[];
  limit(): number | undefined;
};

export type Topic = About & {
  controls: AnyControl[];
  chart?: (ChartAbout & { limit?: { label: Phrase } }) | undefined;
  start(): Run;
};

/** A page outside this site. */
export type Source = { name: string; url: string };
export type Subject = {
  title: Phrase;
  text: Phrase;
  tools?: string[];
  links: Source[];
  /** Id of the topic of this site where the subject can be tried. */
  topic?: string;
};
export type Step = {
  title: Phrase;
  text: Phrase;
  subjects: Subject[];
  project?: { title: Phrase; text: Phrase };
};
/** Steps that belong together. A roadmap with a single area needs no title for it. */
export type Area = { title?: Phrase; text?: Phrase; steps: Step[] };
export type Roadmap = {
  id: string;
  title: Phrase;
  tagline: Phrase;
  intro: Phrase;
  areas: Area[];
};
