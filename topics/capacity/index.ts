import { defineTopic, Flow, random } from '../engine.ts';
import { show } from '../format.ts';
import { p } from '../types.ts';
import { quiz } from './quiz.ts';

const SECONDS_PER_DAY = 86_400;
const PER_SERVER = 500;
/** Servers are planned to run at 70% of what they can do, so small surprises fit. */
const TARGET = 0.7;
const COPIES = 3;
/** One simulated day lasts this many seconds. */
const DAY = 24;
const BUSIEST_HOUR = 20;

type Params = {
  users: number;
  requests: number;
  writes: number;
  payload: number;
  peak: number;
  retention: number;
  plan: 'average' | 'peak';
};
type State = { hour: number; rate: number; dots: Flow; random: () => number };

function estimate(params: Params) {
  const perDay = params.users * params.requests;
  const average = perDay / SECONDS_PER_DAY;
  const peak = average * params.peak;
  const servers = Math.ceil((params.plan === 'peak' ? peak : average) / (PER_SERVER * TARGET));
  return {
    perDay,
    average,
    peak,
    servers,
    capacity: servers * PER_SERVER,
    storage: perDay * params.writes * params.payload * params.retention * COPIES,
    bandwidth: peak * params.payload * 8,
  };
}

/** A smooth day whose mean is about 1 and whose highest point is `peak` times the mean. */
function trafficAt(hour: number, peak: number): number {
  const wave = (1 + Math.cos(((hour - BUSIEST_HOUR) / 24) * 2 * Math.PI)) / 2;
  return peak * wave ** ((peak ** 2 - 1) / Math.PI);
}

