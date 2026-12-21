import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TICK } from '../topics/engine.ts';
import { topics } from '../topics/index.ts';
import type { Params, Run } from '../topics/types.ts';

/** Starts a topic with some settings and lets it run. */
function start(id: string, params: Params = {}, seconds = 20): Run {
  const topic = topics.find((candidate) => candidate.id === id);
  assert.ok(topic, `no topic ${id}`);
  const run = topic.start();
  for (const [name, value] of Object.entries(params)) run.set(name, value);
  advance(run, seconds);
  return run;
}

function advance(run: Run, seconds: number): void {
  for (let t = 0; t < seconds; t += TICK) run.step(TICK);
}

function read(run: Run, label: string): number {
  const metric = run.metrics().find((candidate) => candidate.label.en === label);
  assert.ok(metric, `no metric ${label}`);
  return metric.value;
}

/** The highest value a reading reaches while the simulation runs. */
function peak(run: Run, label: string, seconds: number): number {
  let highest = 0;
  for (let second = 0; second < seconds; second++) {
    advance(run, 1);
    highest = Math.max(highest, read(run, label));
  }
  return highest;
}

test('caching: a flush pushes the database over its limit, and it recovers', () => {
  const run = start('caching', {}, 40);
  assert.ok(read(run, 'Database load') < 0.5);
  run.act(0);
  assert.ok(peak(run, 'Database load', 3) > 1);
  advance(run, 20);
  assert.ok(read(run, 'Database load') < 0.6);
});

test('caching: without a cache the database cannot keep up at 500 requests per second', () => {
  const cached = start('caching', { rate: 500 }, 40);
  const direct = start('caching', { rate: 500, cache: false }, 40);
  assert.equal(read(cached, 'Timeouts'), 0);
  assert.ok(read(direct, 'Timeouts') > 200);
});

test('caching: uniform traffic over many items makes the hit rate collapse', () => {
  assert.ok(read(start('caching', { items: 100_000, pattern: 'even' }), 'Hit rate') < 0.1);
});

test('caching: a longer time to live raises the hit rate', () => {
  const short = read(start('caching', { ttl: 1 }, 40), 'Hit rate');
  const long = read(start('caching', { ttl: 60 }, 40), 'Hit rate');
  assert.ok(long > short + 0.2, `${short} to ${long}`);
});

test('capacity: servers bought for the average are full in the evening', () => {
  assert.equal(peak(start('capacity', { plan: 'peak' }), 'Refused right now', 24), 0);
  assert.ok(peak(start('capacity', { plan: 'average' }), 'Refused right now', 24) > 1000);
});

test('capacity: larger requests need more disk and bandwidth, not more servers', () => {
  const small = start('capacity', { payload: 10_000 });
  const large = start('capacity', { payload: 1_000_000 });
  assert.equal(read(large, 'Servers'), read(small, 'Servers'));
  assert.ok(Math.abs(read(large, 'Storage') / read(small, 'Storage') - 100) < 1e-6);
});

test('networking: newer protocols and open connections save round trips', () => {
  const far = { rtt: 200, files: 60 };
  const time = (params: Params) =>
    read(start('networking', { ...far, ...params }, 1), 'Page ready in');
  assert.ok(time({ protocol: 'h1' }) > 2 * time({ protocol: 'h2' }));
  // HTTP/3 joins two steps of one round trip each.
  assert.ok(Math.abs(time({ protocol: 'h2' }) - time({ protocol: 'h3' }) - 200) < 1e-6);
  assert.ok(Math.abs(time({ protocol: 'h2' }) - time({ open: true }) - 420) < 1e-6);
});

test('networking: distance alone makes the same page several times slower', () => {
  const near = read(start('networking', { rtt: 5 }, 1), 'Page ready in');
  const far = read(start('networking', { rtt: 300 }, 1), 'Page ready in');
  assert.ok(far > 4 * near, `${near} to ${far}`);
});

