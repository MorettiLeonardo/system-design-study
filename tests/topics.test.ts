import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { QUESTIONS } from '../src/lib/scoring.ts';
import { TICK } from '../topics/engine.ts';
import ids from '../topics/ids.json' with { type: 'json' };
import { topics } from '../topics/index.ts';
import { roadmaps } from '../topics/roadmaps/index.ts';
import type { AnyControl, Phrase, Run } from '../topics/types.ts';

const isPhrase = (value: object): value is Phrase =>
  'en' in value && typeof value.en === 'string' && 'pt' in value && typeof value.pt === 'string';

/** Every phrase inside a value, at any depth. */
function phrases(value: unknown): Phrase[] {
  if (typeof value !== 'object' || value === null) return [];
  return isPhrase(value) ? [value] : Object.values(value).flatMap(phrases);
}

function checkPhrases(found: Phrase[]): void {
  for (const { en, pt } of found) {
    assert.ok(en.trim() && pt.trim(), `empty text: ${en} / ${pt}`);
    assert.doesNotMatch(`${en} ${pt}`, /interview|entrevista/i);
    assert.doesNotMatch(`${en} ${pt}`, /undefined|NaN|\[object/);
  }
}

/** What a page reads from a running simulation. All of it must make sense at any moment. */
function checkRun(run: Run, when: string): void {
  const scene = run.scene();
  const nodes = new Set(scene.nodes.map(({ id }) => id));
  assert.equal(nodes.size, scene.nodes.length, `${when}: two nodes share an id`);
  for (const { from, to } of scene.links) {
    assert.ok(nodes.has(from) && nodes.has(to), `${when}: link ${from} to ${to}`);
  }
  for (const { path } of run.dots) {
    // A node may leave the board while a request is still on its way to it.
    assert.ok(path.length > 1, `${when}: a trip needs two nodes`);
  }
  const numbers = [
    ...run.metrics().map(({ label, value }) => [label.en, value] as const),
    ...scene.nodes.map(({ id, load }) => [`load of ${id}`, load ?? 0] as const),
    ...run.history.flat().map((value) => ['chart', value] as const),
    ['limit', run.limit() ?? 0] as const,
  ];
  for (const [name, value] of numbers) {
    assert.ok(Number.isFinite(value) && value >= 0, `${when}: ${name} is ${value}`);
  }
  checkPhrases([...phrases(scene), ...run.metrics().map(({ label }) => label), ...run.working()]);
}

const extremes = (control: AnyControl): (number | boolean | string)[] => {
  if (control.kind === 'switch') return [false, true];
  if (control.kind === 'choice') return control.options.map(({ value }) => value);
  return [Math.min(...control.values), Math.max(...control.values)];
};

function advance(run: Run, seconds: number): void {
  for (let t = 0; t < seconds; t += TICK) run.step(TICK);
}

test('the topics match ids.json, in the same order', () => {
  assert.deepEqual(
    topics.map(({ id }) => id),
    ids,
  );
});

test('every page has its own address', () => {
  const pages = [...topics, ...roadmaps].map(({ id }) => id);
  assert.equal(new Set(pages).size, pages.length);
});

for (const roadmap of roadmaps) {
  describe(roadmap.id, () => {
    const steps = roadmap.areas.flatMap((area) => area.steps);

    test('has every text in both languages and no interview wording', () => {
      checkPhrases(phrases(roadmap));
      for (const text of phrases(roadmap).flatMap(({ en, pt }) => [en, pt]))
        assert.equal(text.split('`').length % 2, 1, `open backtick in: ${text}`);
    });

    test('every subject has something to read and links to topics that exist', () => {
      for (const { title, subjects } of steps) {
        assert.equal(new Set(subjects.map((subject) => subject.title.en)).size, subjects.length);
        for (const { title: name, links, topic } of subjects) {
          const where = `${title.en}, ${name.en}`;
          assert.ok(links.length > 0, `${where}: no links`);
          assert.equal(new Set(links).size, links.length, `${where}: repeated link`);
          for (const { url } of links) assert.equal(new URL(url).protocol, 'https:', where);
          if (topic) assert.ok(ids.includes(topic), `${where}: unknown topic ${topic}`);
        }
      }
    });
  });
}

for (const topic of topics) {
  describe(topic.id, { concurrency: true }, () => {
    test('has every text in both languages and no interview wording', () => {
      checkPhrases(phrases(topic));
      assert.ok(topic.tryThis.length >= 3);
    });

    test('every experiment shows the controls it talks about', () => {
      const names = new Map<string | number, string>([
        ...topic.controls.map(({ id, label }) => [id, label.en] as const),
        ...topic
          .start()
          .actions()
          .map(({ en }, index) => [index, en] as const),
      ]);
      for (const { text, uses } of topic.tryThis) {
        assert.ok(uses.length > 0, `nothing to use in: ${text.en}`);
        for (const key of uses) assert.ok(names.has(key), `unknown control ${key} in: ${text.en}`);
        for (const [key, name] of names)
          if (text.en.includes(`"${name}"`)) assert.ok(uses.includes(key), `${name}: ${text.en}`);
      }
    });

    test(`has ${QUESTIONS} good questions`, () => {
      assert.equal(topic.quiz.length, QUESTIONS);
      assert.equal(new Set(topic.quiz.map(({ ask }) => ask.en)).size, QUESTIONS);
      assert.equal(new Set(topic.quiz.map(({ ask }) => ask.pt)).size, QUESTIONS);
      for (const lang of ['en', 'pt'] as const) {
        let longest = 0;
        for (const { ask, right, wrong } of topic.quiz) {
          const options = [right, ...wrong].map((option) => option[lang]);
          assert.equal(new Set(options).size, 4, `repeated option in: ${ask[lang]}`);
          if (wrong.every((option) => option[lang].length < right[lang].length)) longest++;
        }
        assert.ok(longest <= 8, `${lang}: the right option is the longest in ${longest} questions`);
      }
    });

    test('starts with every control on one of its own values', () => {
      const { params } = topic.start();
      for (const control of topic.controls) {
        const value = params[control.id];
        if (control.kind === 'switch') assert.equal(typeof value, 'boolean');
        else if (control.kind === 'range') assert.ok(control.values.includes(Number(value)));
        else assert.ok(control.options.some((option) => option.value === value));
      }
    });

    test('starts healthy', () => {
      const run = topic.start();
      advance(run, 20);
      const problems = run.metrics().filter(({ tone }) => tone === 'bad');
      assert.deepEqual(problems, []);
    });

    test('stays sane for 60 seconds at the default settings', () => {
      const run = topic.start();
      for (let second = 0; second < 60; second++) {
        advance(run, 1);
        if (second % 20 === 0) for (const index of run.actions().keys()) run.act(index);
        checkRun(run, `second ${second}`);
      }
    });

    for (const control of topic.controls) {
      for (const value of extremes(control)) {
        test(`stays sane with ${control.id} at ${value}`, () => {
          const run = topic.start();
          run.set(control.id, value);
          for (let i = 0; i < 6; i++) {
            advance(run, 5);
            if (i === 2) for (const index of run.actions().keys()) run.act(index);
            checkRun(run, `${control.id} ${value}`);
          }
        });
      }
    }

    for (const side of [0, -1]) {
      test(`stays sane for 60 seconds with every control at its ${side ? 'last' : 'first'} value`, () => {
        const run = topic.start();
        for (const control of topic.controls) {
          const value = extremes(control).at(side);
          if (value !== undefined) run.set(control.id, value);
        }
        for (let i = 0; i < 12; i++) {
          advance(run, 5);
          if (i === 4) for (const index of run.actions().keys()) run.act(index);
          checkRun(run, 'extremes');
        }
      });
    }
  });
}
