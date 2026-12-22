import { p, same, type Area } from '../types.ts';
import { from } from './sources.ts';

export const distributed: Area = {
  title: p('Distributed systems', 'Sistemas distribuídos'),
  text: p(
    'What changes when the system runs on several machines: messages instead of calls, parts that fail alone, and copies that disagree.',
    'O que muda quando o sistema roda em várias máquinas: mensagens em vez de chamadas, partes que falham sozinhas e cópias que discordam.',
  ),
  steps: [
    {
      title: p('Messages and events', 'Mensagens e eventos'),
      text: p(
        'How services work together without waiting for each other, with Kafka as the detailed example.',
        'Como serviços trabalham juntos sem esperar uns pelos outros, com o Kafka como exemplo detalhado.',
      ),
      subjects: [
        {
          title: p('Synchronous and asynchronous', 'Síncrono e assíncrono'),
          text: p(
            'In a synchronous call you wait for the answer, so if the other service is down, so are you. With an asynchronous message you leave it and go on. The work gets done later, and the user has to be told so.',
            'Em uma chamada síncrona você espera a resposta, então se o outro serviço cai, você cai junto. Com uma mensagem assíncrona você deixa o recado e segue. O trabalho é feito depois, e o usuário precisa saber disso.',
          ),
          links: [from.systemDesign101, from.kafkaArchitecture],
          topic: 'queues',
        },
        {
          title: p('Message queue', 'Fila de mensagens'),
          text: p(
            'Each message goes to one worker, so adding workers shares the load. In Node.js, BullMQ builds a queue on Redis, and SQS and RabbitMQ are common services for it.',
            'Cada mensagem vai para um worker, então adicionar workers divide a carga. No Node.js, o BullMQ monta uma fila sobre o Redis, e SQS e RabbitMQ são serviços comuns para isso.',
          ),
          links: [from.bullmq, from.systemDesign101],
          topic: 'queues',
        },
        {
          title: same('Pub/sub'),
          text: p(
            'The sender publishes to a subject, and every subscriber gets its own copy. The sender does not know who they are, so you can add one more without touching it.',
            'Quem envia publica em um assunto, e cada assinante recebe a própria cópia. Quem envia não sabe quem são, então dá para adicionar mais um sem mexer nele.',
          ),
          links: [from.kafkaCourse],
        },
        {
          title: p('Event-driven architecture', 'Arquitetura orientada a eventos'),
          text: p(
            'A service announces "order created", and stock, email and billing each react. It is easy to extend and hard to follow, because no single place shows the whole flow. Tracing becomes essential.',
            'Um serviço avisa "pedido criado", e estoque, email e cobrança reagem cada um por si. É fácil de estender e difícil de acompanhar, porque nenhum lugar mostra o fluxo inteiro. O tracing vira essencial.',
          ),
          links: [from.systemDesign101, from.kafkaCourse],
        },
        {
          title: same('Kafka'),
          text: p(
            'Kafka is a log: messages are added at the end and stay for days, even after they are read. Several systems can read the same log at their own pace, and even start again from the beginning.',
            'O Kafka é um log: as mensagens entram no fim e ficam por dias, mesmo depois de lidas. Vários sistemas leem o mesmo log no próprio ritmo, e podem até recomeçar do início.',
          ),
          links: [from.kafkaCourse, from.kafkaJs],
        },
        {
          title: p('Topics', 'Tópicos'),
          text: p(
            'A topic is a named log for one kind of message, such as `orders`. Describe the format of its messages with a schema. Other teams will depend on it.',
            'Um tópico é um log com nome para um tipo de mensagem, como `orders`. Descreva o formato das mensagens com um schema. Outros times vão depender dele.',
          ),
          links: [from.kafkaCourse],
        },
        {
          title: p('Partitions', 'Partições'),
          text: p(
            'A topic is split into partitions so that several machines share it. The key of the message picks the partition. The number of partitions is also the largest number of readers that can work at once.',
            'Um tópico é dividido em partições para que várias máquinas o dividam. A chave da mensagem escolhe a partição. O número de partições também é o máximo de leitores trabalhando ao mesmo tempo.',
          ),
          links: [from.kafkaCourse, from.kafkaArchitecture],
          topic: 'sharding',
        },
        {
          title: same('Offsets'),
          text: p(
            'The offset is the position of a message in its partition. A reader saves the last one it finished, so after a restart it knows where to go on.',
            'O offset é a posição de uma mensagem na partição. O leitor salva o último que terminou, e depois de reiniciar sabe de onde continuar.',
          ),
          links: [from.kafkaCourse],
        },
        {
          title: same('Consumer groups'),
          text: p(
            'Readers in the same group divide the partitions among themselves. When one joins or leaves, they are divided again, and reading stops for a moment. A callback that blocks the event loop for too long can cause this.',
            'Leitores do mesmo grupo dividem as partições entre si. Quando um entra ou sai, a divisão é refeita, e a leitura para por um instante. Um callback que bloqueia o event loop por tempo demais pode causar isso.',
          ),
          links: [from.kafkaCourse, from.kafkaJs],
        },
        {
          title: p('Ordering', 'Ordem das mensagens'),
          text: p(
            'Kafka keeps the order only inside one partition. Use the order id as the key, and all the events of that order stay in line. Handling them in parallel with `Promise.all` loses the order again.',
            'O Kafka mantém a ordem só dentro de uma partição. Use o id do pedido como chave, e todos os eventos daquele pedido ficam em fila. Tratá-los em paralelo com `Promise.all` perde a ordem de novo.',
          ),
          links: [from.kafkaCourse],
        },
        {
          title: same('At-most-once'),
          text: p(
            'Save the position first, then do the work. A crash in between loses the message, but nothing is ever done twice. That is fine for data such as page views.',
            'Salve a posição primeiro e faça o trabalho depois. Uma queda no meio perde a mensagem, mas nada é feito duas vezes. Serve para dados como visualizações de página.',
          ),
          links: [from.kafkaCourse],
        },
        {
          title: same('At-least-once'),
          text: p(
            'Do the work first, then save the position. A crash in between repeats the message, so the work must be idempotent. This is the usual choice.',
            'Faça o trabalho primeiro e salve a posição depois. Uma queda no meio repete a mensagem, então o trabalho precisa ser idempotente. É a escolha mais comum.',
          ),
          links: [from.kafkaCourse],
        },
        {
          title: same('Exactly-once'),
          text: p(
            'Kafka can do this between its own topics, with transactions. Once an email or another database is involved, you get the same effect by storing the id of each message you handled and skipping repeats.',
            'O Kafka consegue isso entre os próprios tópicos, com transações. Quando há um email ou outro banco, você chega ao mesmo efeito guardando o id de cada mensagem tratada e pulando as repetidas.',
          ),
          links: [from.kafkaCourse],
        },
      ],
    },
    {
      title: p('Failures and reliability', 'Falhas e confiabilidade'),
      text: p(
        'With enough machines, something is always broken. The goal is to keep one failure from becoming many.',
        'Com máquinas suficientes, sempre há algo quebrado. O objetivo é impedir que uma falha vire várias.',
      ),
      subjects: [
        {
          title: p('Partial failures', 'Falhas parciais'),
          text: p(
            'One part fails while the others go on. The worst case is silence: you sent a payment and no answer came. You cannot know whether it was made.',
            'Uma parte falha enquanto as outras continuam. O pior caso é o silêncio: você enviou um pagamento e não veio resposta. Não dá para saber se ele foi feito.',
          ),
          links: [from.awsLibrary],
        },
        {
          title: same('Timeout'),
          text: p(
            'Never wait without a limit. Look at how long the slowest normal answers take and set the limit a little above that. In Node.js use `AbortSignal.timeout`. Waiting too long keeps connections and memory busy.',
            'Nunca espere sem limite. Veja quanto demoram as respostas normais mais lentas e ponha o limite um pouco acima. No Node.js, use `AbortSignal.timeout`. Esperar demais prende conexões e memória.',
          ),
          links: [from.awsRetries, from.mdnAbort],
        },
        {
          title: same('Retry'),
          text: p(
            'Many errors go away if you try again. Do it only for idempotent work, at most two or three times, and in one layer only. Three layers that each try three times turn one request into 27.',
            'Muitos erros somem se você tentar de novo. Faça isso só com trabalho idempotente, no máximo duas ou três vezes, e em uma única camada. Três camadas que tentam três vezes cada transformam uma requisição em 27.',
          ),
          links: [from.awsRetries],
        },
        {
          title: same('Exponential backoff'),
          text: p(
            'Double the pause after each failure: 1 second, 2, 4, up to a maximum. A service that is struggling then gets time to recover instead of more traffic.',
            'Dobre a pausa a cada falha: 1 segundo, 2, 4, até um máximo. Um serviço em dificuldade ganha tempo para se recuperar em vez de receber mais tráfego.',
          ),
          links: [from.awsRetries],
        },
        {
          title: same('Jitter'),
          text: p(
            'If a thousand clients fail together, they also retry together. Add a random amount to each pause and the wave spreads out.',
            'Se mil clientes falham juntos, também tentam de novo juntos. Some um valor aleatório a cada pausa e a onda se espalha.',
          ),
          links: [from.awsRetries],
          topic: 'chat',
        },
        {
          title: p('Idempotency under retries', 'Idempotência com retries'),
          text: p(
            'With retries the same request can arrive twice. Save its key in the same transaction as the result, with a unique index. The second one then finds the first and returns the same answer.',
            'Com retries, a mesma requisição pode chegar duas vezes. Salve a chave dela na mesma transação do resultado, com um índice único. A segunda encontra a primeira e devolve a mesma resposta.',
          ),
          links: [from.stripeIdempotency, from.awsLibrary],
        },
        {
          title: same('Circuit breaker'),
          text: p(
            'After many failures in a row, stop calling the service for a while and answer with an error at once. Then let one request through as a test. If it works, open the way again.',
            'Depois de muitas falhas seguidas, pare de chamar o serviço por um tempo e responda com erro na hora. Depois deixe passar uma requisição como teste. Se der certo, libere o caminho.',
          ),
          links: [from.fowlerBreaker],
        },
        {
          title: same('Rate limiting'),
          text: p(
            'Limit how many requests each client can make, and answer 429 to the rest. With several copies of the app, the counter has to live in one shared place, usually Redis.',
            'Limite quantas requisições cada cliente pode fazer e responda 429 ao resto. Com várias cópias do app, o contador precisa ficar em um lugar comum, em geral o Redis.',
          ),
          links: [from.systemDesign101],
          topic: 'rate-limiting',
        },
        {
          title: p('Fault tolerance', 'Tolerância a falhas'),
          text: p(
            'Keep working, perhaps with less. If the recommendations are down, show the page without them. Give each dependency its own pool of connections, so a slow one cannot use them all.',
            'Continue funcionando, talvez com menos. Se as recomendações caírem, mostre a página sem elas. Dê a cada dependência o próprio pool de conexões, para uma lenta não gastar todas.',
          ),
          links: [from.awsLibrary],
        },
      ],
    },
    {
      title: p('Consistency across machines', 'Consistência entre máquinas'),
      text: p(
        'How to keep data correct when it has copies, or when one action touches several services.',
        'Como manter os dados corretos quando eles têm cópias, ou quando uma ação passa por vários serviços.',
      ),
      subjects: [
        {
          title: p('Kinds of replication', 'Tipos de replicação'),
          text: p(
            'Most systems have one leader that takes every write. Some have several, and some have none. If the leader waits for the copies, writes are slower but safer. If it does not, a crash can lose the last ones.',
            'A maioria dos sistemas tem um líder que recebe toda escrita. Alguns têm vários, e alguns nenhum. Se o líder espera as cópias, escrever fica mais lento e mais seguro. Se não espera, uma queda pode perder as últimas escritas.',
          ),
          links: [from.postgresReplication, from.systemDesign101],
          topic: 'replication',
        },
        {
          title: p('Strong consistency', 'Consistência forte'),
          text: p(
            'Every read sees the latest write, as if there were only one copy. It is the easiest to program with. The price is waiting for other machines, and refusing to answer when they cannot be reached.',
            'Toda leitura vê a última escrita, como se houvesse uma cópia só. É a mais fácil de programar. O preço é esperar outras máquinas, e recusar a resposta quando elas não são alcançadas.',
          ),
          links: [from.systemDesign101],
          topic: 'replication',
        },
        {
          title: p('Eventual consistency', 'Consistência eventual'),
          text: p(
            'If the writes stop, all copies end up the same, but a read can be out of date for a while. A like counter can live with that. The stock of the last item cannot.',
            'Se as escritas param, todas as cópias ficam iguais, mas uma leitura pode estar desatualizada por um tempo. Um contador de curtidas convive com isso. O estoque do último item, não.',
          ),
          links: [from.systemDesign101],
          topic: 'replication',
        },
        {
          title: p('Quorums', 'Quóruns'),
          text: p(
            'With 3 copies, wait for 2 to confirm a write and ask 2 when you read. At least one of those has the newest value. The rule is W + R > N.',
            'Com 3 cópias, espere 2 confirmarem a escrita e pergunte a 2 na leitura. Pelo menos uma delas tem o valor mais novo. A regra é W + R > N.',
          ),
          links: [from.systemDesign101],
          topic: 'replication',
        },
        {
          title: p('Consensus', 'Consenso'),
          text: p(
            'Consensus lets machines agree on one value, such as who the leader is, even when some are down. It needs a majority: 3 machines survive one failure and 5 survive two. Use a ready system such as etcd.',
            'O consenso faz máquinas concordarem em um valor, como quem é o líder, mesmo com algumas fora do ar. Precisa da maioria: 3 máquinas aguentam uma falha e 5 aguentam duas. Use um sistema pronto, como o etcd.',
          ),
          links: [from.raft],
        },
        {
          title: p('Distributed transactions', 'Transações distribuídas'),
          text: p(
            'All or nothing is hard when the data is in two databases, because either one can fail after the other has confirmed. First try to keep data that changes together in the same database.',
            'Tudo ou nada é difícil quando os dados estão em dois bancos, porque um pode falhar depois que o outro confirmou. Primeiro tente manter no mesmo banco os dados que mudam juntos.',
          ),
          links: [from.systemDesign101],
        },
        {
          title: same('Two-phase commit'),
          text: p(
            'A coordinator asks everybody "can you confirm?", and if all say yes, tells them to do it. If the coordinator dies between the two questions, everybody waits with their rows locked.',
            'Um coordenador pergunta a todos "você consegue confirmar?" e, se todos dizem sim, manda confirmar. Se ele cai entre as duas etapas, todos esperam com as linhas travadas.',
          ),
          links: [from.systemDesign101],
        },
        {
          title: same('Transactional outbox'),
          text: p(
            'You save an order and must also send an event, and either step can fail alone. Write the event to an `outbox` table in the same transaction. A separate process sends it later, at least once.',
            'Você salva um pedido e precisa também enviar um evento, e cada passo pode falhar sozinho. Grave o evento em uma tabela `outbox` na mesma transação. Um processo separado envia depois, pelo menos uma vez.',
          ),
          links: [from.outboxPattern],
        },
        {
          title: same('Saga'),
          text: p(
            'A saga is a chain of small transactions, one per service. If the third fails, run an action that undoes the second and then the first, such as a refund. For a while, others can see the unfinished state.',
            'Uma saga é uma sequência de transações pequenas, uma por serviço. Se a terceira falha, rode uma ação que desfaz a segunda e depois a primeira, como um reembolso. Por um tempo, os outros veem o estado incompleto.',
          ),
          links: [from.sagaPattern, from.temporal],
        },
        {
          title: p('Choreography or orchestration', 'Coreografia ou orquestração'),
          text: p(
            'In choreography each service reacts to the events of the others, and nobody is in charge. In orchestration one service gives the orders. With more than three or four steps, orchestration is easier to follow.',
            'Na coreografia, cada serviço reage aos eventos dos outros, e ninguém comanda. Na orquestração, um serviço dá as ordens. Com mais de três ou quatro passos, a orquestração é mais fácil de acompanhar.',
          ),
          links: [from.sagaPattern, from.temporal],
        },
      ],
    },
  ],
};