test('load balancing: a crash causes errors only until a health check notices', () => {
  const run = start('load-balancing');
  run.act(0);
  assert.ok(peak(run, 'Failed', 3) > 0);
  advance(run, 8);
  assert.equal(read(run, 'Failed'), 0);
});

test('load balancing: least connections copes with a slow server, round robin does not', () => {
  const label = '95% answered within';
  const round = start('load-balancing', { slow: true, algorithm: 'round' }, 40);
  const least = start('load-balancing', { slow: true, algorithm: 'least' }, 40);
  assert.ok(read(round, label) > 3000 && read(round, 'Failed') > 0);
  assert.ok(read(least, label) < 500 && read(least, 'Failed') === 0);
});

test('load balancing: a dead server attracts traffic under least connections', () => {
  const failures = ['round', 'least'].map((algorithm) => {
    const run = start('load-balancing', { algorithm, check: 10 });
    run.act(0);
    return peak(run, 'Failed', 5);
  });
  assert.ok((failures[1] ?? 0) > 2 * (failures[0] ?? 0), failures.join(' to '));
});

test('sharding: consistent hashing moves far fewer keys than modulo', () => {
  const moved = ['mod', 'ring'].map((strategy) => {
    const run = start('sharding', { strategy, shards: 4 }, 1);
    run.set('shards', 5);
    return read(run, 'Keys moved by the last change');
  });
  const [mod = 0, ring = 0] = moved;
  assert.ok(Math.abs(mod - 0.8) < 0.05, `modulo moved ${mod}`);
  assert.ok(Math.abs(ring - 0.2) < 0.05, `consistent hashing moved ${ring}`);
});

test('sharding: new keys overload one range, and a hash spreads them', () => {
  const range = start('sharding', { traffic: 'recent', strategy: 'range' });
  const ring = start('sharding', { traffic: 'recent', strategy: 'ring' });
  assert.ok(read(range, 'Busiest shard') > 1.5 && read(range, 'Refused') > 0);
  assert.ok(read(ring, 'Busiest shard') < 1);
});

test('sharding: no rule and no number of shards helps with a single hot key', () => {
  for (const strategy of ['range', 'mod', 'ring']) {
    const run = start('sharding', { traffic: 'celebrity', strategy, shards: 8 });
    assert.ok(read(run, 'Busiest shard') > 1, strategy);
  }
});

test('replication: W + R > N never returns an old value, whatever else happens', () => {
  for (let n = 1; n <= 5; n++) {
    for (let w = 1; w <= n; w++) {
      const run = start('replication', { copies: n, w, r: n - w + 1, delay: 3000 }, 5);
      let stale = peak(run, 'Reads of an old value', 8);
      run.act(0);
      stale += peak(run, 'Reads of an old value', 5);
      run.act(1);
      stale += peak(run, 'Reads of an old value', 8);
      assert.equal(stale, 0, `N ${n}, W ${w}`);
    }
  }
});

test('replication: with W + R = N, some reads return an old value', () => {
  assert.ok(peak(start('replication', { w: 1, r: 1 }), 'Reads of an old value', 10) > 0.1);
  assert.ok(peak(start('replication', { w: 1, r: 2 }), 'Reads of an old value', 10) > 0);
});

test('replication: W = N stops writes at the first crash, W = 2 of 3 does not', () => {
  const strict = start('replication', { w: 3, r: 1 });
  const majority = start('replication', { w: 2, r: 2 });
  strict.act(0);
  majority.act(0);
  advance(strict, 5);
  assert.ok(read(strict, 'Refused') >= 3);
  assert.equal(peak(majority, 'Refused', 10), 0);
  majority.act(0);
  assert.ok(peak(majority, 'Refused', 5) > 20);
});

test('queues: a burst is absorbed when consumers have capacity to spare', () => {
  const run = start('queues');
  run.act(0);
  assert.ok(peak(run, 'Waiting in the queue', 2) > 250);
  advance(run, 25);
  assert.ok(read(run, 'Waiting in the queue') < 20);
});

