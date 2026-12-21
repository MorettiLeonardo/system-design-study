import { defineTopic, Flow, random, Rates, Timings } from '../engine.ts';
import { p, same } from '../types.ts';
import { quiz } from './quiz.ts';

const DB_CAPACITY = 150;
const DB_QUEUE = DB_CAPACITY * 1.5;
const DB_MS = 20;
const CACHE_MS = 2;

type Params = {
  rate: number;
  cache: boolean;
  ttl: number;
  items: number;
  pattern: 'hot' | 'even';
};

type State = {
  time: number;
  random: () => number;
  /** Item to the time its copy expires. */
  store: Map<number, number>;
  /** Queries waiting for the database, oldest first. */
  queue: { item: number; at: number }[];
  arrivals: Flow;
  served: Flow;
  rates: Rates<'hits' | 'queries' | 'timeouts'>;
  timings: Timings;
};

export default defineTopic<Params, State>({
  id: 'caching',
  group: 'core',
  level: 1,
  minutes: 8,
  title: p('Caching', 'Cache'),
  tagline: p(
    'Keep hot answers in memory, then empty the cache and see who was protecting the database.',
    'Guarde as respostas mais pedidas na memória, depois esvazie o cache e veja quem protegia o banco.',
  ),
  intro: p(
    'The API looks in the cache first. If the answer is there (a hit), the database never hears about it. If not (a miss), the API asks the database and keeps a copy for a while. That time is the TTL, or time to live. This pattern is called cache-aside.',
    'A API olha primeiro no cache. Se a resposta está lá (um hit), o banco nem fica sabendo. Se não está (um miss), a API pergunta ao banco e guarda uma cópia por um tempo. Esse tempo é o TTL, ou time to live. Esse padrão se chama cache-aside.',
  ),
  legend: [
    { color: 'a', label: p('Answered by the cache', 'Respondida pelo cache') },
    { color: 'b', label: p('Sent to the database', 'Enviada ao banco') },
    { color: 'bad', label: p('Timed out', 'Tempo esgotado') },
  ],
  defaults: { rate: 300, cache: true, ttl: 20, items: 1000, pattern: 'hot' },
  controls: [
    {
      kind: 'range',
      id: 'rate',
      label: p('Traffic', 'Tráfego'),
      values: [10, 25, 50, 100, 150, 200, 300, 500, 750, 1000],
      unit: 'rate',
    },
    { kind: 'switch', id: 'cache', label: p('Use the cache', 'Usar o cache') },
    {
      kind: 'range',
      id: 'ttl',
      label: p('Time to live (TTL)', 'Tempo de vida (TTL)'),
      values: [1, 2, 5, 10, 20, 30, 60],
      unit: 'seconds',
    },
    {
      kind: 'range',
      id: 'items',
      label: p('Different items requested', 'Itens diferentes pedidos'),
      values: [100, 1000, 10_000, 100_000],
      unit: 'count',
    },
    {
      kind: 'choice',
      id: 'pattern',
      label: p('What people ask for', 'O que as pessoas pedem'),
      options: [
        { value: 'hot', label: p('Mostly a few hot items', 'Quase sempre os mesmos itens') },
        { value: 'even', label: p('Every item equally', 'Todos os itens por igual') },
      ],
    },
  ],
  actions: [
    {
      label: () => p('Flush the cache', 'Esvaziar o cache'),
      run: (state) => state.store.clear(),
    },
  ],
  init: () => ({
    time: 0,
    random: random(),
    store: new Map(),
    queue: [],
    arrivals: new Flow(),
    served: new Flow(),
    rates: new Rates({ hits: 0, queries: 0, timeouts: 0 }),
    timings: new Timings(),
  }),
  step(state, params, dt, emit) {
    state.time += dt;
    if (!params.cache) state.store.clear();

    for (let n = state.arrivals.take(params.rate * dt); n > 0; n--) {
      const spread = params.pattern === 'hot' ? state.random() ** 4 : state.random();
      const item = Math.floor(params.items * spread);
      if ((state.store.get(item) ?? 0) > state.time) {
        state.rates.add('hits');
        state.timings.add(CACHE_MS);
        emit({ path: ['users', 'api', 'cache'], color: 'a', seconds: 1.4 });
        continue;
      }
      state.rates.add('queries');
      if (state.queue.length >= DB_QUEUE) {
        state.rates.add('timeouts');
        emit({ path: ['users', 'api', 'db'], color: 'bad', seconds: 1.4 });
      } else {
        state.queue.push({ item, at: state.time });
        emit({ path: ['users', 'api', 'db'], color: 'b', seconds: 1.4 });
      }
    }

    // The copy is stored only when the database answers. Until then, every request for the same
    // item is a miss too, which is what turns a flush into a stampede.
    for (const query of state.queue.splice(0, state.served.take(DB_CAPACITY * dt))) {
      state.timings.add((state.time - query.at) * 1000 + DB_MS);
      if (params.cache) state.store.set(query.item, state.time + params.ttl);
    }
    state.rates.step(dt);
    state.timings.step(dt);
  },
  metrics(state) {
    const { hits, queries, timeouts } = state.rates.last;
    const hitRate = hits / Math.max(1, hits + queries);
    const load = queries / DB_CAPACITY;
    return [
      { label: p('Hit rate', 'Taxa de acerto'), value: hitRate, unit: 'percent' },
      {
        label: p('Average response', 'Resposta média'),
        value: state.timings.mean,
        unit: 'ms',
        tone: state.timings.mean > 300 ? 'bad' : undefined,
      },
      {
        label: p('Database load', 'Carga do banco'),
        value: load,
        unit: 'percent',
        tone: load > 1 ? 'bad' : load > 0.7 ? 'warn' : 'good',
      },
      {
        label: p('Timeouts', 'Tempo esgotado'),
        value: timeouts,
        unit: 'rate',
        tone: timeouts > 0 ? 'bad' : undefined,
      },
    ];
  },
  chart: {
    label: p('Requests per second', 'Requisições por segundo'),
    unit: 'rate',
    series: [
      { color: 'a', label: p('Answered by the cache', 'Respondidas pelo cache') },
      { color: 'b', label: p('Sent to the database', 'Enviadas ao banco') },
    ],
    limit: { label: p('Database limit', 'Limite do banco'), value: () => DB_CAPACITY },
    sample: ({ rates }) => [rates.last.hits, rates.last.queries],
  },
  scene(state, params) {
    const waiting = state.queue.length;
    return {
      nodes: [
        { id: 'users', at: [0, 0.5], label: p('Users', 'Usuários') },
        { id: 'api', at: [0.45, 0.5], label: same('API') },
        {
          id: 'cache',
          at: [1, 0.1],
          label: same('Cache'),
          down: !params.cache,
          note: params.cache ? undefined : p('off', 'desligado'),
        },
        {
          id: 'db',
          at: [1, 0.9],
          label: p('Database', 'Banco'),
          load: state.rates.last.queries / DB_CAPACITY,
          note: waiting > 5 ? p(`${waiting} waiting`, `${waiting} na fila`) : undefined,
        },
      ],
      links: [
        { from: 'users', to: 'api' },
        { from: 'api', to: 'cache', closed: !params.cache },
        { from: 'api', to: 'db' },
      ],
    };
  },
  tryThis: [
    {
      uses: [0],
      text: p(
        'Press "Flush the cache" and watch the database go over its limit. Then watch it recover as copies come back.',
        'Aperte "Esvaziar o cache" e veja o banco passar do limite. Depois veja a recuperação, conforme as cópias voltam.',
      ),
    },
    {
      uses: ['rate', 'cache'],
      text: p(
        'Raise traffic to 500/s, then turn the cache off. The database cannot keep up, so its queue fills and requests time out.',
        'Suba o tráfego para 500/s e desligue o cache. O banco não acompanha, a fila enche e as requisições estouram o tempo.',
      ),
    },
    {
      uses: ['cache', 'items', 'pattern'],
      text: p(
        'Ask for 100,000 items equally. The hit rate collapses, because an item is rarely requested twice before its copy expires.',
        'Peça 100.000 itens por igual. A taxa de acerto despenca, porque um item raramente é pedido duas vezes antes de a cópia expirar.',
      ),
    },
    {
      uses: ['ttl'],
      text: p(
        'Move the TTL from 1 to 60 seconds. The hit rate rises, and so does the age of the data people may see.',
        'Leve o TTL de 1 para 60 segundos. A taxa de acerto sobe, e a idade dos dados que as pessoas podem ver também.',
      ),
    },
  ],
  summary: {
    what: p(
      'A small, fast store in front of a slower one, holding copies of the answers people ask for most.',
      'Um armazenamento pequeno e rápido na frente de um mais lento, com cópias das respostas mais pedidas.',
    ),
    why: p(
      'Most traffic asks for the same few things. Answering those from memory cuts response time and takes most of the load off the database.',
      'A maior parte do tráfego pede as mesmas poucas coisas. Responder da memória reduz o tempo de resposta e tira do banco quase toda a carga.',
    ),
    tradeoff: p(
      'Copies can be out of date, and the database may only survive because the cache is there. Plan for the day it is empty.',
      'Cópias podem estar desatualizadas, e o banco pode só aguentar porque o cache existe. Planeje para o dia em que ele estiver vazio.',
    ),
  },
  quiz,
});
