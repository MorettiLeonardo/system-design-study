import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p(
      'What does a URL shortener store for each link?',
      'O que um encurtador de URL guarda para cada link?',
    ),
    right: p('A short code and the long address', 'Um código curto e o endereço longo'),
    wrong: [
      p('A copy of the page behind the link', 'Uma cópia da página atrás do link'),
      p('Only the short code and a password', 'Só o código curto e uma senha'),
      p('The address of every single visitor', 'O endereço de cada visitante'),
    ],
    why: p(
      'The page stays where it was. The shortener only needs to know where to send people.',
      'A página continua onde estava. O encurtador só precisa saber para onde mandar as pessoas.',
    ),
  },
  {
    ask: p(
      'What happens when somebody clicks a short link?',
      'O que acontece quando alguém clica em um link curto?',
    ),
    right: p('The server answers with a redirect', 'O servidor responde com um redirecionamento'),
    wrong: [
      p(
        'The server downloads the page and sends it on',
        'O servidor baixa a página e a repassa ao usuário',
      ),
      p(
        'The browser works out the address from the code',
        'O navegador calcula o endereço a partir do código',
      ),
      p(
        'The code is changed into an IP address by DNS',
        'O DNS transforma o código em um endereço IP',
      ),
    ],
    why: p(
      'The code cannot be turned back into an address by calculation. It has to be looked up, and then the browser goes there itself.',
      'Não dá para calcular o endereço a partir do código. É preciso consultar, e então o próprio navegador vai até lá.',
    ),
  },
  {
    ask: p(
      'Why is a cache so effective for this product?',
      'Por que um cache funciona tão bem neste produto?',
    ),
    right: p('A few links get most of the clicks', 'Poucos links recebem a maioria dos cliques'),
    wrong: [
      p('Every link is clicked exactly once', 'Cada link é clicado exatamente uma vez'),
      p('New links are created all the time', 'Links novos são criados o tempo todo'),
      p('Short codes take up very little space', 'Códigos curtos ocupam muito pouco espaço'),
    ],
    why: p(
      'A link in a popular post is opened thousands of times. Its address almost never changes, so the copy stays correct.',
      'Um link em um post popular é aberto milhares de vezes. O endereço quase nunca muda, então a cópia continua certa.',
    ),
  },
  {
    ask: p('What is a read replica good for here?', 'Para que serve uma réplica de leitura aqui?'),
    right: p(
      'Answering clicks that are not in the cache',
      'Responder cliques que não estão no cache',
    ),
    wrong: [
      p(
        'Accepting new links when the primary is busy',
        'Aceitar links novos quando o primário está ocupado',
      ),
      p(
        'Making the short codes even shorter than before',
        'Deixar os códigos curtos ainda mais curtos',
      ),
      p(
        'Counting how many API servers are switched on',
        'Contar quantos servidores de API estão ligados',
      ),
    ],
    why: p(
      'A replica copies the primary and can only be read. All new links still go to the primary first.',
      'Uma réplica copia o primário e só pode ser lida. Todo link novo ainda vai primeiro ao primário.',
    ),
  },
  {
    ask: p(
      'What is the difference between a 301 and a 302 redirect?',
      'Qual é a diferença entre um redirecionamento 301 e um 302?',
    ),
    right: p('301 is permanent, 302 is temporary', '301 é permanente, 302 é temporário'),
    wrong: [
      p('301 is encrypted, 302 is not encrypted', '301 é criptografado, 302 não é criptografado'),
      p('301 is for phones, 302 is for computers', '301 é para celulares, 302 é para computadores'),
      p('301 is an error, 302 means it worked', '301 é um erro, 302 significa que funcionou'),
    ],
    why: p(
      'A browser may remember a permanent redirect and skip your server next time.',
      'O navegador pode lembrar de um redirecionamento permanente e pular seu servidor na próxima vez.',
    ),
  },
  {
    ask: p(
      'Two people ask for a new link at the same moment. What must never happen?',
      'Duas pessoas pedem um link novo no mesmo instante. O que nunca pode acontecer?',
    ),
    right: p(
      'Both get the same code for different addresses',
      'As duas recebem o mesmo código para endereços diferentes',
    ),
    wrong: [
      p(
        'Both get different codes for the same address',
        'As duas recebem códigos diferentes para o mesmo endereço',
      ),
      p(
        'One of them waits slightly longer than the other',
        'Uma delas espera um pouquinho mais do que a outra pessoa',
      ),
      p(
        'Both requests are handled by the same API server',
        'Os dois pedidos são atendidos pelo mesmo servidor de API',
      ),
    ],
    why: p(
      'One of the links would lead to the wrong page. A unique index in the database makes the second attempt fail, and it tries another code.',
      'Um dos links levaria à página errada. Um índice único no banco faz a segunda tentativa falhar, e ela tenta outro código.',
    ),
  },
  {
    ask: p(
      'In the simulation, you restart the cache at 5,000 clicks per second. Why do many clicks fail?',
      'Na simulação, você reinicia o cache com 5.000 cliques por segundo. Por que muitos cliques falham?',
    ),
    right: p('All of them now need the one replica', 'Todos agora precisam da única réplica'),
    wrong: [
      p('The links in the cache are lost for good', 'Os links do cache se perdem para sempre'),
      p('The API servers restart along with it', 'Os servidores de API reiniciam junto'),
      p('The primary stops to copy its data', 'O primário para e copia seus dados'),
    ],
    why: p(
      'The replica can do about 2,000 reads per second. With a full cache only 500 of the 5,000 reach it.',
      'A réplica faz cerca de 2.000 leituras por segundo. Com o cache cheio, só 500 das 5.000 chegam a ela.',
    ),
  },
  {
    ask: p(
      'In the simulation, the failures after a cache restart stop by themselves. Why?',
      'Na simulação, as falhas depois de reiniciar o cache param sozinhas. Por quê?',
    ),
    right: p(
      'The cache fills up again with popular links',
      'O cache se enche de novo com links populares',
    ),
    wrong: [
      p(
        'The users give up and stop clicking on links',
        'Os usuários desistem e param de clicar nos links',
      ),
      p(
        'The system adds more replicas automatically',
        'O sistema adiciona mais réplicas automaticamente',
      ),
      p(
        'The database gets faster the more it is used',
        'O banco fica mais rápido quanto mais é usado',
      ),
    ],
    why: p(
      'Each click that does reach the database puts one more link back in the cache, so the next click on it is served from memory.',
      'Cada clique que chega ao banco põe mais um link de volta no cache, e o próximo clique nele é servido da memória.',
    ),
  },
  {
    ask: p(
      'In the simulation at 50,000 clicks, you add API servers until they cope. What happens next?',
      'Na simulação com 50.000 cliques, você adiciona servidores de API até eles aguentarem. O que acontece depois?',
    ),
    right: p(
      'The replica becomes the overloaded part',
      'A réplica passa a ser a parte sobrecarregada',
    ),
    wrong: [
      p('The whole system copes without problems', 'O sistema todo aguenta sem problemas'),
      p('The cache is emptied by the new servers', 'O cache é esvaziado pelos servidores novos'),
      p('The primary receives most of the clicks', 'O primário recebe a maior parte dos cliques'),
    ],
    why: p(
      'The full API servers were turning clicks away, which protected the database. Fixing one bottleneck shows you the next.',
      'Os servidores de API cheios recusavam cliques, e isso protegia o banco. Resolver um gargalo mostra o próximo.',
    ),
  },
  {
    ask: p(
      'In the simulation, the cache goes from answering 90% of clicks to 99%. What does that do to the databases?',
      'Na simulação, o cache passa de 90% para 99% dos cliques. O que isso faz com os bancos?',
    ),
    right: p('They get a tenth of the reads', 'Recebem um décimo das leituras'),
    wrong: [
      p('They get 9% fewer reads', 'Recebem 9% menos leituras'),
      p('They get half of the reads', 'Recebem metade das leituras'),
      p('They get the same reads', 'Recebem as mesmas leituras'),
    ],
    why: p(
      'What matters is the part that is missed. It falls from 10% to 1%.',
      'O que importa é a parte que não está no cache. Ela cai de 10% para 1%.',
    ),
  },
  {
    ask: p(
      'In the simulation, you raise new links to 500 per second. Why do more replicas not help?',
      'Na simulação, você sobe os links novos para 500 por segundo. Por que mais réplicas não ajudam?',
    ),
    right: p('Every write still goes to the primary', 'Toda escrita ainda vai para o primário'),
    wrong: [
      p('Replicas only store the oldest links', 'Réplicas só guardam os links antigos'),
      p('New links are kept only in the cache', 'Links novos ficam guardados só no cache'),
      p('Replicas slow down the API servers', 'Réplicas deixam a API mais lenta'),
    ],
    why: p(
      'Each replica also has to repeat every write, so it loses some of its room for reads.',
      'Cada réplica também precisa repetir toda escrita, então perde parte do espaço para leituras.',
    ),
  },
  {
    ask: p(
      'In the simulation, you remove the last replica. Who answers the clicks the cache does not have?',
      'Na simulação, você tira a última réplica. Quem responde os cliques que o cache não tem?',
    ),
    right: p('The primary, on top of its writes', 'O primário, além das escritas dele'),
    wrong: [
      p('Nobody, and all of them fail', 'Ninguém, e todos eles falham'),
      p('The API servers, from their disks', 'Os servidores de API, do disco deles'),
      p('The cache, after a longer wait', 'O cache, depois de uma espera maior'),
    ],
    why: p(
      'The primary has all the data and can answer. But reads and writes now compete for the same machine.',
      'O primário tem todos os dados e pode responder. Mas leituras e escritas agora disputam a mesma máquina.',
    ),
  },
  {
    ask: p(
      'Codes use 62 different characters (a to z, A to Z, 0 to 9). How many codes with 3 characters are there?',
      'Os códigos usam 62 caracteres diferentes (a a z, A a Z, 0 a 9). Quantos códigos de 3 caracteres existem?',
    ),
    right: p('About 238,000', 'Cerca de 238.000'),
    wrong: [
      same('186'),
      p('About 3,800', 'Cerca de 3.800'),
      p('About 15 million', 'Cerca de 15 milhões'),
    ],
    why: p(
      '62 × 62 × 62 = 238,328. Each extra character gives 62 times more, so 7 of them are enough for trillions.',
      '62 × 62 × 62 = 238.328. Cada caractere a mais multiplica por 62, então 7 bastam para trilhões.',
    ),
  },
  {
    ask: p(
      '10,000 clicks arrive per second and the cache answers 95%. How many reach a database per second?',
      'Chegam 10.000 cliques por segundo e o cache responde 95%. Quantos chegam ao banco por segundo?',
    ),
    right: same('500'),
    wrong: [same('50'), same('950'), p('9,500', '9.500')],
    why: p(
      '5% are not in the cache. 10,000 × 0.05 = 500.',
      '5% não estão no cache. 10.000 × 0,05 = 500.',
    ),
  },
  {
    ask: p(
      '100 million new links per year take 500 bytes each. How much space is that per year, with one copy?',
      '100 milhões de links novos por ano ocupam 500 bytes cada. Quanto espaço por ano, com uma cópia?',
    ),
    right: same('50 GB'),
    wrong: [same('500 MB'), same('5 TB'), same('500 GB')],
    why: p(
      '100 million × 500 bytes = 50 billion bytes. The data is small. The traffic is what makes this system hard.',
      '100 milhões × 500 bytes = 50 bilhões de bytes. Os dados são poucos. O tráfego é que torna o sistema difícil.',
    ),
  },
  {
    ask: p(
      '50 links are created per second, and there are 100 clicks for each new link. How many clicks per second?',
      'São criados 50 links por segundo, e há 100 cliques para cada link novo. Quantos cliques por segundo?',
    ),
    right: p('5,000', '5.000'),
    wrong: [same('150'), same('500'), p('50,000', '50.000')],
    why: p(
      '50 × 100 = 5,000. Working out reads and writes separately shows where to put the effort.',
      '50 × 100 = 5.000. Calcular leituras e escritas em separado mostra onde colocar o esforço.',
    ),
  },
  {
    ask: p(
      'Your customers want to see how often each link was clicked. Which redirect do you choose?',
      'Seus clientes querem ver quantas vezes cada link foi clicado. Qual redirecionamento escolher?',
    ),
    right: p('302, so every click reaches you', '302, para todo clique chegar a você'),
    wrong: [
      p('301, since browsers report the clicks', '301, pois os navegadores informam os cliques'),
      p('301, because it is faster to count', '301, porque é mais rápido de contar'),
      p('Neither, as clicks cannot be counted', 'Nenhum, pois cliques não podem ser contados'),
    ],
    why: p(
      'After a 301 the browser may go straight to the long address, and you never hear about it. The price of 302 is more traffic.',
      'Depois de um 301 o navegador pode ir direto ao endereço longo, e você nem fica sabendo. O preço do 302 é mais tráfego.',
    ),
  },
  {
    ask: p(
      'Codes are handed out as 1, 2, 3 and so on. What is the drawback?',
      'Os códigos são dados como 1, 2, 3 e assim por diante. Qual é a desvantagem?',
    ),
    right: p('Anybody can guess the links of others', 'Qualquer um adivinha os links dos outros'),
    wrong: [
      p('Two links could receive the same number', 'Dois links poderiam receber o mesmo número'),
      p('The numbers run out after a few days', 'Os números acabam depois de alguns dias'),
      p('A database cannot search for numbers', 'Um banco de dados não busca por números'),
    ],
    why: p(
      'Counting up is simple and never repeats. But trying the next number shows links that were meant to be private, and how many you have.',
      'Contar é simples e nunca repete. Mas testar o próximo número mostra links que deveriam ser privados, e quantos você tem.',
    ),
  },
  {
    ask: p(
      'Somebody creates a link, clicks it right away and gets "not found". A second later it works. What is the likely cause?',
      'Alguém cria um link, clica na hora e recebe "não encontrado". Um segundo depois funciona. Qual é a causa provável?',
    ),
    right: p('The replica did not have the link yet', 'A réplica ainda não tinha o link'),
    wrong: [
      p('The code was already used by another link', 'O código já era usado por outro link'),
      p('The cache was too full for a new link', 'O cache estava cheio demais para um link novo'),
      p('The long address was not a valid one', 'O endereço longo não era válido'),
    ],
    why: p(
      'This is replication lag. Put new links in the cache when they are created, or ask the primary before saying "not found".',
      'É o atraso de replicação. Coloque links novos no cache ao criá-los, ou pergunte ao primário antes de dizer "não encontrado".',
    ),
  },
  {
    ask: p(
      'You start with 20 clicks per second. What do you build first?',
      'Você começa com 20 cliques por segundo. O que construir primeiro?',
    ),
    right: p(
      'One server, one database and a unique index',
      'Um servidor, um banco e um índice único',
    ),
    wrong: [
      p(
        'Eight replicas behind a large shared cache',
        'Oito réplicas atrás de um grande cache compartilhado',
      ),
      p('A sharded database with consistent hashing', 'Um banco com sharding e consistent hashing'),
      p('A queue that creates the links one by one', 'Uma fila que cria os links um por um'),
    ],
    why: p(
      'One database handles this a hundred times over. Add the cache when reads grow, and it is easy to add later.',
      'Um banco dá conta disso com cem vezes de sobra. Adicione o cache quando as leituras crescerem, o que é fácil de fazer depois.',
    ),
  },
];
