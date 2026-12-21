import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  blank,
  isDone,
  merge,
  nextTopic,
  retryMissed,
  score,
  type Answers,
} from '../src/lib/scoring.ts';

const answered = (right: number, wrong: number): Answers =>
  blank().map((_, i) => (i < right ? 0 : i < right + wrong ? 2 : null));

test('a topic is done at 16 right answers', () => {
  assert.equal(isDone(undefined), false);
  assert.equal(isDone(blank()), false);
  assert.equal(isDone(answered(15, 5)), false);
  assert.equal(isDone(answered(16, 4)), true);
});

test('retrying clears only the wrong answers', () => {
  const retried = retryMissed(answered(12, 8));
  assert.equal(score(retried), 12);
  assert.equal(retried.filter((answer) => answer === null).length, 8);
});

test('answers given offline win, and saved ones fill the gaps', () => {
  const local = blank().with(0, 3);
  const saved = blank().with(0, 0).with(1, 0);
  assert.deepEqual(merge(local, saved).slice(0, 3), [3, 0, null]);
});

test('continues with the topic already begun, then with the first one left', () => {
  const ids = ['a', 'b', 'c'];
  assert.equal(nextTopic(ids, {}), 'a');
  assert.equal(nextTopic(ids, { a: answered(16, 4) }), 'b');
  assert.equal(nextTopic(ids, { b: blank(), c: answered(1, 1) }), 'c');
  assert.equal(nextTopic(['a'], { a: answered(20, 0) }), undefined);
});
