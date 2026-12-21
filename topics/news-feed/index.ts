import { defineTopic, Flow, random, responseTime } from '../engine.ts';
import { show } from '../format.ts';
import { p } from '../types.ts';
import { quiz } from './quiz.ts';

/** Copies of posts the workers can put into feeds per second. */
const INSERT_LIMIT = 200_000;
/** Posts the post store can look up per second. */
const LOOKUP_LIMIT = 2_000_000;
const FOLLOWING = 200;
/** In the mixed approach, how many of those accounts are too big to copy from. */
const BIG_ACCOUNTS = 5;
const CELEBRITY_FOLLOWERS = 5_000_000;
/** This many seconds of waiting fill the queue vessel. */
const PATIENCE = 10;
const DOTS = 14;

type Params = {
  approach: 'write' | 'read' | 'mixed';
  posts: number;
  followers: number;
  reads: number;
};
type State = {
  approach: Params['approach'];
  waiting: number;
  dots: Flow;
  readDots: Flow;
  random: () => number;
};

function measure({ waiting }: State, { approach, posts, followers, reads }: Params) {
  const inserts = approach === 'read' ? 0 : posts * followers;
  const perRead = { write: 0, read: FOLLOWING, mixed: BIG_ACCOUNTS }[approach];
  const lookups = reads * perRead;
  const load = lookups / LOOKUP_LIMIT;
  return {
    inserts,
    lookups,
    load,
    delay: waiting / INSERT_LIMIT,
    // One request for the ready feed, plus the time to collect and sort posts from many accounts.
    open: 5 + (perRead === 0 ? 0 : responseTime(5 + perRead * 0.2, load)),
  };
}

