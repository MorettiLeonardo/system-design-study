import { defineTopic, Flow } from '../engine.ts';
import { show } from '../format.ts';
import { p, same } from '../types.ts';
import { quiz } from './quiz.ts';

const WINDOW = 4;
const REMEMBER = 16;
const SLOT = 0.5;
/** Bursts repeat every two windows and last this long. */
const BURST_EVERY = 2 * WINDOW;
const BURST_LASTS = 0.4;

type Params = {
  algorithm: 'fixed' | 'sliding' | 'token';
  limit: number;
  shape: 'steady' | 'burst' | 'edge';
  rate: number;
};
type State = {
  time: number;
  arrivals: Flow;
  tokens: number;
  log: { at: number; ok: boolean }[];
};

/** Requests per second right now. Every shape has the same average. */
function trafficAt(time: number, { shape, rate }: Params): number {
  if (shape === 'steady') return rate;
  const phase = time % BURST_EVERY;
  const strength = (rate * BURST_EVERY) / BURST_LASTS;
  if (shape === 'burst') return phase >= 1 && phase < 1 + BURST_LASTS ? strength : 0;
  // Half of the burst comes just before a window ends and half just after.
  const half = BURST_LASTS / 2;
  const before = phase >= WINDOW - 0.1 - half && phase < WINDOW - 0.1;
  const after = phase >= WINDOW + 0.1 && phase < WINDOW + 0.1 + half;
  return before || after ? strength : 0;
}

const acceptedSince = (state: State, since: number): number =>
  state.log.filter(({ at, ok }) => ok && at > since).length;

/** How many more requests the limiter would let in at this moment. */
function room(state: State, { algorithm, limit }: Params): number {
  if (algorithm === 'token') return Math.floor(state.tokens);
  const since =
    algorithm === 'fixed' ? Math.floor(state.time / WINDOW) * WINDOW : state.time - WINDOW;
  return Math.max(0, limit - acceptedSince(state, since));
}

/** The highest number accepted within any window-long stretch, wherever it starts. */
function worstWindow({ log }: State): number {
  const accepted = log.filter(({ ok }) => ok).map(({ at }) => at);
  let first = 0;
  let worst = 0;
  for (const [last, at] of accepted.entries()) {
    while ((accepted[first] ?? at) <= at - WINDOW) first++;
    worst = Math.max(worst, last - first + 1);
  }
  return worst;
}

