import { defineTopic, Flow, random, Rates, Timings } from '../engine.ts';
import { p, same } from '../types.ts';
import { quiz } from './quiz.ts';

const WRITES = 4;
const READS = 20;
/** A write that cannot reach enough copies in this many times the usual delay has failed. */
const GIVE_UP = 3;

type Params = { copies: number; w: number; r: number; delay: number };
type Replica = {
  up: boolean;
  version: number;
  /** Updates still on their way to this copy. */
  coming: { version: number; at: number }[];
};
type State = {
  time: number;
  random: () => number;
  writes: Flow;
  reads: Flow;
  replicas: Replica[];
  version: number;
  /** The newest version the app was told is saved. */
  confirmed: number;
  /** Writes that do not have enough copies yet. */
  open: { version: number; since: number }[];
  rates: Rates<'reads' | 'stale' | 'refused'>;
  writeTimes: Timings;
  readTimes: Timings;
};

const newReplica = (version = 0): Replica => ({ up: true, version, coming: [] });
const alive = (state: State): number[] =>
  [...state.replicas.keys()].filter((index) => state.replicas[index]?.up);

export default defineTopic<Params, State>({
  id: 'replication',
  group: 'core',
  level: 3,
  minutes: 12,
  title: p('Replication', 'Replicação'),
  tagline: p(
    'Keep several copies of the same data, and choose how many must agree before you believe an answer.',
    'Mantenha várias cópias dos mesmos dados e escolha quantas precisam concordar antes de acreditar em uma resposta.',
  ),
  intro: p(
    'Copies protect data when a machine dies. The difficulty is that an update does not reach every copy at the same moment. Here you pick three numbers. N is how many copies exist. W is how many must confirm a write. R is how many are asked in a read, and the newest answer wins. This is called a quorum.',
    'Cópias protegem os dados quando uma máquina morre. O difícil é que uma atualização não chega a todas as cópias no mesmo instante. Aqui você escolhe três números. N é quantas cópias existem. W é quantas precisam confirmar uma escrita. R é quantas são consultadas em uma leitura, e a resposta mais nova vence. Isso se chama quórum.',
  ),
  legend: [
    { color: 'a', label: p('Write', 'Escrita') },
    { color: 'c', label: p('Read', 'Leitura') },
    { color: 'b', label: p('Read an old value', 'Leu um valor antigo') },
    { color: 'bad', label: p('Refused', 'Recusada') },
  ],
  defaults: { copies: 3, w: 2, r: 2, delay: 500 },
  controls: [
    {
      kind: 'range',
      id: 'copies',
      label: p('Copies (N)', 'Cópias (N)'),
      values: [1, 2, 3, 4, 5],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'w',
      label: p('Must confirm a write (W)', 'Confirmam a escrita (W)'),
      values: [1, 2, 3, 4, 5],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'r',
      label: p('Asked in a read (R)', 'Consultadas na leitura (R)'),
      values: [1, 2, 3, 4, 5],
      unit: 'count',
    },
    {
      kind: 'range',
      id: 'delay',
      label: p('Time for an update to arrive', 'Tempo para a atualização chegar'),
      values: [50, 200, 500, 1000, 3000],
      unit: 'ms',
    },
  ],
  actions: [
    {
      label: () => p('Crash a copy', 'Derrubar uma cópia'),
      run(state) {
        const victim = state.replicas[alive(state).at(-1) ?? -1];
        if (!victim) return;
        victim.up = false;
        victim.coming = [];
      },
    },
    {
      label: () => p('Bring all back', 'Religar todas'),
      run(state) {
        for (const replica of state.replicas) {
          if (replica.up) continue;
          replica.up = true;
          // It asks the others for what it missed, which takes a moment.
          replica.coming.push({ version: state.version, at: state.time + 1 });
        }
      },
    },
  ],
  init: ({ copies }) => ({
    time: 0,
    random: random(),
    writes: new Flow(),
    reads: new Flow(),
    replicas: Array.from({ length: copies }, () => newReplica()),
    version: 0,
    confirmed: 0,
    open: [],
    rates: new Rates({ reads: 0, stale: 0, refused: 0 }),
    writeTimes: new Timings(),
    readTimes: new Timings(),
  }),
  changed(state, params) {
    params.w = Math.min(params.w, params.copies);
    params.r = Math.min(params.r, params.copies);
    // New copies start complete. Removing one hands its newest version to the ones that stay.
    while (state.replicas.length < params.copies) state.replicas.push(newReplica(state.version));
    for (const gone of state.replicas.splice(params.copies)) {
      for (const replica of state.replicas) {
        replica.version = Math.max(replica.version, gone.version);
      }
    }
    // A write confirmed under the old numbers may sit on too few copies for the new ones.
    for (const replica of state.replicas) {
      replica.version = Math.max(replica.version, state.confirmed);
    }
  },
  step(state, params, dt, emit) {
    state.time += dt;
    for (const replica of state.replicas) {
      const arrived = replica.coming.filter(({ at }) => at <= state.time);
      if (arrived.length === 0) continue;
      replica.version = Math.max(replica.version, ...arrived.map(({ version }) => version));
      replica.coming = replica.coming.filter(({ at }) => at > state.time);
    }

    for (let n = state.writes.take(WRITES * dt); n > 0; n--) {
      const targets = alive(state);
      if (targets.length < params.w) {
        state.rates.add('refused');
        emit({ path: ['app', 'coordinator'], color: 'bad', seconds: 0.7 });
        continue;
      }
      state.version++;
      state.open.push({ version: state.version, since: state.time });
      for (const index of targets) {
        const delay = (params.delay / 1000) * (0.2 + 1.6 * state.random());
        state.replicas[index]?.coming.push({ version: state.version, at: state.time + delay });
        emit({
          path: ['app', 'coordinator', `copy${index + 1}`],
          color: 'a',
          seconds: Math.max(0.6, delay),
        });
      }
    }

    // A copy that has version 9 also has everything before it, so it confirms older writes too.
    state.open = state.open.filter(({ version, since }) => {
      const copies = state.replicas.filter((replica) => replica.version >= version).length;
      const waited = state.time - since;
      if (copies >= params.w) {
        state.confirmed = Math.max(state.confirmed, version);
        state.writeTimes.add(waited * 1000);
        return false;
      }
      if (waited < (GIVE_UP * params.delay) / 1000 + 1) return true;
      state.rates.add('refused');
      return false;
    });

    for (let n = state.reads.take(READS * dt); n > 0; n--) {
      const targets = alive(state);
      if (targets.length < params.r) {
        state.rates.add('refused');
        emit({ path: ['app', 'coordinator'], color: 'bad', seconds: 0.7 });
        continue;
      }
      const asked = targets
        .map((index) => ({ index, order: state.random() }))
        .toSorted((a, b) => a.order - b.order)
        .slice(0, params.r)
        .map(({ index }) => index);
      const versionOf = (index: number) => state.replicas[index]?.version ?? 0;
      const newest = asked.reduce((a, b) => (versionOf(b) > versionOf(a) ? b : a));
      const stale = versionOf(newest) < state.confirmed;
      state.rates.add('reads');
      if (stale) state.rates.add('stale');
      // The read is as slow as the slowest copy it has to wait for.
      state.readTimes.add(Math.max(...asked.map(() => 4 + 40 * state.random() ** 3)));
      emit({
        path: [`copy${newest + 1}`, 'coordinator', 'app'],
        color: stale ? 'b' : 'c',
        seconds: 1.1,
      });
    }
    state.rates.step(dt);
    state.writeTimes.step(dt);
    state.readTimes.step(dt);
  },
  metrics({ rates, writeTimes, readTimes }) {
    const stale = rates.last.stale / Math.max(1, rates.last.reads);
    return [
      {
        label: p('Reads of an old value', 'Leituras de valor antigo'),
        value: stale,
        unit: 'percent',
        tone: stale > 0 ? 'bad' : 'good',
      },
      {
        label: p('Refused', 'Recusadas'),
        value: rates.last.refused,
        unit: 'rate',
        tone: rates.last.refused > 0 ? 'bad' : undefined,
      },
      { label: p('Wait to write', 'Espera para gravar'), value: writeTimes.mean, unit: 'ms' },
      { label: p('Wait to read', 'Espera para ler'), value: readTimes.mean, unit: 'ms' },
    ];
  },
  working(state, { copies, w, r }) {
    const sum = `W + R = ${w} + ${r} = ${w + r}`;
    const down = copies - alive(state).length;
    const quorum =
      w + r > copies
        ? p(
            `${sum}, more than N = ${copies}. Every read asks at least one copy that has the latest confirmed write.`,
            `${sum}, mais que N = ${copies}. Toda leitura consulta ao menos uma cópia que tem a última escrita confirmada.`,
          )
        : p(
            `${sum}, not more than N = ${copies}. A read can ask only copies that have not received the latest write yet.`,
            `${sum}, não passa de N = ${copies}. Uma leitura pode consultar só cópias que ainda não receberam a última escrita.`,
          );
    const spare = copies - Math.max(w, r) - down;
    const failures =
      spare > 0
        ? p(
            `You can lose ${spare} more and keep working.`,
            `Dá para perder mais ${spare} e continuar funcionando.`,
          )
        : spare === 0
          ? p(
              'Lose one more and requests will be refused.',
              'Se cair mais uma, haverá requisições recusadas.',
            )
          : p(
              'Too few copies are left for the numbers you chose, so requests are refused.',
              'Restam poucas cópias para os números que você escolheu, então há requisições recusadas.',
            );
    return [quorum, failures];
  },
  chart: {
    label: p('Problems per second', 'Problemas por segundo'),
    unit: 'rate',
    series: [
      { color: 'b', label: p('Read an old value', 'Leu um valor antigo') },
      { color: 'bad', label: p('Refused', 'Recusadas') },
    ],
    sample: ({ rates }) => [rates.last.stale, rates.last.refused],
  },
  scene({ replicas, confirmed }) {
    return {
      nodes: [
        { id: 'app', at: [0, 0.5], label: same('App') },
        { id: 'coordinator', at: [0.45, 0.5], label: p('Coordinator', 'Coordenador') },
        ...replicas.map(({ up, version }, i) => {
          const behind = confirmed - version;
          return {
            id: `copy${i + 1}`,
            at: [1, replicas.length === 1 ? 0.5 : i / (replicas.length - 1)] as [number, number],
            label: p(`Copy ${i + 1}`, `Cópia ${i + 1}`),
            short: String(i + 1),
            down: !up,
            note: !up
              ? p('down', 'fora do ar')
              : behind > 0
                ? p(`${behind} behind`, `${behind} atrás`)
                : p('up to date', 'em dia'),
          };
        }),
      ],
      links: [
        { from: 'app', to: 'coordinator' },
        ...replicas.map(({ up }, i) => ({
          from: 'coordinator',
          to: `copy${i + 1}`,
          closed: !up,
        })),
      ],
    };
  },
  tryThis: [
    {
      uses: ['w', 'r'],
      text: p(
        'Set W and R to 1. Everything gets faster, and some reads return an old value.',
        'Coloque W e R em 1. Tudo fica mais rápido, e algumas leituras devolvem um valor antigo.',
      ),
    },
    {
      uses: ['delay'],
      text: p(
        'Now raise the arrival time to 3 seconds. Copies fall further behind, and old values become common.',
        'Agora suba o tempo de chegada para 3 segundos. As cópias ficam mais atrasadas, e valores antigos viram rotina.',
      ),
    },
    {
      uses: ['w', 'r', 0, 1],
      text: p(
        'Go back to W = 2 and R = 2 and crash a copy. Nothing is refused. Crash a second one, and everything is.',
        'Volte para W = 2 e R = 2 e derrube uma cópia. Nada é recusado. Derrube a segunda, e tudo passa a ser.',
      ),
    },
    {
      uses: ['w', 'r', 0, 1],
      text: p(
        'Set W to 3 and R to 1. Reads are fast and always fresh, but a single crash stops every write.',
        'Coloque W em 3 e R em 1. As leituras são rápidas e sempre atuais, mas uma única queda para todas as escritas.',
      ),
    },
  ],
  summary: {
    what: p(
      'Keeping the same data on several machines, with a rule for how many must take part in each read and write.',
      'Manter os mesmos dados em várias máquinas, com uma regra de quantas participam de cada leitura e escrita.',
    ),
    why: p(
      'Data survives a broken machine, and reads can be shared between copies.',
      'Os dados sobrevivem a uma máquina quebrada, e as leituras podem ser divididas entre as cópias.',
    ),
    tradeoff: p(
      'Asking more copies gives fresher data but takes longer and stops working sooner when machines fail. W + R > N is the line between the two.',
      'Consultar mais cópias dá dados mais atuais, mas demora mais e para de funcionar antes quando máquinas falham. W + R > N é a linha entre os dois.',
    ),
  },
  quiz,
});
