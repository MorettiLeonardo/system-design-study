import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p('What does a message queue do?', 'O que faz uma fila de mensagens?'),
    right: p('Holds work until somebody can do it', 'Guarda o trabalho até alguém poder fazê-lo'),
    wrong: [
      p('Sorts the users by how much they pay', 'Ordena os usuários pelo valor que cada um paga'),
      p('Stores copies of the most read pages', 'Guarda cópias das páginas mais lidas'),
      p('Splits a database into several parts', 'Divide um banco de dados em várias partes'),
    ],
    why: p(
      'It separates the moment work is asked for from the moment it is done.',
      'Ela separa o momento em que o trabalho é pedido do momento em que é feito.',
    ),
  },
  {
    ask: p('What are producers and consumers?', 'O que são produtores e consumidores?'),
    right: p(
      'Those who add messages and those who process them',
      'Quem adiciona mensagens e quem as processa',
    ),
    wrong: [
      p(
        'Those who build the queue and those who pay for it',
        'Quem constrói a fila e quem paga por ela',
      ),
      p(
        'Those who send emails and those who read them later',
        'Quem envia e-mails e quem os lê depois',
      ),
      p(
        'Those who own the data and those who back it up',
        'Quem é dono dos dados e quem faz o backup deles',
      ),
    ],
    why: p(
      'They do not know each other. You can add consumers without changing the producers.',
      'Eles não se conhecem. Você adiciona consumidores sem mudar os produtores.',
    ),
  },
  {
    ask: p('Which work is a good fit for a queue?', 'Qual trabalho combina com uma fila?'),
    right: p('Sending a receipt by email', 'Enviar um recibo por e-mail'),
    wrong: [
      p('Checking a password at sign-in', 'Conferir a senha no login'),
      p('Showing the price of a product', 'Mostrar o preço de um produto'),
      p('Loading the text of an article', 'Carregar o texto de um artigo'),
    ],
    why: p(
      'The customer does not have to wait for it, and a delay of a few seconds is fine. The others are needed right away.',
      'O cliente não precisa esperar por isso, e alguns segundos de atraso não fazem mal. Os outros são necessários na hora.',
    ),
  },
  {
    ask: p('What is a dead-letter queue?', 'O que é uma dead-letter queue?'),
    right: p(
      'A place for messages that failed too many times',
      'Um lugar para mensagens que falharam demais',
    ),
    wrong: [
      p(
        'A place for messages that were already processed',
        'Um lugar para mensagens já processadas',
      ),
      p(
        'A copy of the queue used while the main one is down',
        'Uma cópia da fila para quando a principal cai',
      ),
      p(
        'A queue for messages with the lowest priority',
        'Uma fila para mensagens de menor prioridade',
      ),
    ],
    why: p(
      'It keeps a message that can never succeed from going around forever, and saves it for a person to look at.',
      'Ela impede que uma mensagem impossível rode para sempre, e a guarda para uma pessoa olhar.',
    ),
  },
  {
    ask: p(
      'What does "at least once" delivery mean?',
      'O que significa entrega "pelo menos uma vez" (at least once)?',
    ),
    right: p('A message may arrive more than once', 'Uma mensagem pode chegar mais de uma vez'),
    wrong: [
      p('A message may sometimes be lost', 'Uma mensagem pode se perder de vez em quando'),
      p('Every consumer gets every message', 'Todo consumidor recebe toda mensagem'),
      p('A message arrives exactly one time', 'Uma mensagem chega exatamente uma vez'),
    ],
    why: p(
      'If a consumer dies before saying "done", the queue sends the message again, even if the work was finished.',
      'Se um consumidor morre antes de dizer "pronto", a fila manda a mensagem de novo, mesmo que o trabalho tenha terminado.',
    ),
  },
  {
    ask: p(
      'What does it mean that a consumer is idempotent?',
      'O que significa um consumidor ser idempotente?',
    ),
    right: p(
      'Doing the same message twice changes nothing more',
      'Fazer a mesma mensagem duas vezes não muda mais nada',
    ),
    wrong: [
      p(
        'It handles messages strictly in the order they arrive',
        'Ele trata as mensagens na ordem exata de chegada',
      ),
      p(
        'It never fails, whatever the message contains',
        'Ele nunca falha, seja qual for o conteúdo da mensagem',
      ),
      p(
        'It can process several messages at the same moment',
        'Ele processa várias mensagens ao mesmo tempo',
      ),
    ],
    why: p(
      '"Set the status to paid" is safe to repeat. "Take 10 from the balance" is not, unless you remember which messages were done.',
      '"Marcar como pago" pode ser repetido. "Tirar 10 do saldo" não, a menos que você lembre quais mensagens já foram feitas.',
    ),
  },
  {
    ask: p(
      'In the simulation you send 300 messages at once. What happens with consumers that have capacity to spare?',
      'Na simulação, você envia 300 mensagens de uma vez. O que acontece se os consumidores têm folga?',
    ),
    right: p('The line grows and then slowly disappears', 'A fila cresce e depois some aos poucos'),
    wrong: [
      p('Most of the messages are refused', 'A maioria das mensagens é recusada'),
      p('The line stays at 300 for good', 'A fila fica em 300 para sempre'),
      p('The consumers stop until it is over', 'Os consumidores param até a rajada acabar'),
    ],
    why: p(
      'The queue turns a short burst into a longer stretch of steady work.',
      'A fila transforma uma rajada curta em um período mais longo de trabalho constante.',
    ),
  },
  {
    ask: p(
      'In the simulation, 40 messages arrive per second and 4 consumers do 10 each. Why does the line still grow?',
      'Na simulação, chegam 40 mensagens por segundo e 4 consumidores fazem 10 cada. Por que a fila ainda cresce?',
    ),
    right: p('Failed messages have to be done again', 'Mensagens que falham precisam ser refeitas'),
    wrong: [
      p('One of the consumers is always asleep', 'Um dos consumidores está sempre dormindo'),
      p('The queue makes copies of the messages', 'A fila faz cópias das mensagens'),
      p('Producers speed up when the line is long', 'Os produtores aceleram quando a fila é longa'),
    ],
    why: p(
      'With 5% failing there are about 42 attempts per second for 40 places. A small gap adds up.',
      'Com 5% de falhas são cerca de 42 tentativas por segundo para 40 lugares. Uma diferença pequena se acumula.',
    ),
  },
  {
    ask: p(
      'In the simulation, half of the attempts fail and there are 10 retries. What happens to the work?',
      'Na simulação, metade das tentativas falha e há 10 novas tentativas. O que acontece com o trabalho?',
    ),
    right: p('It roughly doubles', 'Mais ou menos dobra'),
    wrong: [
      p('It grows ten times', 'Cresce dez vezes'),
      p('It is cut in half', 'Cai pela metade'),
      p('It stays the same', 'Fica igual'),
    ],
    why: p(
      '1 + 0.5 + 0.25 + 0.125 and so on comes close to 2 attempts per message.',
      '1 + 0,5 + 0,25 + 0,125 e assim por diante chega perto de 2 tentativas por mensagem.',
    ),
  },
  {
    ask: p(
      'In the simulation, you set retries to 0 with 50% failures. Where do the failed messages go?',
      'Na simulação, você coloca 0 novas tentativas com 50% de falhas. Para onde vão as mensagens que falham?',
    ),
    right: p('Straight to the dead-letter queue', 'Direto para a dead-letter queue'),
    wrong: [
      p('Back to the start of the line', 'De volta ao começo da fila'),
      p('Back to the producers', 'De volta para os produtores'),
      p('To a different consumer', 'Para outro consumidor'),
    ],
    why: p(
      'No second chance is allowed, so the first failure is the last. Many of them would have worked on another try.',
      'Não há segunda chance, então a primeira falha é a última. Muitas teriam dado certo em outra tentativa.',
    ),
  },
  {
    ask: p(
      'In the simulation, all consumers are switched off for a minute. What happens to the messages?',
      'Na simulação, todos os consumidores são desligados por um minuto. O que acontece com as mensagens?',
    ),
    right: p('They wait, and are processed later', 'Esperam, e são processadas depois'),
    wrong: [
      p('They are lost after a few seconds', 'Perdem-se depois de alguns segundos'),
      p('They go to the dead-letter queue', 'Vão para a dead-letter queue'),
      p('They are refused at the entrance to the queue', 'São recusadas na entrada'),
    ],
    why: p(
      'This is a great strength of queues: you can update or restart consumers while producers go on.',
      'Essa é uma grande força das filas: você atualiza ou reinicia consumidores enquanto os produtores continuam.',
    ),
  },
  {
    ask: p(
      'Which reading in the simulation best tells you that users are waiting too long?',
      'Qual leitura da simulação mostra melhor que os usuários estão esperando demais?',
    ),
    right: p('How long the next message has waited', 'Quanto a próxima mensagem já esperou'),
    wrong: [
      p('How many messages were finished', 'Quantas mensagens foram concluídas'),
      p('How many consumers are running at the moment', 'Quantos consumidores estão ligados'),
      p('How many messages arrive now', 'Quantas mensagens chegam agora'),
    ],
    why: p(
      '100 waiting messages are nothing for a fast system and an hour of work for a slow one. Time is what people feel.',
      '100 mensagens na fila não são nada para um sistema rápido e são uma hora de trabalho para um lento. O que as pessoas sentem é o tempo.',
    ),
  },
  {
    ask: p(
      'Messages arrive at 90 per second and one consumer handles 20 per second. How many consumers keep up?',
      'Chegam 90 mensagens por segundo e um consumidor trata 20 por segundo. Quantos consumidores acompanham?',
    ),
    right: same('5'),
    wrong: [same('4'), same('3'), same('9')],
    why: p(
      '90 ÷ 20 = 4.5, so at least 5. With exactly 4 the line would grow by 10 every second.',
      '90 ÷ 20 = 4,5, então pelo menos 5. Com exatamente 4 a fila cresceria 10 por segundo.',
    ),
  },
  {
    ask: p(
      '6,000 messages are waiting, 40 arrive per second and consumers do 60 per second. How long until the line is gone?',
      'Há 6.000 mensagens esperando, chegam 40 por segundo e os consumidores fazem 60 por segundo. Quanto falta para a fila acabar?',
    ),
    right: p('5 minutes', '5 minutos'),
    wrong: [
      p('100 seconds', '100 segundos'),
      p('150 seconds', '150 segundos'),
      p('25 minutes', '25 minutos'),
    ],
    why: p(
      'Only the spare capacity shrinks the line: 60 − 40 = 20 per second. 6,000 ÷ 20 = 300 seconds.',
      'Só a folga reduz a fila: 60 − 40 = 20 por segundo. 6.000 ÷ 20 = 300 segundos.',
    ),
  },
  {
    ask: p(
      'Each attempt fails 10% of the time, independently. There are 2 retries. How many of 1,000,000 messages are given up?',
      'Cada tentativa falha 10% das vezes, de forma independente. Há 2 novas tentativas. De 1.000.000 de mensagens, quantas são abandonadas?',
    ),
    right: p('About 1,000', 'Cerca de 1.000'),
    wrong: [
      p('About 100,000', 'Cerca de 100.000'),
      p('About 10,000', 'Cerca de 10.000'),
      p('About 200,000', 'Cerca de 200.000'),
    ],
    why: p(
      'All three attempts must fail: 0.1 × 0.1 × 0.1 = 0.001.',
      'As três tentativas precisam falhar: 0,1 × 0,1 × 0,1 = 0,001.',
    ),
  },
  {
    ask: p(
      'Consumers stop for 10 minutes while 50 messages arrive per second. How many are waiting afterwards?',
      'Os consumidores param por 10 minutos enquanto chegam 50 mensagens por segundo. Quantas esperam no fim?',
    ),
    right: p('30,000', '30.000'),
    wrong: [same('500'), p('3,000', '3.000'), p('5,000', '5.000')],
    why: p(
      '10 minutes are 600 seconds. 600 × 50 = 30,000. The queue needs room for that, and you need capacity to catch up.',
      '10 minutos são 600 segundos. 600 × 50 = 30.000. A fila precisa de espaço para isso, e você precisa de folga para alcançar.',
    ),
  },
  {
    ask: p(
      'The line has been growing for a week. What does a bigger queue change?',
      'A fila cresce há uma semana. O que uma fila maior muda?',
    ),
    right: p('Only how long until it is full', 'Só o tempo até ela encher'),
    wrong: [
      p('Consumers handle more messages', 'Os consumidores tratam mais mensagens'),
      p('Messages wait for less time', 'As mensagens esperam menos tempo'),
      p('Fewer messages fail each day', 'Menos mensagens falham por dia'),
    ],
    why: p(
      'More work arrives than is done. Add consumers, make them faster, or accept less work.',
      'Chega mais trabalho do que é feito. Adicione consumidores, deixe-os mais rápidos ou aceite menos trabalho.',
    ),
  },
  {
    ask: p(
      'A payment service is down, and all messages that need it fail. How should they be retried?',
      'Um serviço de pagamento caiu, e todas as mensagens que dependem dele falham. Como tentar de novo?',
    ),
    right: p('With growing waits between attempts', 'Com esperas crescentes entre as tentativas'),
    wrong: [
      p('Immediately, as many times as possible', 'Imediatamente, o máximo de vezes possível'),
      p('Never, since they failed the first time', 'Nunca, já que falharam na primeira vez'),
      p('With more consumers for each message', 'Com mais consumidores por mensagem'),
    ],
    why: p(
      'Instant retries burn all attempts in a second and hit the service again just as it tries to come back. This is called exponential backoff.',
      'Tentativas imediatas queimam tudo em um segundo e batem no serviço bem quando ele tenta voltar. Isso se chama backoff exponencial.',
    ),
  },
  {
    ask: p(
      'Events of the same bank account must be handled in order. What is a good way to do it with many consumers?',
      'Eventos de uma mesma conta bancária precisam ser tratados em ordem. Qual é um bom jeito com vários consumidores?',
    ),
    right: p(
      'Send each account’s events to one consumer',
      'Enviar os eventos de cada conta a um consumidor',
    ),
    wrong: [
      p(
        'Let each free consumer take any message',
        'Deixar cada consumidor livre pegar qualquer uma',
      ),
      p('Sort the messages after they are all done', 'Ordenar as mensagens depois de prontas'),
      p('Use a single consumer for the whole bank', 'Usar um consumidor só para o banco inteiro'),
    ],
    why: p(
      'Order only matters within one account. Splitting by account keeps that order and still runs many in parallel.',
      'A ordem só importa dentro de uma conta. Dividir por conta mantém essa ordem e ainda roda muitas em paralelo.',
    ),
  },
  {
    ask: p(
      'A user uploads a video that takes 5 minutes to convert. What should the page do?',
      'Uma pessoa envia um vídeo que leva 5 minutos para converter. O que a página deve fazer?',
    ),
    right: p(
      'Accept it, queue the work and show the progress',
      'Aceitar, pôr o trabalho na fila e mostrar o andamento',
    ),
    wrong: [
      p(
        'Keep the request open until the video is converted',
        'Manter a requisição aberta até o vídeo ficar pronto',
      ),
      p(
        'Refuse any video that takes more than a few seconds',
        'Recusar vídeos que levem mais que alguns segundos',
      ),
      p(
        'Convert the video in the browser before sending it',
        'Converter o vídeo no navegador antes de enviar',
      ),
    ],
    why: p(
      'The person can close the page, a crash does not lose the work, and converters can grow separately from the web servers.',
      'A pessoa pode fechar a página, uma queda não perde o trabalho, e os conversores crescem separados dos servidores web.',
    ),
  },
];