export default defineTopic<Params, State>({
  id: 'rate-limiting',
  group: 'core',
  level: 2,
  minutes: 8,
  title: same('Rate limiting'),
  tagline: p(
    'Set a limit per client, then find the traffic pattern that slips twice as much through.',
    'Defina um limite por cliente, depois ache o padrão de tráfego que passa o dobro.',
  ),
  intro: p(
    'One client with a broken script can use up a service that everybody shares. A rate limiter counts the requests of each client and answers "too many requests" (status 429) above a limit. Here the limit applies to every 4 seconds. The three methods count in different ways, and the difference shows when requests come in bursts.',
    'Um cliente com um script com defeito pode esgotar um serviço que todos dividem. Um rate limiter conta as requisições de cada cliente e responde "requisições demais" (status 429) acima de um limite. Aqui o limite vale para cada 4 segundos. Os três métodos contam de formas diferentes, e a diferença aparece quando as requisições vêm em rajadas.',
  ),
  legend: [
    { color: 'a', label: p('Accepted', 'Aceita') },
    { color: 'bad', label: p('Refused (429)', 'Recusada (429)') },
  ],
  defaults: { algorithm: 'fixed', limit: 10, shape: 'steady', rate: 2 },
  controls: [
    {
      kind: 'choice',
      id: 'algorithm',
      label: p('Method', 'Método'),
      options: [
        { value: 'fixed', label: p('Fixed window', 'Janela fixa') },
        { value: 'sliding', label: p('Sliding window', 'Janela deslizante') },
        { value: 'token', label: same('Token bucket') },
      ],
    },
    {
      kind: 'range',
      id: 'limit',
      label: p('Limit for every 4 seconds', 'Limite a cada 4 segundos'),
      values: [5, 10, 20, 40],
      unit: 'count',
    },
    {
      kind: 'choice',
      id: 'shape',
      label: p('How requests arrive', 'Como as requisições chegam'),
      options: [
        { value: 'steady', label: p('Evenly', 'Por igual') },
        { value: 'burst', label: p('In bursts', 'Em rajadas') },
        {
          value: 'edge',
          label: p('In bursts around a window edge', 'Em rajadas na virada da janela'),
        },
      ],
    },
    {
      kind: 'range',
      id: 'rate',
      label: p('Traffic, on average', 'Tráfego, em média'),
      values: [1, 2, 3, 5, 10, 20],
      unit: 'rate',
    },
  ],
  init: ({ limit }) => ({ time: 0, arrivals: new Flow(), tokens: limit, log: [] }),
  changed(state, params) {
    state.log = [];
    state.tokens = params.limit;
  },
  step(state, params, dt, emit) {
    state.time += dt;
    state.tokens = Math.min(params.limit, state.tokens + (params.limit / WINDOW) * dt);
    for (let n = state.arrivals.take(trafficAt(state.time, params) * dt); n > 0; n--) {
      const ok = room(state, params) >= 1;
      if (ok) state.tokens = Math.max(0, state.tokens - 1);
      state.log.push({ at: state.time, ok });
      emit({
        path: ok ? ['client', 'limiter', 'api'] : ['client', 'limiter', 'client'],
        color: ok ? 'a' : 'bad',
        seconds: 1.4,
      });
    }
    state.log = state.log.filter(({ at }) => at > state.time - REMEMBER);
  },
  metrics(state, params) {
    const worst = worstWindow(state);
    const refused = state.log.filter(({ ok }) => !ok).length;
    return [
      {
        label: p('Refused', 'Recusadas'),
        value: refused / Math.max(1, state.log.length),
        unit: 'percent',
        tone: refused > 0 ? 'warn' : undefined,
      },
      {
        label: p('Most accepted in any 4 seconds', 'Máximo aceito em 4 segundos quaisquer'),
        value: worst,
        unit: 'count',
        tone: worst > params.limit ? 'warn' : 'good',
      },
      { label: p('Limit', 'Limite'), value: params.limit, unit: 'count' },
      {
        label: p('Room right now', 'Espaço agora'),
        value: room(state, params),
        unit: 'count',
      },
    ];
  },
  working(state, params) {
    const refill = show(params.limit / WINDOW, 'rate');
    const how = {
      fixed: p(
        'Fixed window: the count goes back to zero at every vertical line, no matter what happened just before it.',
        'Janela fixa: a contagem volta a zero em cada linha vertical, não importa o que aconteceu logo antes.',
      ),
      sliding: p(
        'Sliding window: at any moment, only the last 4 seconds count.',
        'Janela deslizante: em qualquer momento, só contam os últimos 4 segundos.',
      ),
      token: p(
        `Token bucket: each request takes a token, and ${refill.en} come back. A full bucket allows a burst of ${params.limit}.`,
        `Token bucket: cada requisição gasta um token, e ${refill.pt} voltam. Um balde cheio permite uma rajada de ${params.limit}.`,
      ),
    }[params.algorithm];
    const worst = worstWindow(state);
    if (worst <= params.limit) return [how];
    return [
      how,
      p(
        `${worst} requests got through in less than 4 seconds, with a limit of ${params.limit}.`,
        `${worst} requisições passaram em menos de 4 segundos, com limite de ${params.limit}.`,
      ),
    ];
  },
  scene(state, params) {
    const left = room(state, params);
    const now = Math.floor(state.time / SLOT);
    const slots = Array.from({ length: REMEMBER / SLOT }, (_, i) => {
      const slot = now - REMEMBER / SLOT + 1 + i;
      const inside = state.log.filter(({ at }) => Math.floor(at / SLOT) === slot);
      const ok = inside.filter((entry) => entry.ok).length;
      return {
        ok,
        refused: inside.length - ok,
        edge: params.algorithm === 'fixed' && slot % (WINDOW / SLOT) === 0,
      };
    });
    return {
      nodes: [
        { id: 'client', at: [0, 0.5], label: p('One client', 'Um cliente') },
        {
          id: 'limiter',
          at: [0.5, 0.5],
          label: same('Rate limiter'),
          load: 1 - left / params.limit,
          note:
            params.algorithm === 'token'
              ? p(`${left} tokens left`, `restam ${left} tokens`)
              : p(`room for ${left}`, `cabem mais ${left}`),
        },
        { id: 'api', at: [1, 0.5], label: same('API') },
      ],
      links: [
        { from: 'client', to: 'limiter' },
        { from: 'limiter', to: 'api' },
      ],
      extra: {
        kind: 'columns',
        label:
          params.algorithm === 'fixed'
            ? p(
                'Last 16 seconds. A new window starts at each vertical line.',
                'Últimos 16 segundos. Cada linha vertical começa uma janela nova.',
              )
            : p('Last 16 seconds', 'Últimos 16 segundos'),
        slots,
      },
    };
  },
  tryThis: [
    {
      uses: ['algorithm', 'shape', 'rate'],
      text: p(
        'With a fixed window, choose bursts around a window edge and 3/s. Compare "Most accepted in any 4 seconds" with the limit: twice as many got through.',
        'Com janela fixa, escolha rajadas na virada da janela e 3/s. Compare "Máximo aceito em 4 segundos quaisquer" com o limite: passou o dobro.',
      ),
    },
    {
      uses: ['algorithm'],
      text: p(
        'Keep that traffic and switch to the sliding window. The second half of the burst is refused, and the limit holds.',
        'Mantenha esse tráfego e mude para a janela deslizante. A segunda metade da rajada é recusada, e o limite é respeitado.',
      ),
    },
    {
      uses: ['algorithm', 'shape', 'rate'],
      text: p(
        'With the token bucket and bursts at 1/s, everything passes. The bucket fills up in the quiet time and pays for the burst.',
        'Com token bucket e rajadas a 1/s, tudo passa. O balde enche no tempo calmo e paga pela rajada.',
      ),
    },
    {
      uses: ['algorithm', 'shape', 'rate'],
      text: p(
        'With the token bucket, send 5/s evenly. After the first tokens are gone, requests pass exactly as fast as tokens come back.',
        'Com token bucket, envie 5/s por igual. Depois que os primeiros tokens acabam, as requisições passam no ritmo em que os tokens voltam.',
      ),
    },
  ],
  summary: {
    what: p(
      'A counter in front of a service that refuses requests from a client that sends too many.',
      'Um contador na frente de um serviço que recusa requisições de um cliente que envia demais.',
    ),
    why: p(
      'It keeps one client from using up what everybody shares, and slows down abuse such as guessing passwords.',
      'Impede que um cliente esgote o que todos dividem, e atrasa abusos como tentar adivinhar senhas.',
    ),
    tradeoff: p(
      'Honest clients get refused too, so tell them when to try again. With several servers the counters must be shared, which adds a step to every request.',
      'Clientes honestos também são recusados, então diga a eles quando tentar de novo. Com vários servidores os contadores precisam ser compartilhados, o que adiciona um passo a cada requisição.',
    ),
  },
  quiz,
});
