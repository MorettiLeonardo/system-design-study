import { p, type Roadmap } from '../types.ts';
import { ai } from './ai.ts';
import { algorithms } from './algorithms.ts';
import { design } from './design.ts';
import { distributed } from './distributed.ts';
import { fundamentals } from './fundamentals.ts';
import { node } from './node.ts';
import { services } from './services.ts';

const backend: Roadmap = {
  id: 'backend-roadmap',
  title: p('TypeScript backend', 'Backend com TypeScript'),
  tagline: p(
    'From how a computer runs a program to designing systems for millions of people.',
    'De como um computador executa um programa até desenhar sistemas para milhões de pessoas.',
  ),
  intro: p(
    'Twenty-four steps in six areas, with TypeScript and Node.js as the tools. At three hours a day, five days a week, each step takes about a week. Go slowly enough to explain every subject to somebody else.',
    'Vinte e quatro passos em seis áreas, com TypeScript e Node.js como ferramentas. Com três horas por dia, cinco dias por semana, cada passo leva cerca de uma semana. Vá devagar o bastante para conseguir explicar cada assunto a outra pessoa.',
  ),
  areas: [fundamentals, algorithms, services, node, distributed, design],
};

/** Both follow the structure of the roadmaps at https://ganeko.dev/roadmaps. The texts are our own. */
export const roadmaps: Roadmap[] = [backend, ai];
