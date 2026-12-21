import { defineTopic } from '../engine.ts';
import { show } from '../format.ts';
import { p, same, type Color, type Phrase, type Timeline } from '../types.ts';
import { quiz } from './quiz.ts';

const DNS_MS = 20;
const SERVER_MS = 20;
/** Time to download one 30 KB file over a 50 Mbit/s line. */
const TRANSFER_MS = 4.8;
/** Browsers open at most six HTTP/1.1 connections to the same site. */
const H1_CONNECTIONS = 6;
/** Slow motion: how many milliseconds of the page load are played per second. */
const PLAYED_PER_SECOND = 100;
const LONGEST_REPLAY = 12;
const REST_SECONDS = 2;

type Params = {
  rtt: number;
  protocol: 'h1' | 'h2' | 'h3';
  files: number;
  open: boolean;
};
type Bar = { start: number; end: number; color: Color };
type Row = { label: Phrase; bars: Bar[]; to: 'dns' | 'server' };
type Load = { rows: Row[]; end: number; firstByte: number; trips: number; connections: number };
type State = { now: number; load: Load };

/** Works out the whole page load. Everything else only plays it back. */
function plan({ rtt, protocol, files, open }: Params): Load {
  const rows: Row[] = [];
  let time = 0;
  let trips = 0;
  const wait = (label: Phrase, ms: number, color: Color, to: Row['to'] = 'server') => {
    rows.push({ label, bars: [{ start: time, end: time + ms, color }], to });
    time += ms;
    trips++;
  };

  if (!open) {
    wait(same('DNS'), DNS_MS, 'c', 'dns');
    if (protocol === 'h3') wait(same('QUIC + TLS'), rtt, 'c');
    else {
      wait(same('TCP'), rtt, 'c');
      wait(same('TLS'), rtt, 'c');
    }
  }
  const request = rtt + SERVER_MS;
  const firstByte = time + request;
  wait(p('Page (HTML)', 'Página (HTML)'), request + TRANSFER_MS, 'a');

  if (protocol !== 'h1') {
    wait(p('All files', 'Todos os arquivos'), request + TRANSFER_MS * files, 'b');
    return { rows, end: time, firstByte, trips, connections: open ? 0 : 1 };
  }

  // The first connection is open already. The others need their own TCP and TLS.
  const count = Math.min(H1_CONNECTIONS, files);
  const each = request + TRANSFER_MS * count;
  const connections = Array.from({ length: count }, (_, i): Row => {
    const setup = { start: time, end: time + 2 * rtt, color: 'c' as const };
    return {
      label: p(`Connection ${i + 1}`, `Conexão ${i + 1}`),
      bars: i === 0 ? [] : [setup],
      to: 'server',
    };
  });
  const freeAt = ({ bars }: Row) => bars.at(-1)?.end ?? time;
  for (let file = 0; file < files; file++) {
    const next = connections.reduce((best, row) => (freeAt(row) < freeAt(best) ? row : best));
    const start = freeAt(next);
    next.bars.push({ start, end: start + each, color: 'b' });
  }
  const used = connections.filter(({ bars }) => bars.some(({ color }) => color === 'b'));
  return {
    rows: [...rows, ...used],
    end: Math.max(...used.map(freeAt)),
    firstByte,
    trips:
      trips + Math.max(...used.map(({ bars }) => bars.length + (bars[0]?.color === 'c' ? 1 : 0))),
    connections: used.length - (open ? 1 : 0),
  };
}

const playSpeed = (load: Load): number => Math.max(PLAYED_PER_SECOND, load.end / LONGEST_REPLAY);

