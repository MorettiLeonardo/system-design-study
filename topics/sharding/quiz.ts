import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p('What is a shard?', 'O que é um shard?'),
    right: p(
      'One part of the data, on its own database',
      'Uma parte dos dados, em um banco próprio',
    ),
    wrong: [
      p(
        'A full copy of the data on another machine',
        'Uma cópia completa dos dados em outra máquina',
      ),
      p('A temporary copy of the popular data', 'Uma cópia temporária dos dados populares'),
      p('A broken piece of a damaged database', 'Um pedaço quebrado de um banco danificado'),
    ],
    why: p(
      'Each shard holds different rows. A full copy is a replica, which solves another problem.',
      'Cada shard guarda linhas diferentes. Uma cópia completa é uma réplica, que resolve outro problema.',
    ),
  },
  {
    ask: p('What is a shard key?', 'O que é uma shard key?'),
    right: p('The field that decides where a row lives', 'O campo que decide onde mora uma linha'),
    wrong: [
      p('The password that opens each database', 'A senha que abre cada banco de dados'),
      p('The number of shards in the system', 'O número de shards no sistema'),
      p('The first row stored on every shard', 'A primeira linha gravada em cada shard'),
    ],
    why: p(
      'For example the user id. Every query that includes it can go straight to one shard.',
      'Por exemplo, o id do usuário. Toda consulta que o inclui pode ir direto a um shard.',
    ),
  },
  {
    ask: p('What is the main reason to shard?', 'Qual é o principal motivo para fazer sharding?'),
    right: p(
      'One machine cannot hold the data or the writes',
      'Uma máquina não aguenta os dados ou as escritas',
    ),
    wrong: [
      p(
        'To keep a spare copy in case a disk breaks',
        'Ter uma cópia de reserva se um disco quebrar',
      ),
      p('To make joins between tables much simpler', 'Tornar os joins entre tabelas mais simples'),
      p('To avoid having to back up the database', 'Evitar ter que fazer backup do banco'),
    ],
    why: p(
      'If reads are the problem, replicas and caches are easier. Sharding is for size and for writes.',
      'Se o problema são as leituras, réplicas e caches são mais fáceis. Sharding é para tamanho e escritas.',
    ),
  },
  {
    ask: p(
      'How does sharding by range assign keys?',
      'Como o sharding por faixa distribui as chaves?',
    ),
    right: p('Neighbouring keys go to the same shard', 'Chaves vizinhas vão para o mesmo shard'),
    wrong: [
      p('Each key goes to a randomly chosen shard', 'Cada chave vai para um shard sorteado'),
      p('Every key is stored on all of the shards', 'Toda chave fica em todos os shards'),
      p('The largest rows go to the first shard', 'As maiores linhas vão para o primeiro shard'),
    ],
    why: p(
      'For example A to F on one, G to M on the next. Reading a run of neighbours touches a single shard.',
      'Por exemplo, A a F em um, G a M no próximo. Ler uma sequência de vizinhas toca um shard só.',
    ),
  },
  {
    ask: p(
      'What does a hash function do for sharding?',
      'O que uma função de hash faz pelo sharding?',
    ),
    right: p(
      'Scatters keys evenly, always the same way',
      'Espalha as chaves por igual, sempre do mesmo jeito',
    ),
    wrong: [
      p(
        'Encrypts keys so that nobody can read them',
        'Criptografa as chaves para ninguém conseguir ler',
      ),
      p(
        'Sorts keys from the oldest to the newest one',
        'Ordena as chaves da mais antiga para a mais nova',
      ),
      p(
        'Compresses each key to make rows smaller',
        'Comprime cada chave para as linhas ficarem menores',
      ),
    ],
    why: p(
      'The same key always gives the same number, so any router finds it. Neighbours end up far apart.',
      'A mesma chave sempre dá o mesmo número, então qualquer roteador a encontra. Vizinhas vão parar longe.',
    ),
  },
  {
    ask: p('What is a hot shard?', 'O que é um shard quente?'),
    right: p(
      'A shard with far more traffic than the others',
      'Um shard com muito mais tráfego que os outros',
    ),
    wrong: [
      p(
        'A shard that was added to the system most recently',
        'O shard adicionado mais recentemente ao sistema',
      ),
      p(
        'A shard that keeps all of its data in memory',
        'Um shard que mantém todos os dados na memória',
      ),
      p(
        'A shard whose machine is short of disk space',
        'Um shard cuja máquina está com pouco espaço em disco',
      ),
    ],
    why: p(
      'The whole system is as strong as its busiest shard. The idle ones cannot help.',
      'O sistema todo é tão forte quanto o shard mais ocupado. Os ociosos não podem ajudar.',
    ),
  },
  {
    ask: p(
      'In the simulation, 4 shards become 5 with hash modulo. How many keys move?',
      'Na simulação, 4 shards viram 5 com hash módulo. Quantas chaves se movem?',
    ),
    right: p('About 80%', 'Cerca de 80%'),
    wrong: [
      p('About 20%', 'Cerca de 20%'),
      p('About 5%', 'Cerca de 5%'),
      p('About 50%', 'Cerca de 50%'),
    ],
    why: p(
      'A key stays only if its remainder is the same when divided by 4 and by 5. That happens for 1 in 5.',
      'Uma chave só fica se o resto for o mesmo na divisão por 4 e por 5. Isso acontece com 1 em cada 5.',
    ),
  },
  {
    ask: p(
      'In the simulation, 4 shards become 5 with consistent hashing. Where do the moved keys go?',
      'Na simulação, 4 shards viram 5 com consistent hashing. Para onde vão as chaves movidas?',
    ),
    right: p('All of them go to the new shard', 'Todas vão para o shard novo'),
    wrong: [
      p('They are spread over all five shards', 'Espalham-se pelos cinco shards'),
      p('They swap places between old shards', 'Trocam de lugar entre os shards antigos'),
      p('They all go to the first shard', 'Todas vão para o primeiro shard'),
    ],
    why: p(
      'The new shard takes a slice from each of the others. Nothing moves between the old ones.',
      'O shard novo pega uma fatia de cada um dos outros. Nada se move entre os antigos.',
    ),
  },
  {
    ask: p(
      'In the simulation, you shard by range and the newest keys are popular. What do you see?',
      'Na simulação, você divide por faixa e as chaves mais novas são populares. O que acontece?',
    ),
    right: p(
      'The last shard overflows, the others rest',
      'O último shard transborda, os outros descansam',
    ),
    wrong: [
      p('All of the shards overflow together', 'Todos os shards transbordam juntos'),
      p(
        'The first shard overflows, others rest',
        'O primeiro shard transborda, os outros descansam',
      ),
      p('The keys spread out by themselves', 'As chaves se espalham sozinhas'),
    ],
    why: p(
      'New keys are neighbours, so they live together. Dates and growing ids are risky as range keys.',
      'Chaves novas são vizinhas, então moram juntas. Datas e ids crescentes são arriscados como chave por faixa.',
    ),
  },
  {
    ask: p(
      'In the simulation, a celebrity key is popular and you go from 4 to 8 shards. Why does it stay overloaded?',
      'Na simulação, uma chave celebridade é popular e você vai de 4 para 8 shards. Por que continua sobrecarregado?',
    ),
    right: p('One key always lives on one shard', 'Uma chave sempre mora em um shard só'),
    wrong: [
      p('More shards make each one slower', 'Mais shards deixam cada um mais lento'),
      p('The router sends it to all shards', 'O roteador a envia a todos os shards'),
      p('The new shards are still empty', 'Os shards novos ainda estão vazios'),
    ],
    why: p(
      'Splitting separates keys from each other, but it cannot split one key. Use a cache or spread copies of that key.',
      'Dividir separa as chaves umas das outras, mas não divide uma chave. Use um cache ou espalhe cópias dela.',
    ),
  },
  {
    ask: p(
      'In the simulation with even traffic and hashing, why are the shards not exactly equal?',
      'Na simulação, com tráfego uniforme e hash, por que os shards não ficam exatamente iguais?',
    ),
    right: p('A hash spreads keys evenly only on average', 'O hash só espalha por igual na média'),
    wrong: [
      p('Some shards are slower than the others', 'Alguns shards são mais lentos que os outros'),
      p('The router prefers the first shard', 'O roteador prefere o primeiro shard'),
      p('Large keys count more than small ones', 'Chaves grandes contam mais que pequenas'),
    ],
    why: p(
      'It is like throwing dice. Giving each shard many points on the circle, called virtual nodes, evens it out.',
      'É como jogar dados. Dar a cada shard muitos pontos no círculo, chamados nós virtuais, equilibra.',
    ),
  },
  {
    ask: p(
      'Why does moving most of the keys hurt a running system?',
      'Por que mover a maioria das chaves prejudica um sistema no ar?',
    ),
    right: p(
      'Copying uses the same machines that serve users',
      'A cópia usa as mesmas máquinas que atendem usuários',
    ),
    wrong: [
      p(
        'Moved keys lose the values they had before',
        'Chaves movidas perdem os valores que tinham antes',
      ),
      p('Users must sign up again after a move', 'Usuários precisam se cadastrar de novo'),
      p('Moved keys can never be moved again', 'Chaves movidas nunca mais podem se mover'),
    ],
    why: p(
      'Disks and network are busy copying, and during the move the router must know where each key is right now.',
      'Discos e rede ficam ocupados copiando, e durante a mudança o roteador precisa saber onde cada chave está agora.',
    ),
  },
  {
    ask: p(
      'A key has the hash 27 and there are 4 shards, numbered 0 to 3. Where does it go with hash modulo?',
      'Uma chave tem hash 27 e há 4 shards, numerados de 0 a 3. Para onde ela vai com hash módulo?',
    ),
    right: same('Shard 3'),
    wrong: [same('Shard 0'), same('Shard 1'), same('Shard 2')],
    why: p('27 ÷ 4 = 6 with a remainder of 3.', '27 ÷ 4 = 6, com resto 3.'),
  },
  {
    ask: p(
      'With consistent hashing, about how many keys move when 9 shards become 10?',
      'Com consistent hashing, quantas chaves se movem quando 9 shards viram 10?',
    ),
    right: p('About 10%', 'Cerca de 10%'),
    wrong: [
      p('About 90%', 'Cerca de 90%'),
      p('About 50%', 'Cerca de 50%'),
      p('About 1%', 'Cerca de 1%'),
    ],
    why: p(
      'The new shard takes its fair share, which is 1 of 10. With hash modulo about 90% would move.',
      'O shard novo pega sua parte justa, que é 1 de 10. Com hash módulo, cerca de 90% se moveriam.',
    ),
  },
  {
    ask: p(
      'You have 12 TB of data and want at most 2 TB on each shard, with room to double. How many shards do you start with?',
      'Você tem 12 TB e quer no máximo 2 TB por shard, com espaço para dobrar. Com quantos shards começar?',
    ),
    right: same('12'),
    wrong: [same('6'), same('24'), same('4')],
    why: p(
      'Doubling gives 24 TB. 24 ÷ 2 = 12 shards, each one half full at the start.',
      'Dobrando, são 24 TB. 24 ÷ 2 = 12 shards, cada um pela metade no início.',
    ),
  },
  {
    ask: p(
      'Each shard handles 300 queries per second. One key alone gets 450. How many shards make it fit?',
      'Cada shard aguenta 300 consultas por segundo. Uma única chave recebe 450. Quantos shards resolvem?',
    ),
    right: p('No number of shards does', 'Nenhum número de shards resolve'),
    wrong: [
      p('Two shards are enough', 'Dois shards bastam'),
      p('At least five shards', 'Pelo menos cinco shards'),
      p('Exactly eight shards', 'Exatamente oito shards'),
    ],
    why: p(
      'The key sits on a single shard, whatever their number. Cache it, or store it under several names and read any of them.',
      'A chave fica em um único shard, seja qual for o número deles. Use cache, ou guarde-a com vários nomes e leia qualquer um.',
    ),
  },
  {
    ask: p(
      'A shop looks up orders mostly by customer. Which shard key fits best?',
      'Uma loja busca pedidos quase sempre por cliente. Qual shard key combina melhor?',
    ),
    right: p('The customer id', 'O id do cliente'),
    wrong: [
      p('The order date', 'A data do pedido'),
      p('The order status', 'O status do pedido'),
      p('The order total', 'O valor do pedido'),
    ],
    why: p(
      'All orders of one customer are on one shard, and customers spread well. A status has few values, and dates pile up on the newest shard.',
      'Todos os pedidos de um cliente ficam em um shard, e clientes se espalham bem. Status tem poucos valores, e datas se acumulam no shard mais novo.',
    ),
  },
  {
    ask: p(
      'Data is sharded by user id. What happens to the query "the 10 best-selling products"?',
      'Os dados são divididos por id do usuário. O que acontece com a consulta "os 10 produtos mais vendidos"?',
    ),
    right: p('It has to ask every shard and merge', 'Precisa consultar todos os shards e juntar'),
    wrong: [
      p('It runs faster than on one database', 'Roda mais rápido que em um banco só'),
      p('It goes to a single shard, as always', 'Vai a um único shard, como sempre'),
      p('It becomes impossible to answer', 'Passa a ser impossível de responder'),
    ],
    why: p(
      'The answer is spread over all users. This is called scatter-gather, and it is as slow as the slowest shard.',
      'A resposta está espalhada por todos os usuários. Isso se chama scatter-gather, e é tão lento quanto o shard mais lento.',
    ),
  },
  {
    ask: p(
      'Your database is slow because of many repeated reads. What should you try before sharding?',
      'Seu banco está lento por causa de muitas leituras repetidas. O que tentar antes do sharding?',
    ),
    right: p('Indexes, a cache and read replicas', 'Índices, um cache e réplicas de leitura'),
    wrong: [
      p('Twice as many shards as you need', 'O dobro dos shards necessários'),
      p('A shorter key for every table', 'Uma chave mais curta em cada tabela'),
      p('Deleting the rows people read most', 'Apagar as linhas mais lidas'),
    ],
    why: p(
      'They are cheaper and easy to undo. Sharding changes how the whole application talks to its data.',
      'São mais baratos e fáceis de desfazer. Sharding muda como a aplicação inteira fala com os dados.',
    ),
  },
  {
    ask: p(
      'You often read all measurements of one sensor for one day, in order. Which rule helps, if the sensor id comes first in the key?',
      'Você lê muito todas as medições de um sensor em um dia, em ordem. Qual regra ajuda, se o id do sensor vem primeiro na chave?',
    ),
    right: p('By range, since neighbours stay together', 'Por faixa, já que vizinhas ficam juntas'),
    wrong: [
      p('By hash of the full key, to scatter rows', 'Por hash da chave toda, para espalhar'),
      p('At random, so that no shard is hot', 'Ao acaso, para nenhum shard esquentar'),
      p('Any rule, as they all read the same way', 'Qualquer uma, pois todas leem igual'),
    ],
    why: p(
      'The rows are next to each other on one shard. Starting the key with the sensor also keeps new data from landing in one place.',
      'As linhas ficam lado a lado em um shard. Começar a chave pelo sensor também evita que os dados novos caiam todos no mesmo lugar.',
    ),
  },
];
