import { clamp, defineTopic, Flow, random, Rates } from '../engine.ts';
import { show } from '../format.ts';
import { p, same } from '../types.ts';
import { quiz } from './quiz.ts';

const PER_CONSUMER = 10;
const BURST = 300;
/** The queue has no real limit. This many messages fill the vessel on the board. */
const FULL = 500;

type Params = { rate: number; consumers: number; failures: number; retries: number };
type State = {
  time: number;
  random: () => number;
  arrivals: Flow;
  handled: Flow;
  queue: { at: number; tries: number }[];
  dead: number;
  rates: Rates<'done' | 'attempts'>;
};

/** Attempts needed per message, counting the retries of the ones that fail. */
function attemptsPerMessage({ failures, retries }: Params): number {
  let total = 0;
  for (let attempt = 0; attempt <= retries; attempt++) total += failures ** attempt;
  return total;
}

const oldestWait = ({ queue, time }: State): number => time - (queue[0]?.at ?? time);

export default defineTopic<Params, State>({
  id: 'queues',
  group: 'core',
  level: 1,
  minutes: 8,
  title: p('Queues', 'Filas'),
  tagline: p(
    'Let work wait in line. Then find out what a queue can absorb and what it only hides.',
    'Deixe o trabalho esperar na fila. Depois descubra o que uma fila absorve e o que ela só esconde.',
  ),
  intro: p(
    'Some work does not have to finish while the user waits, such as sending an email or resizing a photo. The producer puts a message in the queue and moves on. Consumers take messages out at their own pace. If one fails, it goes back to the line. After too many failures it goes to a separate place for a person to look at, the dead-letter queue.',
    'Alguns trabalhos não precisam terminar enquanto o usuário espera, como enviar um e-mail ou redimensionar uma foto. O produtor coloca uma mensagem na fila e segue a vida. Os consumidores retiram mensagens no próprio ritmo. Se uma falha, ela volta para a fila. Depois de falhar demais, vai para um lugar separado, para alguém olhar: a dead-letter queue.',
  ),
  legend: [
    { color: 'a', label: p('Message', 'Mensagem') },
    { color: 'b', label: p('Failed, trying again', 'Falhou, tentando de novo') },
    { color: 'bad', label: p('Given up', 'Desistiu') },
  ],
  defaults: { rate: 40, consumers: 6, failures: 0.05, retries: 3 },
  controls: [
    {
      kind: 'range',
      id: 'rate',
      label: p('Messages arriving', 'Mensagens chegando'),
      values: [5, 10, 20, 40, 60, 80, 100],
      unit: 'rate',
    },
    {
      kind: 'range',
      id: 'consumers',
      label: p('Consumers, 10/s each', 'Consumidores, 10/s cada'),
      values: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'failures',
      label: p('Attempts that fail', 'Tentativas que falham'),
      values: [0, 0.05, 0.1, 0.25, 0.5, 0.8],
      unit: 'percent',
    },
    {
      kind: 'range',
      id: 'retries',
      label: p('Retries before giving up', 'Novas tentativas antes de desistir'),
      values: [0, 1, 3, 5, 10],
      unit: 'count',
    },
  ],
  actions: [
    {
      label: () => p(`Send ${BURST} at once`, `Enviar ${BURST} de uma vez`),
      run(state) {
        for (let i = 0; i < BURST; i++) state.queue.push({ at: state.time, tries: 0 });
      },
    },
  ],
  init: () => ({
    time: 0,
    random: random(),
    arrivals: new Flow(),
    handled: new Flow(),
    queue: [],
    dead: 0,
    rates: new Rates({ done: 0, attempts: 0 }),
  }),
  step(state, params, dt, emit) {
    state.time += dt;
    for (let n = state.arrivals.take(params.rate * dt); n > 0; n--) {
      state.queue.push({ at: state.time, tries: 0 });
      emit({ path: ['producers', 'queue'], color: 'a', seconds: 0.9 });
    }
    const capacity = state.handled.take(params.consumers * PER_CONSUMER * dt);
    for (const message of state.queue.splice(0, capacity)) {
      state.rates.add('attempts');
      if (state.random() >= params.failures) {
        state.rates.add('done');
        emit({ path: ['queue', 'consumers', 'done'], color: 'a', seconds: 1.4 });
      } else if (message.tries < params.retries) {
        state.queue.push({ ...message, tries: message.tries + 1 });
        emit({ path: ['queue', 'consumers', 'queue'], color: 'b', seconds: 1.4 });
      } else {
        state.dead++;
        emit({ path: ['queue', 'consumers', 'dead'], color: 'bad', seconds: 1.4 });
      }
    }
    state.rates.step(dt);
  },
  metrics(state) {
    const oldest = oldestWait(state);
    return [
      {
        label: p('Waiting in the queue', 'Esperando na fila'),
        value: state.queue.length,
        unit: 'count',
      },
      {
        label: p('Next message has waited', 'A próxima já esperou'),
        value: oldest,
        unit: 'seconds',
        tone: oldest > 10 ? 'bad' : oldest > 3 ? 'warn' : 'good',
      },
      { label: p('Finished', 'Concluídas'), value: state.rates.last.done, unit: 'rate' },
      {
        label: p('In the dead-letter queue', 'Na dead-letter queue'),
        value: state.dead,
        unit: 'count',
        tone: state.dead > 0 ? 'warn' : undefined,
      },
    ];
  },
  working(state, params) {
    const attempts = params.rate * attemptsPerMessage(params);
    const capacity = params.consumers * PER_CONSUMER;
    const [arriving, needed, able] = [
      show(params.rate, 'rate'),
      show(attempts, 'rate'),
      show(capacity, 'rate'),
    ];
    const spare = capacity - attempts;
    const balance = p(
      `${arriving.en} arrive. With retries that is ${needed.en} of work, and the consumers can do ${able.en}.`,
      `Chegam ${arriving.pt}. Com as novas tentativas são ${needed.pt} de trabalho, e os consumidores fazem ${able.pt}.`,
    );
    if (spare <= 0) {
      return [
        balance,
        p(
          'The queue has no way to shrink. It grows for as long as this lasts.',
          'A fila não tem como diminuir. Ela cresce enquanto isso durar.',
        ),
      ];
    }
    if (state.queue.length < 20) return [balance];
    const left = show(state.queue.length / spare, 'seconds');
    return [
      balance,
      p(`At this pace the line is gone in ${left.en}.`, `Nesse ritmo a fila acaba em ${left.pt}.`),
    ];
  },
  chart: {
    label: p('Messages waiting', 'Mensagens esperando'),
    unit: 'count',
    series: [{ color: 'a', label: p('In the queue', 'Na fila') }],
    sample: ({ queue }) => [queue.length],
  },
  scene(state, params) {
    const waiting = show(state.queue.length);
    const consumers = show(params.consumers);
    const dead = show(state.dead);
    const capacity = params.consumers * PER_CONSUMER;
    return {
      nodes: [
        { id: 'producers', at: [0, 0.5], label: p('Producers', 'Produtores') },
        {
          id: 'queue',
          at: [0.34, 0.5],
          label: p('Queue', 'Fila'),
          load: state.queue.length / FULL,
          note: p(`${waiting.en} waiting`, `${waiting.pt} na fila`),
        },
        {
          id: 'consumers',
          at: [0.67, 0.5],
          label: p('Consumers', 'Consumidores'),
          down: params.consumers === 0,
          load: clamp(state.rates.last.attempts / Math.max(1, capacity), 0, 0.99),
          note: consumers,
        },
        { id: 'done', at: [1, 0], label: p('Done', 'Pronto') },
        { id: 'dead', at: [1, 1], label: same('Dead letters'), note: dead },
      ],
      links: [
        { from: 'producers', to: 'queue' },
        { from: 'queue', to: 'consumers', closed: params.consumers === 0 },
        { from: 'consumers', to: 'done' },
        { from: 'consumers', to: 'dead' },
      ],
    };
  },
  tryThis: [
    {
      uses: [0],
      text: p(
        'Press "Send 300 at once". The queue takes the burst, nobody is refused, and the line shrinks little by little.',
        'Aperte "Enviar 300 de uma vez". A fila absorve a rajada, ninguém é recusado, e a espera diminui aos poucos.',
      ),
    },
    {
      uses: ['consumers'],
      text: p(
        'Now drop to 4 consumers. They can do 40/s and 40/s arrive, but the retries are extra work, so the line grows forever.',
        'Agora baixe para 4 consumidores. Eles fazem 40/s e chegam 40/s, mas as novas tentativas são trabalho extra, então a fila cresce sem parar.',
      ),
    },
    {
      uses: ['failures', 'retries'],
      text: p(
        'Set failures to 50% with 10 retries. Almost nothing is lost, but the work doubles.',
        'Coloque as falhas em 50% com 10 novas tentativas. Quase nada se perde, mas o trabalho dobra.',
      ),
    },
    {
      uses: ['retries'],
      text: p(
        'Keep 50% failures and set retries to 0. The work is light again, and half of the messages end up in the dead-letter queue.',
        'Mantenha 50% de falhas e coloque 0 novas tentativas. O trabalho volta a ser leve, e metade das mensagens acaba na dead-letter queue.',
      ),
    },
  ],
  summary: {
    what: p(
      'A waiting line between the part that creates work and the part that does it.',
      'Uma linha de espera entre a parte que cria o trabalho e a parte que o executa.',
    ),
    why: p(
      'Users get an answer right away, bursts are absorbed, and a consumer can stop for a while without losing anything.',
      'Os usuários recebem a resposta na hora, rajadas são absorvidas, e um consumidor pode parar por um tempo sem perder nada.',
    ),
    tradeoff: p(
      'Work finishes later, and may run twice, so consumers must cope with repeats. A queue hides overload but does not solve it. Watch how long messages wait.',
      'O trabalho termina depois, e pode rodar duas vezes, então os consumidores precisam lidar com repetições. A fila esconde a sobrecarga, mas não resolve. Observe quanto tempo as mensagens esperam.',
    ),
  },
  quiz,
});
