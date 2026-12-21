import { defineTopic, ease, Flow, random, Rates } from '../engine.ts';
import { p, same } from '../types.ts';
import { quiz } from './quiz.ts';

const SHARD_RATE = 300;
const KEYS = 2000;
/** Every so many keys, one is shown as a cell. */
const CELL_STEP = 40;
const POINTS_PER_SHARD = 150;
const CELEBRITY = 777;
const HIGHLIGHT_SECONDS = 10;

type Params = {
  strategy: 'range' | 'mod' | 'ring';
  shards: number;
  traffic: 'even' | 'recent' | 'celebrity';
  rate: number;
};
type State = {
  time: number;
  random: () => number;
  arrivals: Flow;
  /** The shard that holds each key. */
  owners: number[];
  strategy: Params['strategy'];
  moved: boolean[];
  movedAt: number;
  incoming: number[];
  rates: Rates<'refused'>;
};

/** Mixes the bits of a number, so that neighbours end up far apart. */
function hash(value: number): number {
  let h = Math.imul(value + 1, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

function assign({ strategy, shards }: Params): number[] {
  const keys = Array.from({ length: KEYS }, (_, key) => key);
  if (strategy === 'range') return keys.map((key) => Math.floor((key / KEYS) * shards));
  if (strategy === 'mod') return keys.map((key) => hash(key) % shards);
  // Each shard owns many points on a circle. A key belongs to the first point after its hash.
  const points = Array.from({ length: shards * POINTS_PER_SHARD }, (_, i) => ({
    at: hash(1_000_000 + i),
    shard: Math.floor(i / POINTS_PER_SHARD),
  })).toSorted((a, b) => a.at - b.at);
  return keys.map((key) => {
    const at = hash(key);
    return (points.find((point) => point.at >= at) ?? points[0])?.shard ?? 0;
  });
}

function pickKey(state: State, traffic: Params['traffic']): number {
  const chance = state.random();
  if (traffic === 'celebrity' && chance < 0.4) return CELEBRITY;
  // Keys are created in order, so the last ones are the newest.
  if (traffic === 'recent' && chance < 0.7) return Math.floor(KEYS * (0.9 + state.random() * 0.1));
  return Math.floor(state.random() * KEYS);
}

export default defineTopic<Params, State>({
  id: 'sharding',
  group: 'core',
  level: 2,
  minutes: 12,
  title: same('Sharding'),
  tagline: p(
    'Split the data over several databases, then add one more and count how much has to move.',
    'Divida os dados entre vários bancos, depois adicione mais um e conte quanto precisa mudar de lugar.',
  ),
  intro: p(
    'When the data or the traffic no longer fits in one database, you split it. Each part is a shard, and a rule decides which shard holds each key. By range, neighbours stay together. By hash, keys are scattered evenly. The rule matters most on two occasions: when some keys are much more popular than others, and when you add a shard.',
    'Quando os dados ou o tráfego não cabem mais em um banco, você divide. Cada parte é um shard, e uma regra decide em qual shard fica cada chave. Por faixa (range), vizinhas ficam juntas. Por hash, as chaves são espalhadas por igual. A regra pesa mais em dois momentos: quando algumas chaves são muito mais populares, e quando você adiciona um shard.',
  ),
  legend: [
    { color: 'a', label: p('Query', 'Consulta') },
    { color: 'bad', label: p('Refused, shard is full', 'Recusada, shard cheio') },
  ],
  defaults: { strategy: 'ring', shards: 4, traffic: 'even', rate: 800 },
  controls: [
    {
      kind: 'choice',
      id: 'strategy',
      label: p('Rule', 'Regra'),
      options: [
        { value: 'range', label: p('By range of keys', 'Por faixa de chaves (range)') },
        {
          value: 'mod',
          label: p('Hash, modulo the number of shards', 'Hash, módulo do número de shards'),
        },
        { value: 'ring', label: p('Consistent hashing', 'Consistent hashing') },
      ],
    },
    {
      kind: 'range',
      id: 'shards',
      label: same('Shards'),
      values: [2, 3, 4, 5, 6, 7, 8],
      unit: 'count',
    },
    {
      kind: 'choice',
      id: 'traffic',
      label: p('What is popular', 'O que é popular'),
      options: [
        { value: 'even', label: p('Every key equally', 'Todas as chaves por igual') },
        { value: 'recent', label: p('The newest keys', 'As chaves mais novas') },
        { value: 'celebrity', label: p('One celebrity key', 'Uma chave celebridade') },
      ],
    },
    {
      kind: 'range',
      id: 'rate',
      label: p('Traffic', 'Tráfego'),
      values: [200, 400, 600, 800, 1000, 1200, 1600],
      unit: 'rate',
    },
  ],
  init: (params) => ({
    time: 0,
    random: random(),
    arrivals: new Flow(),
    owners: assign(params),
    strategy: params.strategy,
    moved: Array<boolean>(KEYS).fill(false),
    movedAt: 0,
    incoming: Array<number>(params.shards).fill(params.rate / params.shards),
    rates: new Rates({ refused: 0 }),
  }),
  changed(state, params) {
    const owners = assign(params);
    const sameRule = state.strategy === params.strategy;
    if (sameRule && state.incoming.length === params.shards) return;
    // Another rule means starting over with it, so only a change in shards counts as moving keys.
    state.moved = owners.map((owner, key) => sameRule && owner !== state.owners[key]);
    state.movedAt = state.time;
    state.owners = owners;
    state.strategy = params.strategy;
    state.incoming = Array.from({ length: params.shards }, (_, i) => state.incoming[i] ?? 0);
  },
  step(state, params, dt, emit) {
    state.time += dt;
    const arrived = state.incoming.map(() => 0);
    for (let n = state.arrivals.take(params.rate * dt); n > 0; n--) {
      const shard = state.owners[pickKey(state, params.traffic)] ?? 0;
      arrived[shard] = (arrived[shard] ?? 0) + 1;
      const refused = state.random() * (state.incoming[shard] ?? 0) > SHARD_RATE;
      if (refused) state.rates.add('refused');
      emit({
        path: ['app', 'router', `shard${shard + 1}`],
        color: refused ? 'bad' : 'a',
        seconds: 1.3,
      });
    }
    state.incoming = state.incoming.map((rate, i) => ease(rate, (arrived[i] ?? 0) / dt, dt, 1.5));
    state.rates.step(dt);
  },
  metrics(state, params) {
    const busiest = Math.max(...state.incoming) / SHARD_RATE;
    const moved = state.moved.filter(Boolean).length / KEYS;
    return [
      {
        label: p('Busiest shard', 'Shard mais ocupado'),
        value: busiest,
        unit: 'percent',
        tone: busiest > 1 ? 'bad' : busiest > 0.85 ? 'warn' : 'good',
      },
      {
        label: p('Average shard', 'Média dos shards'),
        value: params.rate / params.shards / SHARD_RATE,
        unit: 'percent',
      },
      {
        label: p('Refused', 'Recusadas'),
        value: state.rates.last.refused,
        unit: 'rate',
        tone: state.rates.last.refused > 0 ? 'bad' : undefined,
      },
      {
        label: p('Keys moved by the last change', 'Chaves movidas na última mudança'),
        value: moved,
        unit: 'percent',
        tone: moved > 0.5 ? 'warn' : undefined,
      },
    ];
  },
  chart: {
    label: p('Queries per second on one shard', 'Consultas por segundo em um shard'),
    unit: 'rate',
    series: [
      { color: 'a', label: p('Average shard', 'Média dos shards') },
      { color: 'b', label: p('Busiest shard', 'Shard mais ocupado') },
    ],
    limit: { label: p('Limit of a shard', 'Limite de um shard'), value: () => SHARD_RATE },
    sample: ({ incoming }, params) => [params.rate / params.shards, Math.max(...incoming)],
  },
  scene(state) {
    const recent = state.time - state.movedAt < HIGHLIGHT_SECONDS;
    const cells = state.owners.filter((_, key) => key % CELL_STEP === 0);
    const moved = state.moved.filter((_, key) => key % CELL_STEP === 0);
    return {
      nodes: [
        { id: 'app', at: [0, 0.5], label: same('App') },
        { id: 'router', at: [0.45, 0.5], label: p('Router', 'Roteador') },
        ...state.incoming.map((rate, i) => ({
          id: `shard${i + 1}`,
          at: [1, i / (state.incoming.length - 1)] as [number, number],
          label: same(`Shard ${i + 1}`),
          short: String(i + 1),
          load: rate / SHARD_RATE,
        })),
      ],
      links: [
        { from: 'app', to: 'router' },
        ...state.incoming.map((_, i) => ({ from: 'router', to: `shard${i + 1}` })),
      ],
      extra: {
        kind: 'cells',
        label: p(
          'Keys from oldest to newest, with their shard. Highlighted keys just moved.',
          'Chaves da mais antiga à mais nova, com seu shard. As destacadas acabaram de mudar.',
        ),
        owners: cells,
        moved: recent ? moved : moved.map(() => false),
      },
    };
  },
  tryThis: [
    {
      uses: ['shards'],
      text: p(
        'With consistent hashing, go from 4 to 5 shards. About a fifth of the keys move, only to the new shard.',
        'Com consistent hashing, vá de 4 para 5 shards. Cerca de um quinto das chaves muda, só para o shard novo.',
      ),
    },
    {
      uses: ['strategy', 'shards'],
      text: p(
        'Do the same with hash modulo. About 80% of the keys move, because the remainder changes for almost every key.',
        'Faça o mesmo com hash módulo. Cerca de 80% das chaves mudam, porque o resto da divisão muda para quase todas.',
      ),
    },
    {
      uses: ['strategy', 'traffic'],
      text: p(
        'Split by range and make the newest keys popular. They all live on the last shard, which overflows while the others rest.',
        'Divida por faixa e torne populares as chaves mais novas. Todas moram no último shard, que transborda enquanto os outros descansam.',
      ),
    },
    {
      uses: ['traffic', 'strategy', 'shards'],
      text: p(
        'Choose one celebrity key and try every rule and any number of shards. A single key lives on a single shard, so splitting does not help.',
        'Escolha uma chave celebridade e teste todas as regras e qualquer número de shards. Uma chave só mora em um shard só, então dividir não ajuda.',
      ),
    },
  ],
  summary: {
    what: p(
      'Splitting one large set of data over several databases, with a rule that says where each key lives.',
      'Dividir um grande conjunto de dados entre vários bancos, com uma regra que diz onde mora cada chave.',
    ),
    why: p(
      'Storage and writes can grow past what one machine can hold, by adding machines.',
      'Armazenamento e escritas podem crescer além do que uma máquina aguenta, adicionando máquinas.',
    ),
    tradeoff: p(
      'Questions that touch many keys must ask every shard. Joins and transactions across shards are hard, and a bad key choice creates hot spots. Try indexes, caches and replicas first.',
      'Perguntas que envolvem muitas chaves precisam consultar todos os shards. Joins e transações entre shards são difíceis, e uma chave mal escolhida cria pontos quentes. Tente índices, caches e réplicas antes.',
    ),
  },
  quiz,
});