test('queues: the backlog grows only when the work exceeds the consumers', () => {
  const growth = (consumers: number) => {
    const run = start('queues', { consumers }, 30);
    const before = read(run, 'Waiting in the queue');
    advance(run, 30);
    return read(run, 'Waiting in the queue') - before;
  };
  assert.ok(growth(3) > 250);
  // 40 messages arrive and 40 are handled, but the retries are work too.
  assert.ok(growth(4) > 30);
  assert.ok(Math.abs(growth(6)) < 20);
});

test('queues: without retries, half of the attempts failing means half of the messages lost', () => {
  const run = start('queues', { failures: 0.5, retries: 0 }, 60);
  const lost = read(run, 'In the dead-letter queue') / (40 * 60);
  assert.ok(Math.abs(lost - 0.5) < 0.05, `lost ${lost}`);
});

test('rate limiting: only the fixed window lets twice the limit through at its edge', () => {
  const label = 'Most accepted in any 4 seconds';
  const traffic = { shape: 'edge', rate: 5, limit: 10 };
  assert.equal(read(start('rate-limiting', { ...traffic, algorithm: 'fixed' }), label), 20);
  assert.equal(read(start('rate-limiting', { ...traffic, algorithm: 'sliding' }), label), 10);
  assert.ok(read(start('rate-limiting', { ...traffic, algorithm: 'token' }), label) < 15);
});

test('rate limiting: a token bucket allows a burst and then the refill rate', () => {
  const burst = start('rate-limiting', { algorithm: 'token', shape: 'burst', rate: 1 });
  assert.equal(read(burst, 'Refused'), 0);
  const steady = start('rate-limiting', { algorithm: 'token', shape: 'steady', rate: 5 }, 40);
  assert.ok(Math.abs(read(steady, 'Refused') - 0.5) < 0.05);
});

test('URL shortener: the database fails with a cold cache and recovers with a warm one', () => {
  const run = start('url-shortener');
  run.act(0);
  assert.ok(peak(run, 'Failed', 2) > 0.3);
  advance(run, 20);
  assert.equal(read(run, 'Failed'), 0);
});

test('URL shortener: fixing the API servers exposes the replica', () => {
  const busiest = (servers: number) => {
    const run = start('url-shortener', { clicks: 50_000, servers });
    const { nodes } = run.scene();
    const load = (id: string) => nodes.find((node) => node.id === id)?.load ?? 0;
    return { api: load('servers'), replica: load('replicas') };
  };
  const few = busiest(4);
  assert.ok(few.api > 1 && few.replica < 1);
  const many = busiest(32);
  assert.ok(many.api < 1 && many.replica > 1);
});

test('chat: a random wait brings everybody back sooner and without refusals', () => {
  const recovery = (spread: boolean) => {
    const run = start('chat', { spread }, 5);
    run.act(0);
    let seconds = 0;
    while (read(run, 'Connected') < 0.99 && seconds < 60) {
      advance(run, 0.5);
      seconds += 0.5;
    }
    return seconds;
  };
  assert.ok(recovery(false) > 1.4 * recovery(true), `${recovery(false)} to ${recovery(true)}`);
});

test('chat: a reconnection storm feeds itself until the retries are spread out', () => {
  const run = start('chat', { users: 300_000 }, 60);
  assert.ok(read(run, 'Connected') < 0.8);
  run.set('spread', true);
  advance(run, 60);
  assert.ok(read(run, 'Connected') > 0.99);
});

test('news feed: a celebrity delays every feed on write, and none on read or mixed', () => {
  const delay = (approach: string) => {
    const run = start('news-feed', { approach });
    run.act(0);
    advance(run, 1);
    return read(run, 'A post reaches all feeds in');
  };
  assert.ok(delay('write') > 20);
  assert.equal(delay('read'), 0);
  assert.equal(delay('mixed'), 0);
});

test('news feed: many readers break fan-out on read but not the mixed approach', () => {
  const open = (approach: string) =>
    read(start('news-feed', { approach, reads: 20_000 }), 'Time to open a feed');
  assert.ok(open('read') > 1000);
  assert.ok(open('mixed') < 80);
});