export default defineTopic<Params, State>({
  id: 'networking',
  group: 'core',
  level: 1,
  minutes: 8,
  title: p('Networking', 'Redes'),
  tagline: p(
    'Load one web page in slow motion and count how often the browser waits for the other side of the world.',
    'Carregue uma página em câmera lenta e conte quantas vezes o navegador espera pelo outro lado do mundo.',
  ),
  intro: p(
    'Before a page appears, the browser asks for an address (DNS), opens a connection (TCP) and agrees on encryption (TLS). Only then can it ask for the page (HTTP). Each step is a question and an answer that cross the network. That time is the round trip, and distance decides how long it takes.',
    'Antes de a página aparecer, o navegador pede um endereço (DNS), abre uma conexão (TCP) e combina a criptografia (TLS). Só então ele pode pedir a página (HTTP). Cada etapa é uma pergunta e uma resposta que atravessam a rede. Esse tempo é o round trip (ida e volta), e a distância decide quanto ele dura.',
  ),
  legend: [
    { color: 'c', label: p('Opening connections', 'Abrindo conexões') },
    { color: 'a', label: p('Page', 'Página') },
    { color: 'b', label: p('Images, styles and scripts', 'Imagens, estilos e scripts') },
  ],
  defaults: { rtt: 50, protocol: 'h2', files: 30, open: false },
  controls: [
    {
      kind: 'range',
      id: 'rtt',
      label: p('Round trip to the server', 'Ida e volta até o servidor'),
      values: [5, 20, 50, 100, 200, 300],
      unit: 'ms',
    },
    {
      kind: 'range',
      id: 'files',
      label: p('Files on the page', 'Arquivos na página'),
      values: [1, 6, 12, 30, 60, 100],
      unit: 'count',
    },
    {
      kind: 'choice',
      id: 'protocol',
      label: p('Protocol', 'Protocolo'),
      options: [
        { value: 'h1', label: p('HTTP/1.1, up to 6 connections', 'HTTP/1.1, até 6 conexões') },
        { value: 'h2', label: p('HTTP/2, one shared connection', 'HTTP/2, uma conexão só') },
        { value: 'h3', label: p('HTTP/3, faster to open', 'HTTP/3, abre mais rápido') },
      ],
    },
    {
      kind: 'switch',
      id: 'open',
      label: p('Connection is already open', 'Conexão já está aberta'),
    },
  ],
  init: (params) => ({ now: 0, load: plan(params) }),
  changed(state, params) {
    state.load = plan(params);
    state.now = 0;
  },
  step(state, _, dt, emit) {
    const { load } = state;
    const speed = playSpeed(load);
    const before = state.now;
    state.now += dt * speed;
    for (const { bars, to } of load.rows) {
      for (const { start, end, color } of bars) {
        if (start < before || start >= state.now) continue;
        emit({ path: ['browser', to, 'browser'], color, seconds: (end - start) / speed });
      }
    }
    if (state.now > load.end + REST_SECONDS * speed) state.now = 0;
  },
  metrics({ load }) {
    return [
      {
        label: p('Page ready in', 'Página pronta em'),
        value: load.end,
        unit: 'ms',
        tone: load.end > 3000 ? 'bad' : load.end > 1000 ? 'warn' : 'good',
      },
      { label: p('First byte in', 'Primeiro byte em'), value: load.firstByte, unit: 'ms' },
      {
        label: p('Waits, one after another', 'Esperas, uma após a outra'),
        value: load.trips,
        unit: 'count',
      },
      {
        label: p('Connections opened', 'Conexões abertas'),
        value: load.connections,
        unit: 'count',
      },
    ];
  },
  working({ load }, params) {
    const setup = load.firstByte - params.rtt - SERVER_MS;
    const [opening, total] = [show(setup, 'ms'), show(load.end, 'ms')];
    return setup === 0
      ? [
          p(
            'The connection is open, so the first thing the browser sends is the request for the page.',
            'A conexão está aberta, então a primeira coisa que o navegador envia é o pedido da página.',
          ),
        ]
      : [
          p(
            `${opening.en} of the ${total.en} went by before the browser could even ask for the page.`,
            `${opening.pt} dos ${total.pt} se passaram antes de o navegador poder sequer pedir a página.`,
          ),
        ];
  },
  scene({ load, now }) {
    const extra: Timeline = {
      kind: 'timeline',
      label: p('Page load, in slow motion', 'Carregamento da página, em câmera lenta'),
      rows: load.rows,
      end: load.end,
      now,
    };
    return {
      nodes: [
        { id: 'browser', at: [0, 0.5], label: p('Browser', 'Navegador') },
        { id: 'dns', at: [1, 0], label: p('DNS server', 'Servidor DNS') },
        { id: 'server', at: [1, 1], label: p('Web server', 'Servidor web') },
      ],
      links: [
        { from: 'browser', to: 'dns' },
        { from: 'browser', to: 'server' },
      ],
      extra,
    };
  },
  tryThis: [
    {
      uses: ['rtt'],
      text: p(
        'Raise the round trip from 5 to 300 ms. The files are the same size, but the page takes several times longer. Nearly all of it is waiting.',
        'Suba a ida e volta de 5 para 300 ms. Os arquivos têm o mesmo tamanho, mas a página demora várias vezes mais. Quase tudo é espera.',
      ),
    },
    {
      uses: ['rtt', 'files', 'protocol'],
      text: p(
        'At 200 ms with 60 files, compare HTTP/1.1 with HTTP/2. The older one asks for a few files at a time and waits for each group.',
        'Com 200 ms e 60 arquivos, compare HTTP/1.1 com HTTP/2. O mais antigo pede poucos arquivos por vez e espera cada grupo.',
      ),
    },
    {
      uses: ['protocol'],
      text: p(
        'Switch to HTTP/3 and look at the purple bars. TCP and TLS become a single step, which saves one round trip.',
        'Mude para HTTP/3 e olhe as barras roxas. TCP e TLS viram um passo só, o que economiza uma ida e volta.',
      ),
    },
    {
      uses: ['open'],
      text: p(
        'Turn on "Connection is already open". The purple bars disappear, which is why connections are kept open and reused.',
        'Ligue "Conexão já está aberta". As barras roxas somem, e é por isso que conexões são mantidas abertas e reaproveitadas.',
      ),
    },
  ],
  summary: {
    what: p(
      'The steps between typing an address and seeing a page: find the server, connect, encrypt, ask, download.',
      'Os passos entre digitar um endereço e ver a página: achar o servidor, conectar, criptografar, pedir, baixar.',
    ),
    why: p(
      'For most pages, waiting for round trips costs more than downloading. Fewer trips or shorter ones make everything faster.',
      'Na maioria das páginas, esperar idas e voltas custa mais que baixar. Menos viagens, ou viagens mais curtas, deixam tudo mais rápido.',
    ),
    tradeoff: p(
      'Being closer to users means servers in more places. Keeping connections open uses memory on both sides.',
      'Ficar mais perto dos usuários significa servidores em mais lugares. Manter conexões abertas usa memória dos dois lados.',
    ),
  },
  quiz,
});
