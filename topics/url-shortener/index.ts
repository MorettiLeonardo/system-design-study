import { defineTopic, ease, Flow, overflow, random, responseTime } from '../engine.ts';
import { show } from '../format.ts';
import { p, same } from '../types.ts';
import { quiz } from './quiz.ts';

const PER_SERVER = 3000;
const CACHE_LIMIT = 100_000;
/** What one database machine can do per second, counted in simple reads. */
const DB_LIMIT = 2000;
/** A write costs the primary more than a read, because of the index and the log. */
const WRITE_COST = 4;
const ROW_BYTES = 500;
const YEAR = 365 * 86_400;
const CODES = 62 ** 7;
const DOTS = 40;

type Params = {
  clicks: number;
  creates: number;
  hits: number;
  servers: number;
  replicas: number;
};
/** `warmth` is how full the cache is, from 0 (just restarted) to 1. */
type State = { warmth: number; dots: Flow; random: () => number };

function measure({ warmth }: State, params: Params) {
  const { clicks, creates, servers, replicas } = params;
  const hitRate = params.hits * warmth;
  const serverLoad = (clicks + creates) / (servers * PER_SERVER);
  // Clicks refused at the door never reach a database, so a full API protects what is behind it.
  const reads = clicks * (1 - overflow(serverLoad)) * (1 - hitRate);
  const loads = {
    servers: serverLoad,
    cache: clicks / CACHE_LIMIT,
    primary: (creates * WRITE_COST + (replicas === 0 ? reads : 0)) / DB_LIMIT,
    replicas: replicas === 0 ? 0 : (reads / replicas + creates) / DB_LIMIT,
  };
  const readLoad = replicas === 0 ? loads.primary : loads.replicas;
  const missed = 1 - hitRate;
  return {
    hitRate,
    reads,
    loads,
    time:
      responseTime(4, loads.servers) +
      responseTime(1, loads.cache) +
      missed * responseTime(8, readLoad),
    errors: 1 - (1 - overflow(loads.servers)) * (1 - missed * overflow(readLoad)),
    readLimit: replicas === 0 ? DB_LIMIT - creates * WRITE_COST : replicas * (DB_LIMIT - creates),
  };
}