export default defineTopic<Params, State>({
  id: 'capacity',
  group: 'core',
  level: 1,
  minutes: 8,
  title: p('Capacity planning', 'Planejamento de capacidade'),
  tagline: p(
    'Turn a number of users into servers, storage and bandwidth, then see if the plan survives the busiest hour.',
    'Transforme um número de usuários em servidores, armazenamento e banda, e veja se o plano sobrevive à hora de pico.',
  ),
  intro: p(
    'Before drawing a system, find out how big it is. A few multiplications turn daily users into requests per second, and those into servers and disks. The goal is the right order of magnitude, not an exact number. The simulation then plays one day in 24 seconds against your plan.',
    'Antes de desenhar um sistema, descubra o tamanho dele. Poucas multiplicações transformam usuários por dia em requisições por segundo, e estas em servidores e discos. O objetivo é a ordem de grandeza certa, não um número exato. A simulação então roda um dia em 24 segundos contra o seu plano.',
  ),
  legend: [
    { color: 'a', label: p('Request served', 'Requisição atendida') },
    { color: 'bad', label: p('Refused, servers are full', 'Recusada, servidores cheios') },
  ],
  defaults: {
    users: 10_000_000,
    requests: 20,
    writes: 0.1,
    payload: 10_000,
    peak: 3,
    retention: 365,
    plan: 'peak',
  },
  controls: [
    {
      kind: 'range',
      id: 'users',
      label: p('Users per day', 'Usuários por dia'),
      values: [100_000, 500_000, 1_000_000, 5_000_000, 10_000_000, 50_000_000, 100_000_000],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'requests',
      label: p('Requests per user per day', 'Requisições por usuário por dia'),
      values: [1, 5, 10, 20, 50, 100],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'peak',
      label: p('Busiest hour, compared to the average', 'Hora de pico, comparada à média'),
      values: [1, 2, 3, 4, 5, 8],
      unit: 'x',
    },
    {
      kind: 'range',
      id: 'writes',
      label: p('Requests that store something', 'Requisições que gravam algo'),
      values: [0.01, 0.05, 0.1, 0.25, 0.5, 1],
      unit: 'percent',
    },
    {
      kind: 'range',
      id: 'payload',
      label: p('Size of each request', 'Tamanho de cada requisição'),
      values: [1000, 5000, 10_000, 50_000, 200_000, 1_000_000],
      unit: 'bytes',
    },
    {
      kind: 'range',
      id: 'retention',
      label: p('Keep data for', 'Guardar os dados por'),
      values: [30, 90, 365, 1095, 1825],
      unit: 'days',
    },
    {
      kind: 'choice',
      id: 'plan',
      label: p('Buy enough servers for', 'Comprar servidores para'),
      options: [
        { value: 'peak', label: p('the busiest hour', 'a hora de pico') },
        { value: 'average', label: p('the average hour', 'a hora média') },
      ],
    },
  ],
  init: () => ({ hour: 12, rate: 0, dots: new Flow(), random: random() }),
  step(state, params, dt, emit) {
    const { average, peak, capacity } = estimate(params);
    state.hour = (state.hour + (dt * 24) / DAY) % 24;
    state.rate = average * trafficAt(state.hour, params.peak);
    for (let n = state.dots.take(30 * (state.rate / peak) * dt); n > 0; n--) {
      const refused = state.random() * state.rate > capacity;
      emit({
        path: refused ? ['users', 'servers'] : ['users', 'servers', 'storage'],
        color: refused ? 'bad' : 'a',
        seconds: refused ? 0.8 : 1.6,
      });
    }
  },
  metrics(state, params) {
    const { average, peak, servers, capacity, storage, bandwidth } = estimate(params);
    const refused = Math.max(0, state.rate - capacity);
    return [
      { label: p('Average traffic', 'Tráfego médio'), value: average, unit: 'rate' },
      { label: p('Traffic at the peak', 'Tráfego no pico'), value: peak, unit: 'rate' },
      { label: p('Servers', 'Servidores'), value: servers, unit: 'count' },
      { label: p('Storage', 'Armazenamento'), value: storage, unit: 'bytes' },
      { label: p('Bandwidth at the peak', 'Banda no pico'), value: bandwidth, unit: 'bits' },
      {
        label: p('Refused right now', 'Recusadas agora'),
        value: refused,
        unit: 'rate',
        tone: refused > 0 ? 'bad' : undefined,
      },
    ];
  },
  working(_, params) {
    const numbers = estimate(params);
    const [users, requests, perDay] = [params.users, params.requests, numbers.perDay].map((n) =>
      show(n),
    );
    const [average, peak] = [show(numbers.average, 'rate'), show(numbers.peak, 'rate')];
    const planned = params.plan === 'peak' ? peak : average;
    const times = show(params.peak);
    const servers = show(numbers.servers);
    const writes = show(params.writes, 'percent');
    const payload = show(params.payload, 'bytes');
    const days = show(params.retention, 'days');
    const storage = show(numbers.storage, 'bytes');
    return [
      p(
        `${users?.en} users × ${requests?.en} requests = ${perDay?.en} requests per day. Divided by 86,400 seconds, that is ${average.en} on average, and ${times.en} times as much at the peak: ${peak.en}.`,
        `${users?.pt} usuários × ${requests?.pt} requisições = ${perDay?.pt} requisições por dia. Dividido por 86.400 segundos, dá ${average.pt} em média, e ${times.pt} vezes isso no pico: ${peak.pt}.`,
      ),
      p(
        `A server handles ${PER_SERVER}/s and should run at 70%, so ${planned.en} ÷ 350 needs ${servers.en} servers.`,
        `Um servidor aguenta ${PER_SERVER}/s e deve rodar a 70%, então ${planned.pt} ÷ 350 pede ${servers.pt} servidores.`,
      ),
      p(
        `${perDay?.en} requests × ${writes.en} that store something × ${payload.en} × ${days.en} × ${COPIES} copies = ${storage.en}.`,
        `${perDay?.pt} requisições × ${writes.pt} que gravam algo × ${payload.pt} × ${days.pt} × ${COPIES} cópias = ${storage.pt}.`,
      ),
    ];
  },
  chart: {
    label: p('Traffic', 'Tráfego'),
    unit: 'rate',
    series: [{ color: 'a', label: p('Requests per second', 'Requisições por segundo') }],
    limit: {
      label: p('What the servers can take', 'O que os servidores aguentam'),
      value: (_, params) => estimate(params).capacity,
    },
    sample: (state) => [state.rate],
  },
  scene(state, params) {
    const { servers, capacity, storage } = estimate(params);
    const clock = `${String(Math.floor(state.hour)).padStart(2, '0')}:00`;
    return {
      nodes: [
        { id: 'users', at: [0, 0.5], label: p('Users', 'Usuários'), note: p(clock, clock) },
        {
          id: 'servers',
          at: [0.5, 0.5],
          label: p(`${show(servers).en} servers`, `${show(servers).pt} servidores`),
          load: state.rate / capacity,
        },
        {
          id: 'storage',
          at: [1, 0.5],
          label: p('Storage', 'Armazenamento'),
          note: show(storage, 'bytes'),
        },
      ],
      links: [
        { from: 'users', to: 'servers' },
        { from: 'servers', to: 'storage' },
      ],
    };
  },
  tryThis: [
    {
      uses: ['plan'],
      text: p(
        'Buy servers for the average hour. Most of the day looks fine, and every evening the servers fill up and refuse people.',
        'Compre servidores para a hora média. Quase o dia todo parece bem, e toda noite os servidores enchem e recusam gente.',
      ),
    },
    {
      uses: ['plan', 'peak'],
      text: p(
        'With servers bought for the peak, raise the busiest hour from 3× to 8×. The average does not move, but the number of servers does.',
        'Com servidores para o pico, suba a hora de pico de 3× para 8×. A média não muda, mas o número de servidores sim.',
      ),
    },
    {
      uses: ['payload'],
      text: p(
        'Raise the request size from 10 KB to 1 MB. Storage and bandwidth grow 100 times, and the number of servers stays the same.',
        'Suba o tamanho da requisição de 10 KB para 1 MB. Armazenamento e banda crescem 100 vezes, e o número de servidores fica igual.',
      ),
    },
    {
      uses: ['users', 'requests', 'writes'],
      text: p(
        'Before moving a slider, guess the new result in your head. That is the skill to practise.',
        'Antes de mexer em um controle, tente adivinhar o resultado de cabeça. Essa é a habilidade a treinar.',
      ),
    },
  ],
  summary: {
    what: p(
      'Quick estimates of traffic, storage, bandwidth and servers, made before designing anything.',
      'Estimativas rápidas de tráfego, armazenamento, banda e servidores, feitas antes de projetar qualquer coisa.',
    ),
    why: p(
      'Size decides the design. 10 requests per second fit on one machine. 100,000 need load balancers, caches and several databases.',
      'O tamanho decide o projeto. 10 requisições por segundo cabem em uma máquina. 100.000 pedem load balancers, caches e vários bancos.',
    ),
    tradeoff: p(
      'Planning for the peak leaves servers idle most of the day. Planning for the average turns people away. Adding servers automatically is the middle way.',
      'Planejar para o pico deixa servidores parados quase o dia todo. Planejar para a média manda gente embora. Adicionar servidores automaticamente é o meio-termo.',
    ),
  },
  quiz,
});
