import { defineTopic, ease, Flow, random, Rates, Timings } from '../engine.ts';
import { p, same } from '../types.ts';
import { quiz } from './quiz.ts';

const SERVER_RATE = 60;
const SLOW_RATE = 15;
/** Every request stays open at least this long, even on an idle server. */
const SERVER_SECONDS = 0.1;
/** A server with this many open requests refuses new ones. */
const QUEUE_LIMIT = 90;
/** The second server is the slow one, and the first is the one that crashes. */
const SLOW = 1;

type Params = {
  rate: number;
  servers: number;
  algorithm: 'round' | 'least' | 'random';
  slow: boolean;
  check: number;
};
type Server = {
  up: boolean;
  /** What the load balancer believes. It learns the truth at the next health check. */
  trusted: boolean;
  /** Arrival times of the requests being handled, oldest first. */
  queue: number[];
  served: Flow;
  incoming: number;
};
type State = {
  time: number;
  nextCheck: number;
  turn: number;
  random: () => number;
  servers: Server[];
  arrivals: Flow;
  rates: Rates<'handled' | 'errors'>;
  timings: Timings;
};

const newServer = (): Server => ({
  up: true,
  trusted: true,
  queue: [],
  served: new Flow(),
  incoming: 0,
});

const speedOf = (index: number, params: Params): number =>
  params.slow && index === SLOW ? SLOW_RATE : SERVER_RATE;

function choose(state: State, params: Params): number | undefined {
  const known = [...state.servers.keys()].filter((index) => state.servers[index]?.trusted);
  if (known.length === 0) return undefined;
  if (params.algorithm === 'random') return known[Math.floor(state.random() * known.length)];
  // Going around in turn also breaks ties between equally busy servers.
  state.turn++;
  const inTurn = known.map((_, i) => known[(state.turn + i) % known.length] ?? 0);
  if (params.algorithm === 'round') return inTurn[0];
  const waiting = (index: number) => state.servers[index]?.queue.length ?? 0;
  return inTurn.reduce((best, index) => (waiting(index) < waiting(best) ? index : best));
}

