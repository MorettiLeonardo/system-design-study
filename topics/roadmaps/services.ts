import { p, same, type Area } from '../types.ts';
import { from } from './sources.ts';

export const services: Area = {
  title: same('Backend'),
  text: p(
    'What happens behind an API: the network, the database, who may do what, and how to keep the service healthy once people use it.',
    'O que acontece por trás de uma API: a rede, o banco de dados, quem pode fazer o quê e como manter o serviço saudável quando as pessoas usam.',
  ),
  steps: [
    {
      title: p('Networks and HTTP', 'Redes e HTTP'),
      text: p(
        'How data travels between a client and a server, from the address to the answer.',
        'Como os dados viajam entre um cliente e um servidor, do endereço até a resposta.',
      ),
      subjects: [
        {
          title: same('IP'),
          text: p(
            'Every machine on the network has an address, such as 203.0.113.7. IP moves small packets from one address to another. It does not promise that they arrive, or that they arrive in order.',
            'Toda máquina na rede tem um endereço, como 203.0.113.7. O IP leva pequenos pacotes de um endereço a outro. Não promete que eles cheguem, nem que cheguem em ordem.',
          ),
          links: [from.networkingBook],
        },
        {
          title: p('Ports', 'Portas'),
          text: p(
            'A machine runs many programs, and the port says which one a packet is for. HTTPS uses 443 and PostgreSQL uses 5432. An address and a port together identify one service.',
            'Uma máquina roda muitos programas, e a porta diz para qual deles é o pacote. HTTPS usa a 443 e o PostgreSQL usa a 5432. Endereço e porta juntos identificam um serviço.',
          ),
          links: [from.networkingBook, from.nodeNet],
        },
        {
          title: same('DNS'),
          text: p(
            'DNS turns a name such as example.com into an address. Answers are cached for a time set by the owner, the TTL, so a change can take minutes or hours to reach everybody.',
            'O DNS transforma um nome como example.com em um endereço. As respostas ficam em cache por um tempo definido pelo dono, o TTL, então uma mudança pode levar minutos ou horas para chegar a todos.',
          ),
          links: [from.cloudflareDns, from.cursoDev],
          topic: 'networking',
        },
        {
          title: same('TCP'),
          text: p(
            'TCP makes the network dependable: it numbers the data, sends again what got lost and slows down when the line is full. Opening a connection costs one round trip before any data moves.',
            'O TCP torna a rede confiável: numera os dados, reenvia o que se perdeu e desacelera quando a linha está cheia. Abrir uma conexão custa uma ida e volta antes de qualquer dado passar.',
          ),
          links: [from.networkingBook],
          topic: 'networking',
        },
        {
          title: same('UDP'),
          text: p(
            'UDP sends a packet and moves on, with no connection and no check that it arrived. Calls, games and DNS prefer this speed, and HTTP/3 builds its own guarantees on top of it.',
            'O UDP envia o pacote e segue em frente, sem conexão e sem conferir se chegou. Chamadas, jogos e DNS preferem essa rapidez, e o HTTP/3 constrói as próprias garantias em cima dele.',
          ),
          links: [from.networkingBook],
        },
        {
          title: same('Sockets'),
          text: p(
            'A socket is one end of a connection, and the operating system lets a program read and write bytes on it. In Node.js the `net` module gives you one directly, and `http` is built on top.',
            'Um socket é uma ponta da conexão, e o sistema operacional deixa o programa ler e escrever bytes nele. No Node.js o módulo `net` entrega um direto, e o `http` é feito em cima dele.',
          ),
          links: [from.nodeNet],
        },
        {
          title: same('TLS'),
          text: p(
            'TLS encrypts the connection and proves who the server is, using a certificate. Version 1.3 needs one more round trip to agree on the keys, and older versions need two.',
            'O TLS criptografa a conexão e prova quem é o servidor, com um certificado. A versão 1.3 precisa de mais uma ida e volta para combinar as chaves, e as antigas precisam de duas.',
          ),
          links: [from.cloudflareTls, from.networkingBook],
          topic: 'networking',
        },
        {
          title: same('HTTP'),
          text: p(
            'The client sends a method, a path and headers, and the server answers with a status code. HTTP/1.1 handles one request at a time per connection, while HTTP/2 and HTTP/3 carry many at once.',
            'O cliente envia um método, um caminho e headers, e o servidor responde com um status code. O HTTP/1.1 trata uma requisição por vez em cada conexão, e o HTTP/2 e o HTTP/3 levam várias juntas.',
          ),
          links: [from.mdnHttp, from.cursoDev],
          topic: 'networking',
        },
        {
          title: same('HTTPS'),
          text: p(
            'HTTPS is HTTP inside TLS. Nobody on the way can read or change the messages, and the browser knows it is talking to the real site.',
            'HTTPS é HTTP dentro de TLS. Ninguém no caminho consegue ler ou mudar as mensagens, e o navegador sabe que está falando com o site verdadeiro.',
          ),
          links: [from.cloudflareTls],
        },
        {
          title: same('REST'),
          text: p(
            'REST is a style for APIs over HTTP. Each thing has its own URL, and the method says what to do with it: GET reads, POST creates, DELETE removes.',
            'REST é um estilo para APIs em cima do HTTP. Cada coisa tem a própria URL, e o método diz o que fazer com ela: GET lê, POST cria, DELETE remove.',
          ),
          links: [from.mdnRest],
        },
        {
          title: same('Keep-alive'),
          text: p(
            'Keep the connection open and use it for the next request, so TCP and TLS are paid for only once. It also matters between your own services: `fetch` in Node.js does it for you.',
            'Mantenha a conexão aberta e use na próxima requisição, para pagar TCP e TLS uma vez só. Vale também entre os seus próprios serviços: o `fetch` do Node.js já faz isso.',
          ),
          links: [from.mdnConnections],
          topic: 'networking',
        },
      ],
    },
    {
      title: p('Databases: SQL, indexes and speed', 'Bancos de dados: SQL, índices e desempenho'),
      text: p(
        'How a relational database stores your data, and how it decides to find it.',
        'Como um banco relacional guarda os seus dados e como decide procurar por eles.',
      ),
      subjects: [
        {
          title: p('The relational model', 'Modelo relacional'),
          text: p(
            'Data lives in tables of rows and columns, tied together by keys. Write each fact in one place only. Then it can never disagree with a copy of itself.',
            'Os dados ficam em tabelas com linhas e colunas, ligadas por chaves. Escreva cada fato em um lugar só. Assim ele nunca discorda de uma cópia de si mesmo.',
          ),
          links: [from.cs50Sql, from.planetscale],
        },
        {
          title: same('SQL'),
          text: p(
            'With SQL you describe the result you want, and the database works out how to get it. Learn it well even if you use an ORM, a library that writes the SQL for you.',
            'Com SQL você descreve o resultado que quer, e o banco descobre como chegar nele. Aprenda bem mesmo se usar um ORM, uma biblioteca que escreve o SQL por você.',
          ),
          links: [from.cs50Sql],
        },
        {
          title: same('Joins'),
          text: p(
            'A join puts together rows from two tables, such as each order and its customer. INNER keeps only the pairs that match. LEFT also keeps the orders without a customer.',
            'Um join junta linhas de duas tabelas, como cada pedido e o seu cliente. INNER mantém só os pares que combinam. LEFT mantém também os pedidos sem cliente.',
          ),
          links: [from.cs50Sql, from.planetscale],
        },
        {
          title: p('Primary key', 'Chave primária'),
          text: p(
            'The primary key identifies one row, never repeats and is never empty. A growing number or a time-ordered UUID keeps new rows together on disk. Fully random ones scatter them.',
            'A chave primária identifica uma linha, nunca se repete e nunca é vazia. Um número crescente ou um UUID ordenado por tempo mantém as linhas novas juntas no disco. Os totalmente aleatórios as espalham.',
          ),
          links: [from.cs50Sql, from.planetscale],
        },
        {
          title: p('Foreign key', 'Chave estrangeira'),
          text: p(
            'A foreign key points to a row in another table, and the database refuses a value that points nowhere. You also choose what happens when that row is deleted.',
            'Uma chave estrangeira aponta para uma linha de outra tabela, e o banco recusa um valor que não aponta para nada. Você também escolhe o que acontece quando aquela linha é apagada.',
          ),
          links: [from.cs50Sql],
        },
        {
          title: p('Indexes', 'Índices'),
          text: p(
            'An index is like the one at the back of a book: the database jumps to the right rows instead of reading them all. Each index makes writes slower and takes space. In an index on two columns, the order matters.',
            'Um índice é como o do fim de um livro: o banco vai direto às linhas certas em vez de ler todas. Cada índice deixa a escrita mais lenta e ocupa espaço. Em um índice de duas colunas, a ordem importa.',
          ),
          links: [from.indexLuke, from.planetscale],
        },
        {
          title: p('B+ tree', 'Árvore B+'),
          text: p(
            'Most indexes are this tree. Each node has hundreds of children, so a table with many millions of rows is only three or four levels deep. The leaves are linked in order, which makes ranges quick to read.',
            'A maioria dos índices é essa árvore. Cada nó tem centenas de filhos, então uma tabela com muitos milhões de linhas tem só três ou quatro níveis. As folhas são ligadas em ordem, o que deixa intervalos rápidos de ler.',
          ),
          links: [from.indexLuke, from.planetscale],
        },
        {
          title: p('Running a query', 'Execução de uma query'),
          text: p(
            'The database reads your SQL, makes a plan and then runs it step by step: read rows, join, sort. It keeps recent pages in memory, so the second run is often much faster than the first.',
            'O banco lê o seu SQL, faz um plano e o executa passo a passo: ler linhas, juntar, ordenar. Ele guarda páginas recentes na memória, então a segunda vez costuma ser bem mais rápida que a primeira.',
          ),
          links: [from.planetscale],
        },
        {
          title: p('Query planner', 'Planejador de queries'),
          text: p(
            'The planner compares several ways to run a query and picks the cheapest. It relies on statistics about your data, so old statistics lead to bad plans. For most of a table, reading everything can beat an index.',
            'O planejador compara vários jeitos de rodar uma query e escolhe o mais barato. Ele usa estatísticas dos seus dados, então estatísticas velhas geram planos ruins. Para ler quase a tabela toda, ler tudo pode ganhar do índice.',
          ),
          links: [from.planetscale, from.postgresExplain],
        },
        {
          title: same('EXPLAIN'),
          text: p(
            'Put EXPLAIN before a query to see its plan. EXPLAIN ANALYZE also runs it and shows the real times. Look first for a full read of a large table.',
            'Coloque EXPLAIN antes de uma query para ver o plano. EXPLAIN ANALYZE também executa e mostra os tempos reais. Procure primeiro uma leitura completa de uma tabela grande.',
          ),
          links: [from.postgresExplain, from.indexLuke],
        },
        {
          title: p('Connection pool', 'Pool de conexões'),
          text: p(
            'Opening a connection is slow, and PostgreSQL accepts 100 by default. A pool keeps a few open and lends them out. The `pg` library opens up to 10 per process, so 20 copies of your app can already ask for 200.',
            'Abrir uma conexão é lento, e o PostgreSQL aceita 100 por padrão. Um pool mantém algumas abertas e as empresta. A biblioteca `pg` abre até 10 por processo, então 20 cópias do seu app já podem pedir 200.',
          ),
          links: [from.pgPool, from.cursoDev],
        },
      ],
    },
    {
      title: p(
        'Databases: transactions and concurrency',
        'Bancos de dados: transações e concorrência',
      ),
      text: p(
        'What happens when many people change the same data at the same moment.',
        'O que acontece quando muita gente muda os mesmos dados no mesmo instante.',
      ),
      subjects: [
        {
          title: p('Transactions', 'Transações'),
          text: p(
            'A transaction groups several changes so that all of them happen or none does. Taking money from one account and adding it to another must be one transaction.',
            'Uma transação junta várias mudanças para que todas aconteçam ou nenhuma. Tirar dinheiro de uma conta e colocar em outra precisa ser uma transação só.',
          ),
          links: [from.postgresTransactions, from.cs50Sql],
        },
        {
          title: same('ACID'),
          text: p(
            'These are the four promises of a transaction. Atomic: all or nothing. Consistent: the rules still hold. Isolated: others do not get in the way. Durable: once confirmed, it survives a crash.',
            'São as quatro promessas de uma transação. Atomicidade: tudo ou nada. Consistência: as regras continuam valendo. Isolamento: as outras não atrapalham. Durabilidade: depois de confirmada, sobrevive a uma queda.',
          ),
          links: [from.postgresTransactions, from.cs50Sql],
        },
        {
          title: p('Isolation levels', 'Níveis de isolamento'),
          text: p(
            'You choose how much one transaction sees of the others. Stricter levels avoid more surprises, but they wait or fail more often. PostgreSQL starts at Read Committed and MySQL at Repeatable Read.',
            'Você escolhe quanto uma transação enxerga das outras. Níveis mais rígidos evitam mais surpresas, mas esperam ou falham mais. O PostgreSQL começa em Read Committed e o MySQL em Repeatable Read.',
          ),
          links: [from.postgresIsolation],
        },
        {
          title: same('Dirty read'),
          text: p(
            'You read a change that another transaction has not confirmed. If it is then undone, you have used a value that never existed. PostgreSQL never allows this.',
            'Você lê uma mudança que outra transação ainda não confirmou. Se ela for desfeita, você usou um valor que nunca existiu. O PostgreSQL nunca permite isso.',
          ),
          links: [from.postgresIsolation],
        },
        {
          title: same('Non-repeatable read'),
          text: p(
            'You read the same row twice in one transaction and get two different values, because somebody changed it in between.',
            'Você lê a mesma linha duas vezes em uma transação e recebe dois valores diferentes, porque alguém mudou no meio.',
          ),
          links: [from.postgresIsolation],
        },
        {
          title: same('Phantom read'),
          text: p(
            'You run the same search twice and the second one returns extra rows, or fewer. Each row stayed the same, but somebody added or removed some.',
            'Você faz a mesma busca duas vezes e a segunda traz linhas a mais, ou a menos. Cada linha continuou igual, mas alguém inseriu ou removeu algumas.',
          ),
          links: [from.postgresIsolation],
        },
        {
          title: same('Locks'),
          text: p(
            'A lock makes others wait. A shared lock lets many read, and an exclusive one lets a single transaction write. Hold it for as short a time as you can, and never while calling another service.',
            'Um lock faz os outros esperarem. O compartilhado deixa muitos lerem, e o exclusivo deixa uma só transação escrever. Segure pelo menor tempo possível, e nunca enquanto chama outro serviço.',
          ),
          links: [from.postgresLocks],
        },
        {
          title: same('Deadlocks'),
          text: p(
            'Two transactions each hold what the other needs, so both wait forever. The database notices and cancels one. Always lock rows in the same order and it rarely happens.',
            'Duas transações seguram cada uma o que a outra precisa, e as duas esperam para sempre. O banco percebe e cancela uma. Trave as linhas sempre na mesma ordem e isso quase não acontece.',
          ),
          links: [from.postgresLocks],
        },
        {
          title: same('Optimistic locking'),
          text: p(
            'Do not lock. Read a version number with the row, and save only if the number has not changed. If it has, read again and retry. This is good when two people rarely edit the same thing.',
            'Não trave nada. Leia um número de versão junto com a linha e salve só se ele não mudou. Se mudou, leia de novo e tente outra vez. É bom quando duas pessoas raramente editam a mesma coisa.',
          ),
          links: [from.systemDesign101],
        },
        {
          title: same('Pessimistic locking'),
          text: p(
            'Lock the row first with `SELECT ... FOR UPDATE`, then change it. The others wait in line. This is good when many want the same row, such as the last ticket for a show.',
            'Trave a linha primeiro com `SELECT ... FOR UPDATE` e depois mude. Os outros esperam na fila. É bom quando muitos querem a mesma linha, como o último ingresso de um show.',
          ),
          links: [from.postgresLocks],
        },
        {
          title: same('MVCC'),
          text: p(
            'The database keeps several versions of a row, and each reader sees the version that was current when it started. So readers do not block writers. The old versions have to be cleaned up later.',
            'O banco guarda várias versões de uma linha, e cada leitor vê a que valia quando começou. Assim, quem lê não bloqueia quem escreve. As versões velhas precisam ser limpas depois.',
          ),
          links: [from.postgresMvcc],
        },
        {
          title: p('Replication', 'Replicação'),
          text: p(
            'The main database copies its changes to others, called replicas. They can answer reads and take over after a crash. A replica is often a little behind, so a user may not see their own change at once.',
            'O banco principal copia as mudanças para outros, as réplicas. Elas respondem leituras e assumem depois de uma queda. Uma réplica costuma estar um pouco atrasada, então o usuário pode não ver a própria mudança na hora.',
          ),
          links: [from.postgresReplication],
          topic: 'replication',
        },
      ],
    },
    {
      title: p('APIs, login and security', 'APIs, login e segurança'),
      text: p(
        'How to design an API that others can use, and how to stop the wrong people from using it.',
        'Como desenhar uma API que outros consigam usar e como impedir que as pessoas erradas usem.',
      ),
      subjects: [
        {
          title: p('REST in practice', 'REST na prática'),
          text: p(
            'Use plural names such as `/orders`, the method that fits and a status code that tells the truth. Return long lists in pages from the first day, because adding pages later breaks clients.',
            'Use nomes no plural como `/orders`, o método que combina e um status code que diga a verdade. Devolva listas longas em páginas desde o primeiro dia, porque adicionar páginas depois quebra os clientes.',
          ),
          links: [from.mdnRest, from.mdnHttp],
        },
        {
          title: p('Stateless', 'Sem estado (stateless)'),
          text: p(
            'The server keeps nothing about a user in its own memory between requests. Any copy of it can then answer, so you can add or remove copies freely.',
            'O servidor não guarda nada sobre o usuário na própria memória entre requisições. Assim qualquer cópia dele pode responder, e você adiciona ou remove cópias à vontade.',
          ),
          links: [from.mdnHttp],
          topic: 'load-balancing',
        },
        {
          title: p('Authentication', 'Autenticação'),
          text: p(
            'Authentication answers "who are you?", with a password, a passkey or an account from another site. Use a library that is known to be good instead of writing this part yourself.',
            'Autenticação responde "quem é você?", com senha, passkey ou conta de outro site. Use uma biblioteca reconhecida em vez de escrever essa parte você mesmo.',
          ),
          links: [from.owaspAuthentication, from.cursoDev],
        },
        {
          title: p('Authorization', 'Autorização'),
          text: p(
            'Authorization answers "may you do this?". Check it on the server, for every request and for the exact item. A common hole is to change the number in `/orders/41` and see the order of somebody else.',
            'Autorização responde "você pode fazer isto?". Confira no servidor, em toda requisição e para o item exato. Um furo comum é trocar o número em `/orders/41` e ver o pedido de outra pessoa.',
          ),
          links: [from.owaspAuthorization, from.cursoDev],
        },
        {
          title: p('Sessions', 'Sessões'),
          text: p(
            'After the login, the server stores a session and gives the browser a random id for it. Logging somebody out means deleting one row. Every server copy has to reach the same store.',
            'Depois do login, o servidor guarda uma sessão e entrega ao navegador um id aleatório. Deslogar alguém é apagar uma linha. Toda cópia do servidor precisa alcançar o mesmo armazenamento.',
          ),
          links: [from.owaspSessions, from.cursoDev],
        },
        {
          title: same('Cookies'),
          text: p(
            'A cookie is a small value that the browser sends back on every request to your site. Set `HttpOnly` so scripts cannot read it, `Secure` for HTTPS only, and `SameSite` against requests forged by other sites.',
            'Um cookie é um valor pequeno que o navegador devolve em toda requisição ao seu site. Use `HttpOnly` para scripts não lerem, `Secure` para só ir por HTTPS e `SameSite` contra requisições forjadas por outros sites.',
          ),
          links: [from.mdnCookies, from.cursoDev],
        },
        {
          title: same('JWT'),
          text: p(
            'A JWT is a signed note that says who the user is. Any server can check the signature without asking a database. It stays valid until it expires, so keep it short, about 15 minutes. Anyone can read its content.',
            'Um JWT é um bilhete assinado que diz quem é o usuário. Qualquer servidor confere a assinatura sem consultar um banco. Ele vale até expirar, então use prazos curtos, uns 15 minutos. Qualquer um pode ler o conteúdo.',
          ),
          links: [from.jwt],
        },
        {
          title: p('Password hashing', 'Hash de senhas'),
          text: p(
            'Never store a password. Store the result of a slow, one-way function made for this, such as Argon2 or scrypt, which comes with Node.js. Slow is the point: guessing billions of passwords becomes too expensive.',
            'Nunca guarde a senha. Guarde o resultado de uma função lenta e sem volta feita para isso, como Argon2 ou scrypt, que vem com o Node.js. Ser lenta é o objetivo: testar bilhões de senhas fica caro demais.',
          ),
          links: [from.owaspPasswords, from.nodeCrypto, from.cursoDev],
        },
        {
          title: same('Salt'),
          text: p(
            'A salt is a random value mixed into each password before hashing. Two people with the same password get different results, so a list prepared in advance is useless.',
            'O salt é um valor aleatório misturado a cada senha antes do hash. Duas pessoas com a mesma senha têm resultados diferentes, e uma lista preparada antes não serve para nada.',
          ),
          links: [from.owaspPasswords, from.cursoDev],
        },
        {
          title: same('CORS'),
          text: p(
            'By default a browser does not let the page of one site read answers from another. With CORS headers your API names the sites that may. It protects users of a browser, and does not stop other programs.',
            'Por padrão, o navegador não deixa a página de um site ler respostas de outro. Com headers de CORS, a sua API diz quais sites podem. Isso protege quem usa navegador, e não impede outros programas.',
          ),
          links: [from.mdnCors],
        },
        {
          title: p('Idempotency', 'Idempotência'),
          text: p(
            'An operation is idempotent when doing it twice has the same effect as doing it once. GET, PUT and DELETE should be. For a POST that charges a card, the client sends a unique key and the server ignores repeats.',
            'Uma operação é idempotente quando fazer duas vezes tem o mesmo efeito de fazer uma. GET, PUT e DELETE devem ser. Em um POST que cobra um cartão, o cliente envia uma chave única e o servidor ignora repetições.',
          ),
          links: [from.stripeIdempotency],
        },
        {
          title: same('SQL injection'),
          text: p(
            'If you paste user text into a query, that text can become part of the command. Always pass values as parameters: `query("... WHERE id = $1", [id])`. Most ORMs do it for you, except in their raw SQL functions.',
            'Se você cola texto do usuário em uma query, esse texto pode virar parte do comando. Passe sempre os valores como parâmetros: `query("... WHERE id = $1", [id])`. Quase todo ORM faz isso por você, menos nas funções de SQL puro.',
          ),
          links: [from.owaspInjection, from.cursoDev],
        },
      ],
    },
    {
      title: p('Running it in production', 'Backend em produção'),
      text: p(
        'How to know that the service is well, and how to change it without anybody noticing.',
        'Como saber que o serviço está bem e como mudá-lo sem ninguém perceber.',
      ),
      subjects: [
        {
          title: same('Logs'),
          text: p(
            'A log is a record of what happened. Write each one as JSON so it can be searched, and give every request an id that goes with it through all the services. Never log passwords or tokens.',
            'Um log é o registro do que aconteceu. Escreva cada um em JSON para poder buscar, e dê a cada requisição um id que a acompanha por todos os serviços. Nunca registre senhas ou tokens.',
          ),
          links: [from.pino, from.cursoDev],
        },
        {
          title: p('Metrics', 'Métricas'),
          text: p(
            'Metrics are numbers over time: requests, errors, response time, how full things are. Look at the slowest 1% and not only at the average, which hides them. In Node.js, also watch the delay of the event loop.',
            'Métricas são números ao longo do tempo: requisições, erros, tempo de resposta, quanto cada coisa está cheia. Olhe o 1% mais lento e não só a média, que o esconde. No Node.js, observe também o atraso do event loop.',
          ),
          links: [from.sreMonitoring],
        },
        {
          title: same('Tracing'),
          text: p(
            'A trace follows one request through every service, with the time spent in each. It shows at once which step is slow. OpenTelemetry records most of it in Node.js without changes to your code.',
            'Um trace segue uma requisição por todos os serviços, com o tempo gasto em cada um. Mostra na hora qual etapa é lenta. O OpenTelemetry registra quase tudo no Node.js sem mudar o seu código.',
          ),
          links: [from.otelJs],
        },
        {
          title: p('Observability', 'Observabilidade'),
          text: p(
            'Logs, metrics and traces together let you answer a question you did not plan for, such as why only some users in one city are slow since this morning.',
            'Logs, métricas e traces juntos deixam você responder a uma pergunta que não previu, como por que só alguns usuários de uma cidade estão lentos desde hoje cedo.',
          ),
          links: [from.otelPrimer],
        },
        {
          title: same('Health checks'),
          text: p(
            'A health check is an address that says whether a copy is well. "Alive" means do not restart me, and "ready" means send me traffic. If "alive" also checks the database, a slow database restarts every copy.',
            'Um health check é um endereço que diz se uma cópia está bem. "Vivo" quer dizer não me reinicie, e "pronto" quer dizer pode mandar tráfego. Se o "vivo" também testa o banco, um banco lento reinicia todas as cópias.',
          ),
          links: [from.kubernetesProbes, from.cursoDev],
          topic: 'load-balancing',
        },
        {
          title: p('SLI and SLO', 'SLI e SLO'),
          text: p(
            'An SLI is what you measure, such as the share of requests that succeed. An SLO is the target, such as 99.9%. The 0.1% left is your budget for errors, about 43 minutes per month.',
            'O SLI é o que você mede, como a parte das requisições que dá certo. O SLO é a meta, como 99,9%. O 0,1% que sobra é o seu orçamento de erros, cerca de 43 minutos por mês.',
          ),
          links: [from.sreSlo],
        },
        {
          title: same('CI/CD'),
          text: p(
            'On every change a service checks the types, runs the tests and builds the app. If all is well, it can go live by itself. Small changes, shipped often, are easier to fix.',
            'A cada mudança, um serviço confere os tipos, roda os testes e monta o app. Se tudo der certo, pode ir ao ar sozinho. Mudanças pequenas, publicadas com frequência, são mais fáceis de corrigir.',
          ),
          links: [from.githubActions, from.cursoDev],
        },
        {
          title: same('Rolling deployment'),
          text: p(
            'Replace the copies a few at a time, so some are always serving. For a while the old and the new version run together, and both have to work with the same database.',
            'Troque as cópias aos poucos, para sempre haver alguma atendendo. Por um tempo a versão velha e a nova rodam juntas, e as duas precisam funcionar com o mesmo banco.',
          ),
          links: [from.kubernetesDeployments],
        },
        {
          title: same('Blue-green deployment'),
          text: p(
            'Prepare the new version in a second, identical environment and switch all the traffic at once. Going back is just as quick. You pay for two environments during the change.',
            'Prepare a versão nova em um segundo ambiente idêntico e troque todo o tráfego de uma vez. Voltar é igualmente rápido. Você paga por dois ambientes durante a troca.',
          ),
          links: [from.fowlerBlueGreen],
        },
        {
          title: same('Canary deployment'),
          text: p(
            'Send 1% of the traffic to the new version and watch its numbers. If they look good, go to 10%, then to everybody. A bug then reaches a few people instead of all of them.',
            'Mande 1% do tráfego para a versão nova e observe os números. Se estiverem bons, vá para 10%, depois para todos. Assim um bug atinge poucas pessoas em vez de todas.',
          ),
          links: [from.fowlerCanary],
        },
        {
          title: same('Rollback'),
          text: p(
            'Go back to the last good version first, and look for the cause afterwards. This only works if the database still fits the old code, so remove a column one release after the code stops using it.',
            'Volte primeiro para a última versão boa e procure a causa depois. Isso só funciona se o banco ainda servir ao código velho, então remova uma coluna uma versão depois de o código parar de usá-la.',
          ),
          links: [from.kubernetesDeployments, from.cursoDev],
        },
      ],
    },
  ],
};