export default defineTopic<Params, State>({
  id: 'url-shortener',
  group: 'example',
  level: 2,
  minutes: 10,
  title: p('A URL shortener', 'Um encurtador de URL'),
  tagline: p(
    'A tiny product with huge reads. Find which part gives in first, and what to add next.',
    'Um produto minúsculo com leituras enormes. Descubra qual parte cede primeiro e o que adicionar depois.',
  ),
  intro: p(
    'A long address goes in, a short code comes out, and every click on the short one is redirected. Creating a link is rare. Clicking is constant, often a hundred times more. So the design is about reads: a cache for the popular links, replicas for the rest, and one primary database that takes the writes.',
    'Entra um endereço longo, sai um código curto, e cada clique no curto é redirecionado. Criar um link é raro. Clicar é constante, muitas vezes cem vezes mais. Então o projeto gira em torno das leituras: um cache para os links populares, réplicas para o resto e um banco primário que recebe as escritas.',
  ),
  legend: [
    { color: 'a', label: p('Click, from the cache', 'Clique, pelo cache') },
    { color: 'b', label: p('Click, from a database', 'Clique, por um banco') },
    { color: 'c', label: p('New link', 'Link novo') },
    { color: 'bad', label: p('Failed', 'Falhou') },
  ],
  defaults: { clicks: 5000, creates: 50, hits: 0.9, servers: 4, replicas: 1 },
  controls: [
    {
      kind: 'range',
      id: 'clicks',
      label: p('Clicks', 'Cliques'),
      values: [500, 1000, 2000, 5000, 10_000, 20_000, 50_000],
      unit: 'rate',
    },
    {
      kind: 'range',
      id: 'creates',
      label: p('New links', 'Links novos'),
      values: [1, 10, 50, 100, 200, 500],
      unit: 'rate',
    },
    {
      kind: 'range',
      id: 'hits',
      label: p('Clicks the cache can answer', 'Cliques que o cache responde'),
      values: [0, 0.5, 0.8, 0.9, 0.95, 0.99],
      unit: 'percent',
    },
    {
      kind: 'range',
      id: 'servers',
      label: p('API servers', 'Servidores de API'),
      values: [1, 2, 4, 8, 16, 32],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'replicas',
      label: p('Read replicas', 'Réplicas de leitura'),
      values: [0, 1, 2, 3, 5, 8],
      unit: 'count',
    },
  ],
  actions: [
    {
      label: () => p('Restart the cache', 'Reiniciar o cache'),
      run(state) {
        state.warmth = 0;
      },
    },
  ],
  init: () => ({ warmth: 1, dots: new Flow(), random: random() }),
  step(state, params, dt, emit) {
    state.warmth = ease(state.warmth, 1, dt, 6);
    const { hitRate, loads } = measure(state, params);
    const readFrom = params.replicas === 0 ? 'primary' : 'replicas';
    const readLoad = params.replicas === 0 ? loads.primary : loads.replicas;
    for (let n = state.dots.take(DOTS * dt); n > 0; n--) {
      if (state.random() < overflow(loads.servers)) {
        emit({ path: ['users', 'servers'], color: 'bad', seconds: 0.7 });
      } else if (state.random() < params.creates / (params.creates + params.clicks)) {
        emit({ path: ['users', 'servers', 'primary'], color: 'c', seconds: 1.4 });
      } else if (state.random() < hitRate) {
        emit({ path: ['users', 'servers', 'cache'], color: 'a', seconds: 1.4 });
      } else {
        const failed = state.random() < overflow(readLoad);
        emit({
          path: ['users', 'servers', readFrom],
          color: failed ? 'bad' : 'b',
          seconds: 1.4,
        });
      }
    }
  },
  metrics(state, params) {
    const { time, errors, reads, loads } = measure(state, params);
    const tightest = Math.max(...Object.values(loads));
    return [
      {
        label: p('Time to redirect', 'Tempo para redirecionar'),
        value: time,
        unit: 'ms',
        tone: time > 100 ? 'bad' : time > 40 ? 'warn' : 'good',
      },
      {
        label: p('Failed', 'Falharam'),
        value: errors,
        unit: 'percent',
        tone: errors > 0 ? 'bad' : undefined,
      },
      {
        label: p('Reads reaching a database', 'Leituras que chegam ao banco'),
        value: reads,
        unit: 'rate',
      },
      {
        label: p('Busiest part', 'Parte mais ocupada'),
        value: tightest,
        unit: 'percent',
        tone: tightest > 1 ? 'bad' : tightest > 0.7 ? 'warn' : 'good',
      },
    ];
  },
  working(state, params) {
    const { loads } = measure(state, params);
    const names = {
      servers: p('the API servers', 'os servidores de API'),
      cache: p('the cache', 'o cache'),
      primary: p('the primary database', 'o banco primário'),
      replicas: p('the read replicas', 'as réplicas de leitura'),
    };
    const parts = ['servers', 'cache', 'primary', 'replicas'] as const;
    const busiest = parts.reduce((a, b) => (loads[b] > loads[a] ? b : a));
    const name = names[busiest];
    const load = show(loads[busiest], 'percent');
    const perYear = params.creates * YEAR;
    const [links, size, years] = [
      show(perYear),
      show(perYear * ROW_BYTES, 'bytes'),
      show(CODES / perYear),
    ];
    return [
      p(
        `The first part to give in would be ${name.en}, now at ${load.en}.`,
        `A primeira parte a ceder seria: ${name.pt}, agora em ${load.pt}.`,
      ),
      p(
        `${links.en} new links per year take ${size.en}. Codes with 7 letters and digits allow 3.5 trillion links, enough for ${years.en} years.`,
        `${links.pt} links novos por ano ocupam ${size.pt}. Códigos com 7 letras e números permitem 3,5 trilhões de links, o bastante para ${years.pt} anos.`,
      ),
    ];
  },
  chart: {
    label: p('Reads reaching a database', 'Leituras que chegam ao banco'),
    unit: 'rate',
    series: [{ color: 'b', label: p('Reads', 'Leituras') }],
    limit: {
      label: p('What the databases can read', 'O que os bancos conseguem ler'),
      value: (state, params) => measure(state, params).readLimit,
    },
    sample: (state, params) => [measure(state, params).reads],
  },
  scene(state, params) {
    const { loads } = measure(state, params);
    const [servers, replicas] = [show(params.servers), show(params.replicas)];
    const none = params.replicas === 0;
    return {
      nodes: [
        { id: 'users', at: [0, 0.5], label: p('Users', 'Usuários') },
        {
          id: 'servers',
          at: [0.45, 0.5],
          label: p(`${servers.en} × API`, `${servers.pt} × API`),
          load: loads.servers,
        },
        { id: 'cache', at: [1, 0], label: same('Cache'), load: loads.cache },
        { id: 'primary', at: [1, 0.5], label: p('Primary', 'Primário'), load: loads.primary },
        {
          id: 'replicas',
          at: [1, 1],
          label: p(`${replicas.en} × replica`, `${replicas.pt} × réplica`),
          load: loads.replicas,
          down: none,
        },
      ],
      links: [
        { from: 'users', to: 'servers' },
        { from: 'servers', to: 'cache' },
        { from: 'servers', to: 'primary' },
        { from: 'servers', to: 'replicas', closed: none },
        { from: 'primary', to: 'replicas', closed: none },
      ],
    };
  },
  tryThis: [
    {
      uses: [0],
      text: p(
        'Press "Restart the cache". For a few seconds every click needs a database, and one replica cannot take 5,000 reads per second.',
        'Aperte "Reiniciar o cache". Por alguns segundos todo clique precisa de um banco, e uma réplica não aguenta 5.000 leituras por segundo.',
      ),
    },
    {
      uses: ['clicks', 'servers'],
      text: p(
        'Go to 50,000 clicks. Only the API servers are over their limit. Add servers until they cope, and now the replica is the one that cannot.',
        'Vá para 50.000 cliques. Só os servidores de API passam do limite. Adicione servidores até eles aguentarem, e agora é a réplica que não aguenta.',
      ),
    },
    {
      uses: ['hits'],
      text: p(
        'Now raise the cache from 90% to 99%. That helps the databases as much as buying ten times more replicas.',
        'Agora suba o cache de 90% para 99%. Isso ajuda os bancos tanto quanto comprar dez vezes mais réplicas.',
      ),
    },
    {
      uses: ['creates'],
      text: p(
        'Raise new links to 500/s. Replicas do not help with writes, because every write still goes to the one primary. That is when sharding comes in.',
        'Suba os links novos para 500/s. Réplicas não ajudam nas escritas, porque toda escrita ainda vai para o único primário. É aí que entra o sharding.',
      ),
    },
  ],
  summary: {
    what: p(
      'A lookup table with a web address: a short code on one side, the long address on the other.',
      'Uma tabela de consulta com endereço web: um código curto de um lado, o endereço longo do outro.',
    ),
    why: p(
      'It shows how one fact, that reads far outnumber writes, shapes a whole system: cache first, then replicas, and a single place for writes.',
      'Mostra como um fato, o de haver muito mais leituras que escritas, molda o sistema inteiro: cache primeiro, depois réplicas, e um lugar só para as escritas.',
    ),
    tradeoff: p(
      'A replica lags a little, so a link clicked right after it was made may not be there yet. Browsers may remember a permanent redirect (301), which saves work but hides clicks from your statistics.',
      'Uma réplica atrasa um pouco, então um link clicado logo após ser criado pode ainda não estar lá. Navegadores podem guardar um redirecionamento permanente (301), o que poupa trabalho mas esconde cliques das suas estatísticas.',
    ),
  },
  quiz,
});
