import { p, same, type Area } from '../types.ts';
import { from } from './sources.ts';

export const design: Area = {
  title: same('System design'),
  text: p(
    'Put all of it together: decide what to build, estimate its size, draw it and find what breaks first. Many of these subjects have a simulation on this site.',
    'Junte tudo: decida o que construir, estime o tamanho, desenhe e ache o que quebra primeiro. Muitos destes assuntos têm uma simulação neste site.',
  ),
  steps: [
    {
      title: p('Foundations of system design', 'Fundamentos de system design'),
      text: p(
        'An order to work in, and the parts that appear in almost every drawing.',
        'Uma ordem para trabalhar, e as peças que aparecem em quase todo desenho.',
      ),
      subjects: [
        {
          title: p('Where to start', 'Por onde começar'),
          text: p(
            'Ask what it must do, estimate the size, define the API and the data, draw the simplest version, and then look for what gives in first. Add a part only when you can say which problem it solves.',
            'Pergunte o que o sistema precisa fazer, estime o tamanho, defina a API e os dados, desenhe a versão mais simples e então procure o que cede primeiro. Adicione uma peça só quando souber dizer qual problema ela resolve.',
          ),
          links: [from.systemDesign101],
        },
        {
          title: p('What it must do', 'O que ele precisa fazer'),
          text: p(
            'List the functional requirements, the two or three things a user can do. For a URL shortener: create a short link and open it. Write down what you leave out too.',
            'Liste os requisitos funcionais, as duas ou três coisas que o usuário consegue fazer. Em um encurtador de URL: criar um link curto e abrir. Anote também o que fica de fora.',
          ),
          links: [from.systemDesign101],
          topic: 'url-shortener',
        },
        {
          title: p('How well it must do it', 'Quão bem ele precisa fazer'),
          text: p(
            'These are the non-functional requirements: how many users, how fast, how often it may fail, how fresh the data must be. They decide the design more than the features do. Put a number on each.',
            'São os requisitos não funcionais: quantos usuários, quão rápido, quanto pode falhar, quão atualizado o dado precisa estar. Eles decidem o desenho mais do que as funções. Coloque um número em cada um.',
          ),
          links: [from.systemDesign101, from.sreSlo],
        },
        {
          title: p('Capacity estimation', 'Estimativa de capacidade'),
          text: p(
            'Rough sums are enough. A million requests per day is about 12 per second on average, and perhaps 50 at the busiest hour. Do the same for storage and bandwidth.',
            'Contas aproximadas bastam. Um milhão de requisições por dia dá cerca de 12 por segundo em média, e talvez 50 na hora de pico. Faça o mesmo para armazenamento e banda.',
          ),
          links: [from.systemDesign101],
          topic: 'capacity',
        },
        {
          title: p('API design', 'Design da API'),
          text: p(
            'Write the calls before drawing boxes: name, input, output, errors. In TypeScript, a few types and a Zod schema describe it all and can be shared with the client.',
            'Escreva as chamadas antes de desenhar caixas: nome, entrada, saída, erros. Em TypeScript, alguns tipos e um schema do Zod descrevem tudo e podem ser divididos com o cliente.',
          ),
          links: [from.mdnRest, from.zod],
        },
        {
          title: p('Data model', 'Modelo de dados'),
          text: p(
            'List the things you store and the questions you will ask about them. The questions decide the tables and the indexes. A relational database is a good first choice until something proves otherwise.',
            'Liste o que você guarda e as perguntas que vai fazer sobre isso. As perguntas decidem as tabelas e os índices. Um banco relacional é uma boa primeira escolha até que algo prove o contrário.',
          ),
          links: [from.systemDesign101, from.indexLuke],
        },
        {
          title: p('The first drawing', 'O primeiro desenho'),
          text: p(
            'Draw the client, the load balancer, the app and the database, then follow one request through them with your finger. If you cannot tell what happens at each arrow, the drawing is not finished.',
            'Desenhe o cliente, o load balancer, o app e o banco, e siga uma requisição por eles com o dedo. Se você não sabe dizer o que acontece em cada seta, o desenho não está pronto.',
          ),
          links: [from.systemDesign101],
        },
        {
          title: p('Horizontal scaling', 'Escala horizontal'),
          text: p(
            'Add more machines instead of a larger one. The app must be stateless for that. A larger machine is simpler, though, and often enough for longer than people expect.',
            'Adicione mais máquinas em vez de uma maior. Para isso o app precisa ser stateless. Mas uma máquina maior é mais simples, e muitas vezes basta por mais tempo do que se imagina.',
          ),
          links: [from.systemDesign101],
          topic: 'load-balancing',
        },
        {
          title: same('Load balancer'),
          text: p(
            'It receives every request and hands it to one copy of the app, skipping the ones that fail their health check. How it chooses matters most when one copy gets slow.',
            'Ele recebe toda requisição e a entrega a uma cópia do app, pulando as que falham no health check. O jeito de escolher importa mais quando uma cópia fica lenta.',
          ),
          links: [from.systemDesign101],
          topic: 'load-balancing',
        },
        {
          title: same('Cache'),
          text: p(
            'Keep answers that are asked for often in memory, usually in Redis. Look there first, and go to the database only when it is missing. Decide how old an answer may be before you add one.',
            'Guarde na memória as respostas mais pedidas, em geral no Redis. Procure lá primeiro e vá ao banco só quando faltar. Antes de adicionar um, decida quão velha uma resposta pode ser.',
          ),
          links: [from.systemDesign101],
          topic: 'caching',
        },
        {
          title: same('CDN'),
          text: p(
            'A CDN keeps copies of your files in many cities. A user in São Paulo gets an image from São Paulo, not from Virginia, and your own servers never see that request.',
            'Uma CDN guarda cópias dos seus arquivos em muitas cidades. Um usuário em São Paulo recebe a imagem de São Paulo, não da Virgínia, e os seus servidores nem veem essa requisição.',
          ),
          links: [from.cloudflareCdn],
          topic: 'networking',
        },
      ],
    },
    {
      title: p('Scale, data and trade-offs', 'Escala, dados e trade-offs'),
      text: p(
        'Every way to grow the data gives something and takes something. Learn both sides of each.',
        'Todo jeito de crescer os dados dá uma coisa e tira outra. Aprenda os dois lados de cada um.',
      ),
      subjects: [
        {
          title: p('Read replicas', 'Réplicas de leitura'),
          text: p(
            'Send reads to the copies and writes to the leader. It helps when reads are most of the traffic, and does nothing for writes. After a user saves something, read it from the leader for a few seconds.',
            'Mande as leituras para as cópias e as escritas para o líder. Ajuda quando a maior parte do tráfego é leitura, e não faz nada pelas escritas. Depois que o usuário salva algo, leia do líder por alguns segundos.',
          ),
          links: [from.postgresReplication],
          topic: 'replication',
        },
        {
          title: p('Partitioning', 'Particionamento'),
          text: p(
            'Split a large table into parts, by date or by hash. Old months can then be dropped at once, and a query for this week reads one part. It can all stay on the same machine.',
            'Divida uma tabela grande em partes, por data ou por hash. Assim meses antigos são apagados de uma vez, e uma query desta semana lê uma parte só. Tudo pode continuar na mesma máquina.',
          ),
          links: [from.systemDesign101],
          topic: 'sharding',
        },
        {
          title: same('Sharding'),
          text: p(
            'Put the parts on different machines, so that writes are shared too. You choose a key, such as the customer. A query about one customer stays fast, and one about all of them has to ask every machine.',
            'Coloque as partes em máquinas diferentes, para dividir também as escritas. Você escolhe uma chave, como o cliente. Uma query sobre um cliente continua rápida, e uma sobre todos precisa perguntar a cada máquina.',
          ),
          links: [from.systemDesign101],
          topic: 'sharding',
        },
        {
          title: p('Caching at every level', 'Cache em cada nível'),
          text: p(
            'You can cache in the browser, in the CDN, in the app and in the database. The hard part is throwing out old answers. When a popular one expires, a thousand requests can reach the database together.',
            'Dá para ter cache no navegador, na CDN, no app e no banco. O difícil é jogar fora respostas velhas. Quando uma popular expira, mil requisições podem chegar juntas ao banco.',
          ),
          links: [from.systemDesign101],
          topic: 'caching',
        },
        {
          title: p('Queues', 'Filas'),
          text: p(
            'A queue takes a short peak and spreads the work over time. It does not add capacity: if work arrives faster than it leaves all day long, the line only grows.',
            'Uma fila recebe um pico curto e espalha o trabalho no tempo. Ela não cria capacidade: se o trabalho chega mais rápido do que sai o dia todo, a fila só cresce.',
          ),
          links: [from.bullmq, from.systemDesign101],
          topic: 'queues',
        },
        {
          title: p('Consistency', 'Consistência'),
          text: p(
            'Decide for each piece of data, not for the whole system. A balance must be exact. A view counter may be late. A good middle point is that users always see their own changes.',
            'Decida para cada dado, não para o sistema inteiro. Um saldo precisa ser exato. Um contador de visualizações pode atrasar. Um bom meio-termo é o usuário sempre ver as próprias mudanças.',
          ),
          links: [from.systemDesign101],
          topic: 'replication',
        },
        {
          title: p('Availability', 'Disponibilidade'),
          text: p(
            'It is the share of time that the system answers. 99.9% allows almost 9 hours down per year. Two parts in a row at 99.9% give about 99.8%, and two side by side do much better than one.',
            'É a parte do tempo em que o sistema responde. 99,9% permite quase 9 horas fora do ar por ano. Duas peças em sequência com 99,9% dão cerca de 99,8%, e duas lado a lado vão bem melhor que uma.',
          ),
          links: [from.sreSlo],
        },
        {
          title: p('CAP theorem', 'Teorema CAP'),
          text: p(
            'When the network between two copies breaks, each copy must choose: refuse to answer, or answer with data that may be old. While the network works, you do not have to choose.',
            'Quando a rede entre duas cópias quebra, cada cópia precisa escolher: recusar a resposta ou responder com um dado que pode estar velho. Enquanto a rede funciona, não é preciso escolher.',
          ),
          links: [from.systemDesign101],
          topic: 'replication',
        },
        {
          title: same('Hotspots'),
          text: p(
            'One key gets far more traffic than the rest, such as the profile of a celebrity. More shards do not help, because the key lives in one of them. Cache it, or keep several copies of that key.',
            'Uma chave recebe muito mais tráfego que as outras, como o perfil de uma celebridade. Mais shards não ajudam, porque a chave está em um só. Coloque em cache ou mantenha várias cópias dela.',
          ),
          links: [from.systemDesign101],
          topic: 'news-feed',
        },
        {
          title: p('Single point of failure', 'Ponto único de falha'),
          text: p(
            'This is a part with no spare, whose failure stops everything. Go through your drawing and cover each box with a finger: what still works? Do not forget DNS and the load balancer.',
            'É uma peça sem reserva, cuja falha para tudo. Percorra o seu desenho e cubra cada caixa com o dedo: o que ainda funciona? Não esqueça o DNS e o load balancer.',
          ),
          links: [from.systemDesign101, from.awsLibrary],
        },
        {
          title: p('Designing for failure', 'Projetar para falhas'),
          text: p(
            'Run copies in more than one data center, set a time limit on every call, and decide in advance what the page shows when each part is gone. Then turn a part off on purpose to check.',
            'Rode cópias em mais de um data center, ponha limite de tempo em toda chamada e decida antes o que a página mostra quando cada parte some. Depois desligue uma parte de propósito para conferir.',
          ),
          links: [from.awsLibrary],
          topic: 'load-balancing',
        },
      ],
    },
    {
      title: p('Design practice, part one', 'Prática de design, parte um'),
      text: p(
        'Take a blank page and design each system alone, before you look at any solution. Then compare.',
        'Pegue uma página em branco e desenhe cada sistema por conta própria, antes de olhar qualquer solução. Depois compare.',
      ),
      subjects: [
        {
          title: p('URL shortener', 'Encurtador de URL'),
          text: p(
            'Make short ids that never repeat and redirect in a few milliseconds. There can be 100 reads for each write, so most of the design is about reading. Seven letters and digits give 3.5 trillion links.',
            'Crie ids curtos que nunca se repetem e redirecione em poucos milissegundos. Pode haver 100 leituras para cada escrita, então quase todo o desenho é sobre leitura. Sete letras e dígitos dão 3,5 trilhões de links.',
          ),
          links: [from.systemDesign101],
          topic: 'url-shortener',
        },
        {
          title: same('Rate limiter'),
          text: p(
            'Count the requests of each client and refuse the extra ones, with many copies of the app sharing one count. Decide what happens when the counter itself is down: let everybody in, or nobody?',
            'Conte as requisições de cada cliente e recuse as que passam, com muitas cópias do app dividindo a mesma conta. Decida o que acontece quando o próprio contador cai: entra todo mundo ou ninguém?',
          ),
          links: [from.systemDesign101],
          topic: 'rate-limiting',
        },
        {
          title: p('Distributed message queue', 'Fila de mensagens distribuída'),
          text: p(
            'Design a small Kafka: a log split into partitions, copies of each one, groups of readers and their positions. What happens to a message when the machine that holds it dies?',
            'Desenhe um Kafka pequeno: um log dividido em partições, cópias de cada uma, grupos de leitores e as posições deles. O que acontece com uma mensagem quando a máquina que a guarda morre?',
          ),
          links: [from.kafkaArchitecture, from.systemDesign101],
          topic: 'queues',
        },
        {
          title: p('Notifications and webhooks', 'Notificações e webhooks'),
          text: p(
            'Deliver a message to addresses you do not control, and some of them will be slow or gone. You need a queue, retries with growing pauses, a place for messages that never get through, and a limit per receiver.',
            'Entregue uma mensagem a endereços que você não controla, e alguns estarão lentos ou fora do ar. Você precisa de uma fila, retries com pausas crescentes, um lugar para o que nunca é entregue e um limite por destinatário.',
          ),
          links: [from.systemDesign101, from.awsRetries],
          topic: 'queues',
        },
      ],
    },
    {
      title: p('Design practice, part two', 'Prática de design, parte dois'),
      text: p(
        'Larger systems, designed from start to end. Explain each one aloud, as if to somebody who was not there.',
        'Sistemas maiores, desenhados do começo ao fim. Explique cada um em voz alta, como para alguém que não estava lá.',
      ),
      subjects: [
        {
          title: p('News feed', 'Feed de notícias'),
          text: p(
            'Prepare each feed when somebody posts, or build it when somebody looks? The first makes reading fast, and is very expensive for an account with millions of followers. Most real systems mix the two.',
            'Preparar cada feed quando alguém posta ou montar quando alguém olha? O primeiro deixa a leitura rápida, e sai muito caro para uma conta com milhões de seguidores. A maioria dos sistemas reais mistura os dois.',
          ),
          links: [from.systemDesign101],
          topic: 'news-feed',
        },
        {
          title: same('Chat'),
          text: p(
            'Every user keeps a connection open, so you must know which server holds whom. Node.js is good at this: a waiting connection costs mostly memory. Plan the order of messages, the ones sent while offline, and mass reconnection.',
            'Cada usuário mantém uma conexão aberta, então é preciso saber qual servidor tem quem. O Node.js é bom nisso: uma conexão parada custa quase só memória. Planeje a ordem das mensagens, as enviadas com a pessoa offline e a reconexão em massa.',
          ),
          links: [from.systemDesign101],
          topic: 'chat',
        },
        {
          title: p('File storage', 'Armazenamento de arquivos'),
          text: p(
            'Cut large files into chunks, store each chunk on several machines, and keep the list of chunks in a database. In your own apps, let the browser upload straight to storage with a signed URL, not through Node.js.',
            'Corte arquivos grandes em pedaços, guarde cada pedaço em várias máquinas e mantenha a lista de pedaços em um banco. Nos seus apps, deixe o navegador enviar direto ao armazenamento com uma URL assinada, sem passar pelo Node.js.',
          ),
          links: [from.systemDesign101],
        },
        {
          title: p('Payments', 'Pagamentos'),
          text: p(
            'No payment may be lost or made twice. Use a key against repeats, a ledger where every amount leaves one account and enters another, and a daily comparison with the bank. Count in cents: in JavaScript 0.1 + 0.2 is not 0.3.',
            'Nenhum pagamento pode se perder ou ser feito duas vezes. Use uma chave contra repetições, um livro-razão em que todo valor sai de uma conta e entra em outra, e uma comparação diária com o banco. Conte em centavos: em JavaScript, 0.1 + 0.2 não é 0.3.',
          ),
          links: [from.stripeIdempotency, from.systemDesign101],
        },
        {
          title: p('A whole design in one hour', 'Um desenho inteiro em uma hora'),
          text: p(
            'Pick a product you use, set a timer for 60 minutes and go from requirements to drawing. Show it to somebody and note every question you could not answer. Those are your next subjects.',
            'Escolha um produto que você usa, marque 60 minutos e vá dos requisitos ao desenho. Mostre a alguém e anote cada pergunta que não soube responder. Esses são os seus próximos assuntos.',
          ),
          links: [from.systemDesign101],
        },
        {
          title: p('Explaining trade-offs', 'Explicar trade-offs'),
          text: p(
            'For each decision, name one other option and say what you give up. "I chose a cache, so reads are fast and may be one minute old" is a decision. "I used Redis" is only a name.',
            'Para cada decisão, diga uma alternativa e do que você abre mão. "Escolhi um cache, então as leituras são rápidas e podem ter um minuto de atraso" é uma decisão. "Usei Redis" é só um nome.',
          ),
          links: [from.systemDesign101],
        },
        {
          title: p('Finding the bottleneck', 'Achar o gargalo'),
          text: p(
            'One part always fills up first. Compare the traffic with the limit of each part, start with the database, and fix only that one. Then look again, because the bottleneck has moved.',
            'Uma peça sempre enche primeiro. Compare o tráfego com o limite de cada uma, comece pelo banco e conserte só ela. Depois olhe de novo, porque o gargalo mudou de lugar.',
          ),
          links: [from.systemDesign101],
          topic: 'capacity',
        },
        {
          title: p('Growing step by step', 'Crescer passo a passo'),
          text: p(
            'Start with one server and one database. Ask what breaks at 10 times the users, then at 100, and add one thing each time: a cache, replicas, a queue, shards. Splitting into services comes late, if at all.',
            'Comece com um servidor e um banco. Pergunte o que quebra com 10 vezes mais usuários, depois com 100, e adicione uma coisa por vez: cache, réplicas, fila, shards. Dividir em serviços vem tarde, se vier.',
          ),
          links: [from.systemDesign101],
          topic: 'url-shortener',
        },
      ],
    },
  ],
};
