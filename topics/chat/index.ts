import { defineTopic, Flow, random } from '../engine.ts';
import { show } from '../format.ts';
import { p } from '../types.ts';
import { quiz } from './quiz.ts';

const CONNECTIONS = 100_000;
/** New connections a server can open per second. Encryption makes them expensive. */
const HANDSHAKES = 5000;
/** Above this many times its handshake limit, a server is too busy to keep the people it has. */
const DROPS_ABOVE = 3;
const DROP_SHARE = 0.02;
/** A stored message waits this long on average until its reader is back, in seconds. */
const RETURN_SECONDS = 30;
const DOTS = 30;

type Params = {
  users: number;
  servers: number;
  perMinute: number;
  offline: number;
  spread: boolean;
};
type State = {
  servers: { up: boolean; people: number }[];
  /** People whose connection broke and who are trying to get back in. */
  waiting: number;
  attempts: number;
  sent: number;
  stored: number;
  dots: Flow;
  random: () => number;
};

const connected = ({ servers }: State): number =>
  servers.reduce((sum, { people }) => sum + people, 0);
const handshakeLimit = ({ servers }: State): number =>
  servers.filter(({ up }) => up).length * HANDSHAKES;

export default defineTopic<Params, State>({
  id: 'chat',
  group: 'example',
  level: 2,
  minutes: 10,
  title: p('A chat app', 'Um app de chat'),
  tagline: p(
    'Keep hundreds of thousands of connections open, crash a server, and watch everybody come back at once.',
    'Mantenha centenas de milhares de conexões abertas, derrube um servidor e veja todo mundo voltar de uma vez.',
  ),
  intro: p(
    'A web page asks and the server answers. In a chat, the server has to speak first, when somebody writes to you. So every phone keeps a connection open all day, usually a WebSocket. Messages for people who are offline wait in storage until they return. The hard part is not the messages. It is holding all those connections, and losing many of them together.',
    'Uma página pergunta e o servidor responde. Em um chat, o servidor precisa falar primeiro, quando alguém escreve para você. Por isso cada celular mantém uma conexão aberta o dia todo, normalmente um WebSocket. Mensagens para quem está offline esperam guardadas até a pessoa voltar. O difícil não são as mensagens. É segurar todas essas conexões, e perder muitas de uma vez.',
  ),
  legend: [
    { color: 'a', label: p('Delivered', 'Entregue') },
    { color: 'b', label: p('Stored for later', 'Guardada para depois') },
    { color: 'c', label: p('Reconnecting', 'Reconectando') },
    { color: 'bad', label: p('Connection refused', 'Conexão recusada') },
  ],
  defaults: { users: 200_000, servers: 4, perMinute: 2, offline: 0.3, spread: false },
  controls: [
    {
      kind: 'range',
      id: 'users',
      label: p('People online', 'Pessoas online'),
      values: [50_000, 100_000, 200_000, 300_000, 400_000, 600_000],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'servers',
      label: p('Connection servers', 'Servidores de conexão'),
      values: [2, 3, 4, 5, 6, 8],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'perMinute',
      label: p('Messages per person per minute', 'Mensagens por pessoa por minuto'),
      values: [1, 2, 5, 10],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'offline',
      label: p('Sent to somebody offline', 'Enviadas a alguém offline'),
      values: [0, 0.1, 0.3, 0.5, 0.8],
      unit: 'percent',
    },
    {
      kind: 'switch',
      id: 'spread',
      label: p(
        'Phones wait a random time to reconnect',
        'Celulares esperam um tempo aleatório para reconectar',
      ),
    },
  ],
  actions: [
    {
      label: () => p('Crash the fullest server', 'Derrubar o servidor mais cheio'),
      run(state) {
        const up = state.servers.filter((server) => server.up);
        const [first] = up;
        if (!first) return;
        const fullest = up.reduce((a, b) => (b.people > a.people ? b : a), first);
        fullest.up = false;
        state.waiting += fullest.people;
        fullest.people = 0;
      },
    },
    {
      label: () => p('Bring all back', 'Religar todos'),
      run(state) {
        for (const server of state.servers) server.up = true;
      },
    },
  ],
  init: ({ users, servers }) => ({
    servers: Array.from({ length: servers }, () => ({ up: true, people: users / servers })),
    waiting: 0,
    attempts: 0,
    sent: 0,
    stored: 0,
    dots: new Flow(),
    random: random(),
  }),
  changed(state, params) {
    while (state.servers.length < params.servers) state.servers.push({ up: true, people: 0 });
    for (const { people } of state.servers.splice(params.servers)) state.waiting += people;
    // People arrive by connecting, and leave from every server alike.
    const known = connected(state) + state.waiting;
    if (known < params.users) state.waiting += params.users - known;
    else {
      const stay = params.users / known;
      state.waiting *= stay;
      for (const server of state.servers) server.people *= stay;
    }
  },
  step(state, params, dt, emit) {
    const up = state.servers.filter((server) => server.up);
    const limit = handshakeLimit(state);

    // Without a random wait, everybody tries again every second. With it, phones back off until
    // the servers can follow.
    state.attempts = params.spread ? Math.min(state.waiting, limit * 0.8) : state.waiting;
    const pressure = limit > 0 ? state.attempts / limit : 0;
    // Half-finished handshakes are wasted work, so the more there are, the fewer succeed.
    const admitted = Math.min(
      state.waiting,
      (pressure > 1 ? limit / pressure : state.attempts) * dt,
    );
    const room = up.map(({ people }) => Math.max(0, CONNECTIONS - people));
    const allRoom = room.reduce((sum, free) => sum + free, 0);
    const entering = Math.min(admitted, allRoom);
    for (const [i, server] of up.entries()) {
      if (allRoom > 0) server.people += entering * ((room[i] ?? 0) / allRoom);
    }
    state.waiting -= entering;

    if (pressure > DROPS_ABOVE) {
      for (const server of up) {
        const dropped = server.people * DROP_SHARE * dt;
        server.people -= dropped;
        state.waiting += dropped;
      }
    }

    const online = connected(state) / params.users;
    state.sent = (connected(state) * params.perMinute) / 60;
    const reachable = (1 - params.offline) * online;
    state.stored += (state.sent * (1 - reachable) - state.stored / RETURN_SECONDS) * dt;

    const pickServer = () => {
      const index = Math.floor(state.random() * state.servers.length);
      return state.servers[index]?.up ? `server${index + 1}` : undefined;
    };
    for (let n = state.dots.take(DOTS * dt); n > 0; n--) {
      const server = pickServer();
      if (!server) continue;
      if (state.random() < state.waiting / params.users) {
        const refused = state.random() > 1 / Math.max(1, pressure);
        const color = refused ? 'bad' : 'c';
        emit({ path: ['people', server], color, seconds: 0.9 });
      } else {
        const delivered = state.random() < reachable;
        emit({
          path: ['people', server, delivered ? 'readers' : 'store'],
          color: delivered ? 'a' : 'b',
          seconds: 1.5,
        });
      }
    }
  },
  metrics(state, params) {
    const online = Math.min(1, connected(state) / params.users);
    const limit = handshakeLimit(state);
    return [
      {
        label: p('Connected', 'Conectadas'),
        value: online,
        unit: 'percent',
        tone: online < 0.9 ? 'bad' : online < 0.99 ? 'warn' : 'good',
      },
      {
        label: p('Trying to connect', 'Tentando conectar'),
        value: state.attempts,
        unit: 'rate',
        tone: state.attempts > limit ? 'bad' : undefined,
      },
      { label: p('Messages sent', 'Mensagens enviadas'), value: state.sent, unit: 'rate' },
      {
        label: p('Stored for later', 'Guardadas para depois'),
        value: state.stored,
        unit: 'count',
      },
    ];
  },
  working(state, params) {
    const up = state.servers.filter((server) => server.up).length;
    const [people, room] = [show(params.users), show(up * CONNECTIONS)];
    const fits = p(
      `The running servers have room for ${room.en} connections, and ${people.en} people want one.`,
      `Os servidores ligados têm espaço para ${room.pt} conexões, e ${people.pt} pessoas querem uma.`,
    );
    const spare = (up - 1) * CONNECTIONS >= params.users;
    return [
      fits,
      spare
        ? p(
            'If one more server crashes, the others can still take everybody.',
            'Se mais um servidor cair, os outros ainda conseguem receber todo mundo.',
          )
        : p(
            'If one more server crashes, the others do not have room for everybody.',
            'Se mais um servidor cair, os outros não têm espaço para todo mundo.',
          ),
    ];
  },
  chart: {
    label: p('Attempts to connect', 'Tentativas de conexão'),
    unit: 'rate',
    series: [{ color: 'c', label: p('Attempts', 'Tentativas') }],
    limit: {
      label: p('What the servers can open', 'O que os servidores conseguem abrir'),
      value: handshakeLimit,
    },
    sample: ({ attempts }) => [attempts],
  },
  scene({ servers, stored }) {
    return {
      nodes: [
        { id: 'people', at: [0, 0.5], label: p('Senders', 'Quem envia') },
        ...servers.map(({ up, people }, i) => ({
          id: `server${i + 1}`,
          at: [0.5, i / (servers.length - 1)] as [number, number],
          label: p(`Server ${i + 1}`, `Servidor ${i + 1}`),
          short: `S${i + 1}`,
          load: people / CONNECTIONS,
          down: !up,
          note: up ? undefined : p('down', 'fora do ar'),
        })),
        { id: 'readers', at: [1, 0.25], label: p('Readers', 'Quem recebe') },
        {
          id: 'store',
          at: [1, 0.75],
          label: p('Message store', 'Armazenamento'),
          note: show(stored),
        },
      ],
      links: servers.flatMap(({ up }, i) => [
        { from: 'people', to: `server${i + 1}`, closed: !up },
        { from: `server${i + 1}`, to: 'readers', closed: !up },
        { from: `server${i + 1}`, to: 'store', closed: !up },
      ]),
    };
  },
  tryThis: [
    {
      uses: [0],
      text: p(
        'Press "Crash the fullest server". A quarter of the people try to reconnect every second, and the servers left cannot open connections that fast.',
        'Aperte "Derrubar o servidor mais cheio". Um quarto das pessoas tenta reconectar a cada segundo, e os servidores que restam não abrem conexões nessa velocidade.',
      ),
    },
    {
      uses: ['spread', 0],
      text: p(
        'Press Reset, turn on the random wait and crash a server again. Nobody is refused, and everybody is back much sooner.',
        'Aperte Reiniciar, ligue a espera aleatória e derrube um servidor de novo. Ninguém é recusado, e todo mundo volta bem mais cedo.',
      ),
    },
    {
      uses: [1],
      text: p(
        'Bring the crashed server back and look at its level. It stays empty, because open connections do not move by themselves.',
        'Religue o servidor que caiu e olhe o nível dele. Ele continua vazio, porque conexões abertas não mudam de lugar sozinhas.',
      ),
    },
    {
      uses: ['users', 'spread'],
      text: p(
        'Press Reset and go to 300,000 people. So many connect at once that the servers never catch up, although there is room. Turn on the random wait to end it.',
        'Aperte Reiniciar e vá para 300.000 pessoas. Tanta gente conecta de uma vez que os servidores nunca alcançam, mesmo com espaço. Ligue a espera aleatória para resolver.',
      ),
    },
  ],
  summary: {
    what: p(
      'Servers that hold one open connection per person, and a store for messages that cannot be delivered yet.',
      'Servidores que seguram uma conexão aberta por pessoa, e um lugar para mensagens que ainda não podem ser entregues.',
    ),
    why: p(
      'With an open connection a message arrives the moment it is sent, without every phone asking "anything new?" all the time.',
      'Com a conexão aberta a mensagem chega no instante em que é enviada, sem cada celular perguntar "alguma novidade?" o tempo todo.',
    ),
    tradeoff: p(
      'Each server remembers who is connected to it, so you cannot treat servers as all alike. You need to know which one holds each person, keep spare room, and spread out reconnections.',
      'Cada servidor lembra quem está conectado a ele, então eles não são todos iguais. É preciso saber qual segura cada pessoa, manter espaço de sobra e espalhar as reconexões.',
    ),
  },
  quiz,
});