export default defineTopic<Params, State>({
  id: 'load-balancing',
  group: 'core',
  level: 1,
  minutes: 8,
  title: p('Load balancing', 'Balanceamento de carga'),
  tagline: p(
    'Share traffic between servers, slow one down, crash another, and see who notices.',
    'Divida o tráfego entre servidores, deixe um lento, derrube outro e veja quem percebe.',
  ),
  intro: p(
    'One server can only do so much. A load balancer stands in front of several and decides which one gets each request. It also asks every server "are you alive?" from time to time, which is called a health check, and stops using the ones that do not answer.',
    'Um servidor sozinho tem limite. Um load balancer fica na frente de vários e decide qual deles recebe cada requisição. De tempos em tempos ele também pergunta a cada servidor "você está vivo?", o que se chama health check, e para de usar os que não respondem.',
  ),
  legend: [
    { color: 'a', label: p('Request', 'Requisição') },
    { color: 'bad', label: p('Failed', 'Falhou') },
  ],
  defaults: { rate: 150, servers: 4, algorithm: 'round', slow: false, check: 5 },
  controls: [
    {
      kind: 'range',
      id: 'rate',
      label: p('Traffic', 'Tráfego'),
      values: [30, 60, 100, 150, 200, 250, 300, 400],
      unit: 'rate',
    },
    {
      kind: 'range',
      id: 'servers',
      label: p('Servers', 'Servidores'),
      values: [2, 3, 4, 5, 6],
      unit: 'count',
    },
    {
      kind: 'choice',
      id: 'algorithm',
      label: p('Who gets the next request', 'Quem recebe a próxima requisição'),
      options: [
        { value: 'round', label: p('Each in turn (round robin)', 'Um de cada vez (round robin)') },
        {
          value: 'least',
          label: p('The least busy (least connections)', 'O menos ocupado (least connections)'),
        },
        { value: 'random', label: p('Any, at random', 'Qualquer um, ao acaso') },
      ],
    },
    {
      kind: 'switch',
      id: 'slow',
      label: p('Server 2 is four times slower', 'Servidor 2 é quatro vezes mais lento'),
    },
    {
      kind: 'range',
      id: 'check',
      label: p('Health check every', 'Health check a cada'),
      values: [1, 2, 5, 10],
      unit: 'seconds',
    },
  ],
  actions: [
    {
      label: ({ servers }) =>
        servers[0]?.up
          ? p('Crash server 1', 'Derrubar o servidor 1')
          : p('Restart server 1', 'Religar o servidor 1'),
      run({ servers, rates }) {
        const [server] = servers;
        if (!server) return;
        if (server.up) rates.add('errors', server.queue.length);
        server.up = !server.up;
        server.queue = [];
      },
    },
  ],
  init: ({ servers }) => ({
    time: 0,
    nextCheck: 0,
    turn: 0,
    random: random(),
    servers: Array.from({ length: servers }, newServer),
    arrivals: new Flow(),
    rates: new Rates({ handled: 0, errors: 0 }),
    timings: new Timings(),
  }),
  changed(state, params) {
    while (state.servers.length < params.servers) state.servers.push(newServer());
    state.servers.length = params.servers;
    state.nextCheck = Math.min(state.nextCheck, state.time + params.check);
  },
  step(state, params, dt, emit) {
    state.time += dt;
    if (state.time >= state.nextCheck) {
      state.nextCheck = state.time + params.check;
      for (const server of state.servers) server.trusted = server.up;
    }

    const arrived = state.servers.map(() => 0);
    const amount = params.rate * dt * (0.5 + state.random());
    for (let n = state.arrivals.take(amount); n > 0; n--) {
      const index = choose(state, params);
      const server = index === undefined ? undefined : state.servers[index];
      if (index === undefined || !server) {
        state.rates.add('errors');
        emit({ path: ['users', 'balancer'], color: 'bad', seconds: 0.6 });
        continue;
      }
      arrived[index] = (arrived[index] ?? 0) + 1;
      const failed = !server.up || server.queue.length >= QUEUE_LIMIT;
      if (failed) state.rates.add('errors');
      else server.queue.push(state.time);
      emit({
        path: ['users', 'balancer', `server${index + 1}`],
        color: failed ? 'bad' : 'a',
        seconds: 1.3,
      });
    }

    for (const [index, server] of state.servers.entries()) {
      server.incoming = ease(server.incoming, (arrived[index] ?? 0) / dt, dt, 2.5);
      if (!server.up) continue;
      const ready = server.queue.filter((at) => at <= state.time - SERVER_SECONDS).length;
      const able = server.served.take(speedOf(index, params) * dt);
      const done = server.queue.splice(0, Math.min(ready, able));
      state.rates.add('handled', done.length);
      for (const at of done) state.timings.add((state.time - at) * 1000);
    }
    state.rates.step(dt);
    state.timings.step(dt);
  },
  metrics({ rates, timings, servers }, params) {
    const busiest = Math.max(
      ...servers.map(({ incoming }, index) => incoming / speedOf(index, params)),
    );
    return [
      { label: p('Handled', 'Atendidas'), value: rates.last.handled, unit: 'rate' },
      {
        label: p('Failed', 'Falharam'),
        value: rates.last.errors,
        unit: 'rate',
        tone: rates.last.errors > 0 ? 'bad' : undefined,
      },
      {
        label: p('95% answered within', '95% respondidas em até'),
        value: timings.p95,
        unit: 'ms',
        tone: timings.p95 > 1000 ? 'bad' : timings.p95 > 500 ? 'warn' : 'good',
      },
      {
        label: p('Busiest server', 'Servidor mais ocupado'),
        value: busiest,
        unit: 'percent',
        tone: busiest > 1.1 ? 'bad' : busiest > 0.8 ? 'warn' : 'good',
      },
    ];
  },
  chart: {
    label: p('Response time', 'Tempo de resposta'),
    unit: 'ms',
    series: [
      { color: 'a', label: p('Average', 'Média') },
      { color: 'b', label: p('95% answered within', '95% respondidas em até') },
    ],
    sample: ({ timings }) => [timings.mean, timings.p95],
  },
  scene({ servers }, params) {
    return {
      nodes: [
        { id: 'users', at: [0, 0.5], label: p('Users', 'Usuários') },
        { id: 'balancer', at: [0.45, 0.5], label: same('Load balancer') },
        ...servers.map((server, index) => ({
          id: `server${index + 1}`,
          at: [1, index / (servers.length - 1)] as [number, number],
          label: p(`Server ${index + 1}`, `Servidor ${index + 1}`),
          short: `S${index + 1}`,
          load: server.incoming / speedOf(index, params),
          down: !server.up,
          note: !server.up
            ? server.trusted
              ? p('down, not noticed', 'caiu, sem aviso')
              : p('down', 'fora do ar')
            : server.queue.length > 15
              ? p(`${server.queue.length} open`, `${server.queue.length} abertas`)
              : undefined,
        })),
      ],
      links: [
        { from: 'users', to: 'balancer' },
        ...servers.map(({ trusted }, index) => ({
          from: 'balancer',
          to: `server${index + 1}`,
          closed: !trusted,
        })),
      ],
    };
  },
  tryThis: [
    {
      uses: [0, 'check'],
      text: p(
        'Press "Crash server 1". Requests keep failing until the next health check notices. Try again with a check every second.',
        'Aperte "Derrubar o servidor 1". As requisições continuam falhando até o próximo health check perceber. Tente de novo com um check por segundo.',
      ),
    },
    {
      uses: ['slow', 'algorithm', 0],
      text: p(
        'Make server 2 slow while using round robin. It gets the same share as the others, so its queue fills up.',
        'Deixe o servidor 2 lento usando round robin. Ele recebe a mesma parte que os outros, e a fila dele enche.',
      ),
    },
    {
      uses: ['algorithm'],
      text: p(
        'Now switch to least connections. The slow server gets only what it can handle, and the waiting ends.',
        'Agora mude para least connections. O servidor lento recebe só o que consegue atender, e a espera acaba.',
      ),
    },
    {
      uses: ['algorithm', 0],
      text: p(
        'Keep least connections and crash server 1. A dead server has nothing open, so it looks like the best choice and attracts every request until the check.',
        'Mantenha least connections e derrube o servidor 1. Um servidor morto não tem nada aberto, então parece a melhor escolha e atrai todas as requisições até o check.',
      ),
    },
  ],
  summary: {
    what: p(
      'A component that spreads requests over several identical servers and leaves out the ones that are not healthy.',
      'Um componente que distribui requisições entre vários servidores iguais e deixa de fora os que não estão saudáveis.',
    ),
    why: p(
      'You can add servers to grow, and lose one without going down. Users see a single address.',
      'Você adiciona servidores para crescer e pode perder um sem sair do ar. Os usuários veem um endereço só.',
    ),
    tradeoff: p(
      'It is one more thing that can fail, so it needs a spare. Servers must not keep user data only in their own memory, because the next request may go elsewhere.',
      'É mais uma peça que pode falhar, então precisa de reserva. Os servidores não podem guardar dados do usuário só na própria memória, porque a próxima requisição pode ir para outro.',
    ),
  },
  quiz,
});
