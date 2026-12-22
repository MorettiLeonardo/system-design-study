import { p, same, type Phrase } from '../../topics/types.ts';

/** Every text of the interface that does not belong to a topic. */
export const ui = {
  name: same('Under Load'),
  skip: p('Skip to content', 'Ir para o conteúdo'),
  menu: same('Menu'),
  language: p('Language', 'Idioma'),
  darkTheme: p('Dark theme', 'Tema escuro'),

  headline: p(
    'Put a system under load and watch what gives',
    'Coloque um sistema sob carga e veja o que cede',
  ),
  lead: p(
    'Learn system design by running live systems and breaking them.',
    'Aprenda system design rodando sistemas ao vivo e quebrando cada um.',
  ),
  tryHome: p(
    'This database is protected by a cache. Raise the traffic, then press "Flush the cache" and see what turns red.',
    'Este banco de dados é protegido por um cache. Suba o tráfego, aperte "Esvaziar o cache" e veja o que fica vermelho.',
  ),
  path: p('Learning path', 'Trilha de estudo'),
  pathLead: (done: number, total: number) =>
    p(
      `Each topic builds on the ones before it. You have completed ${done} of ${total}.`,
      `Cada tópico usa os anteriores. Você concluiu ${done} de ${total}.`,
    ),
  start: (title: Phrase) => p(`Start with ${title.en}`, `Começar por ${title.pt}`),
  resumeTopic: (title: Phrase) => p(`Continue with ${title.en}`, `Continuar com ${title.pt}`),
  core: p('Building blocks', 'Blocos básicos'),
  examples: p('Whole systems', 'Sistemas completos'),
  notStarted: p('Not started', 'Não iniciado'),
  done: p('Done', 'Concluído'),
  levels: [
    p('Beginner', 'Iniciante'),
    p('Intermediate', 'Intermediário'),
    p('Advanced', 'Avançado'),
  ],
  minutes: (n: number) => p(`${n} min`, `${n} min`),
  notFound: p('This topic does not exist', 'Este tópico não existe'),
  backHome: p('See all topics', 'Ver todos os tópicos'),

  roadmaps: same('Roadmaps'),
  roadmapsLead: p(
    'Longer study plans: what to learn, in which order, and where to read about it.',
    'Planos de estudo mais longos: o que aprender, em que ordem e onde ler sobre cada assunto.',
  ),
  roadmapSize: (steps: number, subjects: number) =>
    p(`${steps} steps, ${subjects} subjects`, `${steps} passos, ${subjects} assuntos`),
  allSteps: p('All steps', 'Todos os passos'),
  subjects: (n: number) => p(`${n} subjects`, `${n} assuntos`),
  tools: p('Tools', 'Ferramentas'),
  tryLive: (title: Phrase) => p(`Try it here: ${title.en}`, `Teste aqui: ${title.pt}`),
  project: (title: Phrase) => p(`Project: ${title.en}`, `Projeto: ${title.pt}`),

  diagram: p('Live diagram', 'Diagrama ao vivo'),
  controls: p('Controls', 'Controles'),
  readings: p('Current readings', 'Leituras atuais'),
  speed: p('Speed', 'Velocidade'),
  pause: p('Pause', 'Pausar'),
  resume: p('Resume', 'Continuar'),
  restart: p('Reset', 'Reiniciar'),
  tones: {
    good: p('Running well', 'Tudo bem'),
    warn: p('Under strain', 'Sob pressão'),
    bad: p('In trouble', 'Com problemas'),
  },
  ago: p('60 s ago', '60 s atrás'),
  now: p('now', 'agora'),

  steps: p('Experiment', 'Experimento'),
  begin: p('Start', 'Começar'),
  step: (n: number, total: number) => p(`${n} of ${total}`, `${n} de ${total}`),
  back: p('Back', 'Voltar'),
  nextStep: p('Next', 'Próximo'),
  toSummary: p('See it in short', 'Ver o resumo'),
  toQuiz: p('Answer the questions', 'Responder às perguntas'),
  moreControls: p('More controls', 'Mais controles'),
  numbers: p('Behind the numbers', 'Por trás dos números'),
  video: p('Video', 'Vídeo'),
  videoLanguage: p('This video is in Portuguese.', 'Este vídeo está em português.'),
  chapters: p('Chapters', 'Capítulos'),
  noVideo: p(
    'This video is not on this computer. The videos are not part of the project files, so they have to be made here first.',
    'Este vídeo não está neste computador. Os vídeos não fazem parte dos arquivos do projeto, então precisam ser gerados aqui primeiro.',
  ),
  toExperiment: p('Try it yourself', 'Testar por conta própria'),
  summary: p('In short', 'Em resumo'),
  what: p('What it is', 'O que é'),
  why: p('Why it helps', 'Por que ajuda'),
  tradeoff: p('What it costs', 'O que custa'),

  quiz: p('Questionnaire', 'Questionário'),
  quizLead: (questions: number, pass: number) =>
    p(
      `${questions} questions. Get ${pass} right to complete the topic. Your answers are saved as you go.`,
      `${questions} perguntas. Acerte ${pass} para concluir o tópico. Suas respostas são salvas no caminho.`,
    ),
  question: (n: number, total: number) =>
    p(`Question ${n} of ${total}`, `Pergunta ${n} de ${total}`),
  right: p('Right.', 'Certo.'),
  wrong: p('Not quite.', 'Não é essa.'),
  answerIs: p('The answer is:', 'A resposta é:'),
  nextQuestion: p('Next question', 'Próxima pergunta'),
  seeResult: p('See result', 'Ver resultado'),
  score: (right: number, total: number) =>
    p(`${right} of ${total} right`, `${right} de ${total} certas`),
  passed: p('Topic complete.', 'Tópico concluído.'),
  notPassed: (pass: number) =>
    p(
      `You need ${pass} to complete the topic. Review the ones below and try them again.`,
      `Você precisa de ${pass} para concluir o tópico. Revise as perguntas abaixo e tente de novo.`,
    ),
  missed: p('Questions you missed', 'Perguntas que você errou'),
  retryMissed: p('Retry the missed ones', 'Refazer as que errei'),
  startAgain: p('Clear answers and start again', 'Apagar respostas e recomeçar'),

  notSaved: p(
    'Your progress is not being saved because the server cannot be reached. Your answers stay here while this page is open.',
    'Seu progresso não está sendo salvo porque o servidor não responde. Suas respostas ficam aqui enquanto a página estiver aberta.',
  ),
  tryAgain: p('Try again', 'Tentar de novo'),
};
