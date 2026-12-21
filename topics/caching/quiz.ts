import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p('What is a cache hit?', 'O que é um cache hit?'),
    right: p('The answer was found in the cache', 'A resposta foi encontrada no cache'),
    wrong: [
      p('The answer was found in the database', 'A resposta foi encontrada no banco'),
      p('The cache removed an old copy', 'O cache removeu uma cópia antiga'),
      p('The cache ran out of memory', 'O cache ficou sem memória'),
    ],
    why: p(
      'A hit is served from the cache. A miss has to go to the slower source.',
      'Um hit é respondido pelo cache. Um miss precisa ir até a fonte mais lenta.',
    ),
  },
  {
    ask: p(
      'What does the TTL of a cached item control?',
      'O que o TTL de um item no cache controla?',
    ),
    right: p('How long the copy may be used', 'Por quanto tempo a cópia pode ser usada'),
    wrong: [
      p('How large the copy is allowed to be', 'O tamanho máximo que a cópia pode ter'),
      p(
        'How long the database may take to answer',
        'Quanto tempo o banco pode levar para responder',
      ),
      p('How many users can read the copy', 'Quantos usuários podem ler a cópia'),
    ],
    why: p(
      'TTL means time to live. After it passes, the copy is treated as gone and the next request is a miss.',
      'TTL significa tempo de vida. Depois dele, a cópia é tratada como inexistente e a próxima requisição é um miss.',
    ),
  },
  {
    ask: p(
      'In cache-aside, what happens right after a miss?',
      'No cache-aside, o que acontece logo depois de um miss?',
    ),
    right: p(
      'The application reads the database and stores a copy',
      'A aplicação lê o banco e guarda uma cópia',
    ),
    wrong: [
      p(
        'The application returns an error and the user tries again',
        'A aplicação retorna um erro e o usuário tenta de novo',
      ),
      p(
        'The database pushes the row to the cache by itself',
        'O banco envia a linha para o cache por conta própria',
      ),
      p(
        'The cache waits for its next scheduled refresh',
        'O cache espera a próxima atualização programada',
      ),
    ],
    why: p(
      'In cache-aside the application does the work: check the cache, read the database on a miss, save the copy.',
      'No cache-aside quem trabalha é a aplicação: olha o cache, lê o banco no miss e salva a cópia.',
    ),
  },
  {
    ask: p(
      'Why is reading from a cache usually faster than from a database?',
      'Por que ler de um cache costuma ser mais rápido que ler do banco?',
    ),
    right: p(
      'It returns a ready answer from memory',
      'Ele devolve da memória uma resposta já pronta',
    ),
    wrong: [
      p(
        'It always runs on the user’s own device',
        'Ele sempre roda no dispositivo do próprio usuário',
      ),
      p('It compresses data better than a database', 'Ele comprime dados melhor que um banco'),
      p('It skips the network in every setup', 'Ele dispensa a rede em qualquer configuração'),
    ],
    why: p(
      'The value is already computed and sits in memory, so there is no query to plan and little or no disk to read. A shared cache is still reached over the network.',
      'O valor já está calculado e fica na memória, então não há consulta para planejar e quase nenhum disco para ler. Um cache compartilhado ainda é acessado pela rede.',
    ),
  },
  {
    ask: p('What is stale data?', 'O que são dados desatualizados (stale)?'),
    right: p('A copy that no longer matches the source', 'Uma cópia que não bate mais com a fonte'),
    wrong: [
      p('Data that nobody has requested for a day', 'Dados que ninguém pede há um dia'),
      p('Data damaged while being written to disk', 'Dados corrompidos ao serem gravados no disco'),
      p('A row that was deleted from the database', 'Uma linha que foi apagada do banco'),
    ],
    why: p(
      'If the source changes while a copy is still alive, readers of the copy see the old value until it expires or is removed.',
      'Se a fonte muda enquanto a cópia ainda vale, quem lê a cópia vê o valor antigo até ela expirar ou ser removida.',
    ),
  },
  {
    ask: p('What is a cold cache?', 'O que é um cache frio?'),
    right: p('One that is empty or nearly empty', 'Um cache vazio ou quase vazio'),
    wrong: [
      p('One that is switched off to save money', 'Um cache desligado para economizar'),
      p('One that stores only rarely used items', 'Um cache só com itens pouco usados'),
      p('One that keeps its data on a hard disk', 'Um cache que guarda os dados em disco'),
    ],
    why: p(
      'After a restart or a flush nothing is stored yet, so almost every request is a miss until the cache warms up.',
      'Depois de um reinício ou de ser esvaziado, nada está guardado ainda, e quase toda requisição é um miss até o cache aquecer.',
    ),
  },
  {
    ask: p(
      'In the simulation you flush the cache under heavy traffic. What happens to the database?',
      'Na simulação, você esvazia o cache com tráfego alto. O que acontece com o banco?',
    ),
    right: p(
      'It is hit by nearly all requests at once',
      'Recebe quase todas as requisições de uma vez',
    ),
    wrong: [
      p('It slows down only for new users', 'Fica lento só para usuários novos'),
      p('Nothing, because it holds the original data', 'Nada, porque ele tem os dados originais'),
      p(
        'It gets less traffic while the cache refills',
        'Recebe menos tráfego enquanto o cache enche',
      ),
    ],
    why: p(
      'With no copies left, every request becomes a miss. The database suddenly sees traffic the cache used to absorb.',
      'Sem cópias, toda requisição vira um miss. De repente o banco vê o tráfego que o cache absorvia.',
    ),
  },
  {
    ask: p(
      'Right after a flush, why can many queries for the same hot item reach the database?',
      'Logo após esvaziar o cache, por que várias consultas do mesmo item popular chegam ao banco?',
    ),
    right: p(
      'They all arrive before the first answer is stored',
      'Todas chegam antes de a primeira resposta ser guardada',
    ),
    wrong: [
      p(
        'The database refuses to answer the first query',
        'O banco se recusa a responder a primeira consulta',
      ),
      p('Each user has a separate copy of the item', 'Cada usuário tem uma cópia separada do item'),
      p('The TTL of a hot item is always shorter', 'O TTL de um item popular é sempre menor'),
    ],
    why: p(
      'Until the first query finishes, nothing is in the cache, so every request for that item misses too. This is a cache stampede.',
      'Até a primeira consulta terminar não há nada no cache, então toda requisição daquele item também é um miss. Isso é um cache stampede.',
    ),
  },
  {
    ask: p(
      'You switch from a few hot items to 100,000 items requested equally. Why does the hit rate collapse?',
      'Você troca poucos itens populares por 100.000 itens pedidos por igual. Por que a taxa de acerto despenca?',
    ),
    right: p(
      'Items are rarely requested again before they expire',
      'Um item raramente é pedido de novo antes de expirar',
    ),
    wrong: [
      p(
        'The cache deletes copies when traffic is even',
        'O cache apaga as cópias quando o tráfego é uniforme',
      ),
      p('Large numbers of items make the network slower', 'Muitos itens deixam a rede mais lenta'),
      p(
        'The database stops sending answers to the cache',
        'O banco para de enviar respostas ao cache',
      ),
    ],
    why: p(
      'A copy only pays off when somebody asks for it again in time. Caching works because real traffic is concentrated.',
      'Uma cópia só compensa quando alguém a pede de novo a tempo. O cache funciona porque o tráfego real é concentrado.',
    ),
  },
  {
    ask: p(
      'In the simulation, what does raising the TTL do?',
      'Na simulação, o que acontece ao aumentar o TTL?',
    ),
    right: p('More hits, and possibly older data', 'Mais hits, e dados possivelmente mais antigos'),
    wrong: [
      p('Fewer hits, and always fresher data', 'Menos hits, e dados sempre mais novos'),
      p('More hits, with no effect on freshness', 'Mais hits, sem efeito na atualidade dos dados'),
      p('Faster database queries for every miss', 'Consultas mais rápidas ao banco em cada miss'),
    ],
    why: p(
      'Copies live longer, so more requests find one. The same change lets an out-of-date copy survive longer.',
      'As cópias vivem mais, então mais requisições encontram uma. A mesma mudança deixa uma cópia antiga sobreviver por mais tempo.',
    ),
  },
  {
    ask: p(
      'When the database is over its limit, why does the average response time grow so much?',
      'Quando o banco passa do limite, por que o tempo médio de resposta cresce tanto?',
    ),
    right: p(
      'Queries spend most of their time waiting in line',
      'As consultas passam a maior parte do tempo na fila',
    ),
    wrong: [
      p('Each query reads more rows than before', 'Cada consulta lê mais linhas do que antes'),
      p('The cache takes longer to return a hit', 'O cache demora mais para devolver um hit'),
      p(
        'The API checks the cache twice per request',
        'A API olha o cache duas vezes por requisição',
      ),
    ],
    why: p(
      'The work per query is the same. What grows is the queue in front of it.',
      'O trabalho por consulta é o mesmo. O que cresce é a fila na frente dela.',
    ),
  },
  {
    ask: p(
      'Traffic is far below the database limit and you switch the cache off. What do you see?',
      'O tráfego está bem abaixo do limite do banco e você desliga o cache. O que acontece?',
    ),
    right: p('Slower answers, but no timeouts', 'Respostas mais lentas, mas sem estouro de tempo'),
    wrong: [
      p('Every request fails immediately', 'Toda requisição falha na hora'),
      p(
        'Faster answers, since there is one step less',
        'Respostas mais rápidas, com um passo a menos',
      ),
      p('The database refuses half of the requests', 'O banco recusa metade das requisições'),
    ],
    why: p(
      'The database can handle that load by itself. At low traffic a cache buys speed, not survival.',
      'O banco aguenta essa carga sozinho. Com pouco tráfego, o cache dá velocidade, não sobrevivência.',
    ),
  },
  {
    ask: p(
      'A site gets 1,000 requests per second with a 90% hit rate. How many reach the database?',
      'Um site recebe 1.000 requisições por segundo com 90% de acerto. Quantas chegam ao banco?',
    ),
    right: p('100 per second', '100 por segundo'),
    wrong: [
      p('10 per second', '10 por segundo'),
      p('900 per second', '900 por segundo'),
      p('90 per second', '90 por segundo'),
    ],
    why: p(
      'Only misses reach it: 10% of 1,000 is 100.',
      'Só os misses chegam: 10% de 1.000 são 100.',
    ),
  },
  {
    ask: p(
      'The hit rate drops from 98% to 96%, with the same traffic. What happens to the database load?',
      'A taxa de acerto cai de 98% para 96%, com o mesmo tráfego. O que acontece com a carga do banco?',
    ),
    right: p('It doubles', 'Dobra'),
    wrong: [
      p('It grows by 2%', 'Cresce 2%'),
      p('It grows by 20%', 'Cresce 20%'),
      p('It stays the same', 'Fica igual'),
    ],
    why: p(
      'Misses go from 2% to 4%. With a high hit rate, small drops matter a lot to the database.',
      'Os misses vão de 2% para 4%. Com taxa de acerto alta, quedas pequenas pesam muito para o banco.',
    ),
  },
  {
    ask: p(
      'A hit takes 2 ms and a miss takes 52 ms. With an 80% hit rate, what is the average?',
      'Um hit leva 2 ms e um miss leva 52 ms. Com 80% de acerto, qual é a média?',
    ),
    right: same('12 ms'),
    wrong: [same('27 ms'), same('42 ms'), same('10 ms')],
    why: p('0.8 × 2 + 0.2 × 52 = 1.6 + 10.4 = 12 ms.', '0,8 × 2 + 0,2 × 52 = 1,6 + 10,4 = 12 ms.'),
  },
  {
    ask: p(
      'The database handles 200 queries per second and traffic is 1,000 per second. Which hit rate is the minimum to stay within the limit?',
      'O banco aguenta 200 consultas por segundo e o tráfego é de 1.000 por segundo. Qual é a taxa de acerto mínima para ficar no limite?',
    ),
    right: same('80%'),
    wrong: [same('20%'), same('50%'), same('95%')],
    why: p(
      'At most 200 of 1,000 requests may miss. That is 20% misses, so 80% hits.',
      'No máximo 200 de 1.000 requisições podem ser miss. São 20% de misses, ou seja, 80% de hits.',
    ),
  },
  {
    ask: p(
      'A price must never be shown wrong at checkout. What is the safest choice?',
      'Um preço nunca pode aparecer errado no fechamento da compra. Qual é a escolha mais segura?',
    ),
    right: p(
      'Read the price from the database at that step',
      'Ler o preço direto do banco nesse passo',
    ),
    wrong: [
      p('Cache the price with a very long TTL', 'Guardar o preço no cache com um TTL bem longo'),
      p('Cache the price in each user’s browser', 'Guardar o preço no navegador de cada usuário'),
      p(
        'Add a second cache in front of the first',
        'Colocar um segundo cache na frente do primeiro',
      ),
    ],
    why: p(
      'Where being out of date has a real cost, go to the source. Caching still suits the catalogue pages.',
      'Quando um dado antigo custa caro, vá à fonte. O cache continua ótimo para as páginas do catálogo.',
    ),
  },
  {
    ask: p(
      'Thousands of copies were created at the same moment with the same TTL. What reduces the spike when they expire?',
      'Milhares de cópias foram criadas no mesmo instante com o mesmo TTL. O que reduz o pico quando elas expiram?',
    ),
    right: p(
      'Adding a small random amount to each TTL',
      'Somar um pequeno valor aleatório a cada TTL',
    ),
    wrong: [
      p('Flushing the cache just before they expire', 'Esvaziar o cache logo antes de expirarem'),
      p('Giving every copy exactly half of the TTL', 'Dar a todas as cópias metade exata do TTL'),
      p(
        'Sending expired items to a second database',
        'Enviar os itens expirados a um segundo banco',
      ),
    ],
    why: p(
      'Random variation (jitter) spreads the expirations out, so the misses arrive over time and not all together.',
      'A variação aleatória (jitter) espalha as expirações, e os misses chegam ao longo do tempo, não todos juntos.',
    ),
  },
  {
    ask: p('Which data gains the most from a cache?', 'Quais dados ganham mais com um cache?'),
    right: p(
      'Read very often and changed rarely',
      'Lidos com muita frequência e raramente alterados',
    ),
    wrong: [
      p('Written very often and rarely read', 'Gravados com muita frequência e raramente lidos'),
      p('Different on every single request', 'Diferentes a cada requisição'),
      p('Read once a month by one report', 'Lidos uma vez por mês por um relatório'),
    ],
    why: p(
      'Each copy is reused many times before it goes out of date.',
      'Cada cópia é reaproveitada muitas vezes antes de ficar desatualizada.',
    ),
  },
  {
    ask: p(
      'Your database only copes because of a 95% hit rate. What is the main risk?',
      'Seu banco só aguenta por causa de uma taxa de acerto de 95%. Qual é o maior risco?',
    ),
    right: p(
      'Losing the cache can take the whole site down',
      'Perder o cache pode derrubar o site inteiro',
    ),
    wrong: [
      p('The cache will gradually delete the database', 'O cache vai apagar o banco aos poucos'),
      p(
        'Users will notice that hits are slower',
        'Os usuários vão notar que os hits são mais lentos',
      ),
      p(
        'The database will become too small to query',
        'O banco vai ficar pequeno demais para consultar',
      ),
    ],
    why: p(
      'Without the cache, the database would get 20 times its usual load. Plan for it: replicate the cache, warm it up, or shed traffic.',
      'Sem o cache, o banco receberia 20 vezes a carga normal. Planeje isso: replique o cache, aqueça-o antes ou descarte tráfego.',
    ),
  },
];