export default defineTopic<Params, State>({
  id: 'news-feed',
  group: 'example',
  level: 3,
  minutes: 12,
  title: p('A news feed', 'Um feed de notícias'),
  tagline: p(
    'Prepare every feed in advance or build it when somebody looks? Then a celebrity with 5 million followers posts.',
    'Preparar cada feed com antecedência ou montar quando alguém olha? Aí uma celebridade com 5 milhões de seguidores posta.',
  ),
  intro: p(
    'Your feed is the newest posts from everybody you follow. There are two ways to make it. Fan-out on write copies each new post into the feed of every follower, so opening a feed is instant. Fan-out on read stores the post once and collects from all the accounts you follow when you open the app. Each one is cheap exactly where the other is expensive.',
    'Seu feed são os posts mais novos de todos que você segue. Há dois jeitos de montá-lo. Fan-out na escrita copia cada post novo para o feed de cada seguidor, então abrir o feed é instantâneo. Fan-out na leitura guarda o post uma vez e junta tudo das contas que você segue quando você abre o app. Cada um é barato exatamente onde o outro é caro.',
  ),
  legend: [
    { color: 'a', label: p('New post', 'Post novo') },
    { color: 'b', label: p('Copy into a feed', 'Cópia para um feed') },
    { color: 'c', label: p('Somebody opens their feed', 'Alguém abre o feed') },
  ],
  defaults: { approach: 'write', posts: 100, followers: 200, reads: 5000 },
  controls: [
    {
      kind: 'choice',
      id: 'approach',
      label: p('When is a feed built?', 'Quando o feed é montado?'),
      options: [
        {
          value: 'write',
          label: p('When somebody posts (on write)', 'Quando alguém posta (na escrita)'),
        },
        {
          value: 'read',
          label: p('When somebody looks (on read)', 'Quando alguém olha (na leitura)'),
        },
        {
          value: 'mixed',
          label: p('Mixed: on read for celebrities only', 'Misto: na leitura só para celebridades'),
        },
      ],
    },
    {
      kind: 'range',
      id: 'posts',
      label: p('New posts', 'Posts novos'),
      values: [10, 50, 100, 200, 500],
      unit: 'rate',
    },
    {
      kind: 'range',
      id: 'followers',
      label: p('Followers per account', 'Seguidores por conta'),
      values: [50, 200, 500, 1000, 2000],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'reads',
      label: p('Feeds opened', 'Feeds abertos'),
      values: [500, 1000, 2000, 5000, 8000, 20_000, 50_000],
      unit: 'rate',
    },
  ],
  actions: [
    {
      label: () => p('A celebrity posts', 'Uma celebridade posta'),
      run(state, { approach }) {
        // Only copying to every follower creates a job per follower.
        if (approach === 'write') state.waiting += CELEBRITY_FOLLOWERS;
      },
    },
  ],
  init: ({ approach }) => ({
    approach,
    waiting: 0,
    dots: new Flow(),
    readDots: new Flow(),
    random: random(),
  }),
  changed(state, { approach }) {
    // Copies ordered by the previous approach are no longer needed.
    if (approach !== state.approach) state.waiting = 0;
    state.approach = approach;
  },
  step(state, params, dt, emit) {
    const { inserts } = measure(state, params);
    state.waiting = Math.max(0, state.waiting + (inserts - INSERT_LIMIT) * dt);

    for (let n = state.dots.take(DOTS * dt); n > 0; n--) {
      emit({ path: ['authors', 'posting', 'posts'], color: 'a', seconds: 1.4 });
      if (params.approach === 'read') continue;
      emit({ path: ['posting', 'feeds'], color: 'b', seconds: 0.9 });
      if (state.waiting > 0) emit({ path: ['posting', 'feeds'], color: 'b', seconds: 1.1 });
    }
    for (let n = state.readDots.take(DOTS * dt); n > 0; n--) {
      const both = params.approach === 'mixed' && state.random() < 0.3;
      const from = params.approach === 'read' || both ? 'posts' : 'feeds';
      emit({ path: ['readers', 'reading', from, 'reading', 'readers'], color: 'c', seconds: 2.4 });
    }
  },
  metrics(state, params) {
    const { delay, open, load, lookups } = measure(state, params);
    return [
      {
        label: p('A post reaches all feeds in', 'Um post chega a todos em'),
        value: delay,
        unit: 'seconds',
        tone: delay > 5 ? 'bad' : delay > 1 ? 'warn' : 'good',
      },
      {
        label: p('Time to open a feed', 'Tempo para abrir o feed'),
        value: open,
        unit: 'ms',
        tone: open > 300 ? 'bad' : open > 80 ? 'warn' : 'good',
      },
      { label: p('Copies waiting', 'Cópias na fila'), value: state.waiting, unit: 'count' },
      {
        label: p('Posts looked up', 'Posts consultados'),
        value: lookups,
        unit: 'rate',
        tone: load > 1 ? 'bad' : load > 0.7 ? 'warn' : undefined,
      },
    ];
  },
  working(state, params) {
    const { inserts, lookups } = measure(state, params);
    const [posts, followers, reads] = [
      show(params.posts),
      show(params.followers),
      show(params.reads),
    ];
    const [copies, able] = [show(inserts, 'rate'), show(INSERT_LIMIT, 'rate')];
    const [looked, limit] = [show(lookups, 'rate'), show(LOOKUP_LIMIT, 'rate')];
    const writing = p(
      `${posts.en} posts × ${followers.en} followers = ${copies.en} copies. The workers can do ${able.en}.`,
      `${posts.pt} posts × ${followers.pt} seguidores = ${copies.pt} cópias. Os workers fazem ${able.pt}.`,
    );
    const accounts = params.approach === 'mixed' ? BIG_ACCOUNTS : FOLLOWING;
    const reading = p(
      `${reads.en} feeds opened × ${accounts} accounts to check = ${looked.en} lookups. The store can do ${limit.en}.`,
      `${reads.pt} feeds abertos × ${accounts} contas para olhar = ${looked.pt} consultas. O armazenamento faz ${limit.pt}.`,
    );
    return { write: [writing], read: [reading], mixed: [writing, reading] }[params.approach];
  },
  chart: {
    label: p('Copies waiting to be made', 'Cópias esperando para ser feitas'),
    unit: 'count',
    series: [{ color: 'b', label: p('In the queue', 'Na fila') }],
    sample: ({ waiting }) => [waiting],
  },
  scene(state, params) {
    const { delay, load, inserts } = measure(state, params);
    const waiting = show(state.waiting);
    const { approach } = params;
    return {
      nodes: [
        { id: 'authors', at: [0, 0], label: p('Authors', 'Autores') },
        { id: 'readers', at: [0, 1], label: p('Readers', 'Leitores') },
        {
          id: 'posting',
          at: [0.5, 0],
          label: p('Fan-out', 'Fan-out'),
          load:
            approach === 'read'
              ? 0
              : Math.max(delay / PATIENCE, Math.min(0.99, inserts / INSERT_LIMIT)),
          note: state.waiting > 0 ? p(`${waiting.en} waiting`, `${waiting.pt} na fila`) : undefined,
        },
        { id: 'reading', at: [0.5, 1], label: p('Feed service', 'Serviço de feed') },
        {
          id: 'feeds',
          at: [1, 0],
          label: p('Ready feeds', 'Feeds prontos'),
          down: approach === 'read',
        },
        { id: 'posts', at: [1, 1], label: p('Post store', 'Todos os posts'), load },
      ],
      links: [
        { from: 'authors', to: 'posting' },
        { from: 'posting', to: 'feeds', closed: approach === 'read' },
        { from: 'posting', to: 'posts' },
        { from: 'readers', to: 'reading' },
        { from: 'reading', to: 'feeds', closed: approach === 'read' },
        { from: 'reading', to: 'posts', closed: approach === 'write' },
      ],
    };
  },
  tryThis: [
    {
      uses: [0],
      text: p(
        'Press "A celebrity posts" with fan-out on write. Five million copies line up, and everybody else’s posts wait behind them.',
        'Aperte "Uma celebridade posta" com fan-out na escrita. Cinco milhões de cópias entram na fila, e os posts de todo mundo esperam atrás delas.',
      ),
    },
    {
      uses: ['approach', 0],
      text: p(
        'Switch to fan-out on read and press it again. Nothing lines up, but opening a feed takes longer all the time.',
        'Mude para fan-out na leitura e aperte de novo. Nada entra na fila, mas abrir o feed demora mais o tempo todo.',
      ),
    },
    {
      uses: ['reads'],
      text: p(
        'Still on read, go to 20,000 feeds opened per second. Checking 200 accounts each time is more than the store can do.',
        'Ainda na leitura, vá para 20.000 feeds abertos por segundo. Olhar 200 contas a cada vez é mais do que o armazenamento aguenta.',
      ),
    },
    {
      uses: ['approach'],
      text: p(
        'Use the mixed approach with the same 20,000. Normal posts are copied, celebrities are looked up, and both numbers stay low.',
        'Use o misto com os mesmos 20.000. Posts normais são copiados, celebridades são consultadas, e os dois números ficam baixos.',
      ),
    },
  ],
  summary: {
    what: p(
      'A personal list of recent posts, either prepared for each reader in advance or put together on request.',
      'Uma lista pessoal de posts recentes, preparada com antecedência para cada leitor ou montada na hora do pedido.',
    ),
    why: p(
      'It is the clearest case of a choice that appears everywhere: do the work when data is written, or when it is read.',
      'É o caso mais claro de uma escolha que aparece em todo lugar: fazer o trabalho quando o dado é escrito ou quando é lido.',
    ),
    tradeoff: p(
      'Preparing feeds costs storage and a queue, and much of it is for people who never look. Building on request costs time on every visit. Large systems mix both.',
      'Preparar feeds custa armazenamento e uma fila, e boa parte é para gente que nunca olha. Montar na hora custa tempo em cada visita. Sistemas grandes misturam os dois.',
    ),
  },
  quiz,
});
