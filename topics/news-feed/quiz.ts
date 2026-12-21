import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p('What is fan-out on write?', 'O que é fan-out na escrita?'),
    right: p(
      'Copying each new post into every follower’s feed',
      'Copiar cada post novo para o feed de cada seguidor',
    ),
    wrong: [
      p(
        'Collecting the posts at the moment somebody looks',
        'Juntar os posts no momento em que alguém olha o feed',
      ),
      p(
        'Writing each post to several databases as a backup',
        'Gravar cada post em vários bancos como backup dos dados',
      ),
      p(
        'Sending all of the posts to the most active readers',
        'Enviar todos os posts para os leitores mais ativos',
      ),
    ],
    why: p(
      'One post fans out into many copies. The work is done early so that opening a feed is quick.',
      'Um post se abre em muitas cópias. O trabalho é feito antes para que abrir o feed seja rápido.',
    ),
  },
  {
    ask: p('What is fan-out on read?', 'O que é fan-out na leitura?'),
    right: p('Building the feed when somebody opens it', 'Montar o feed quando alguém o abre'),
    wrong: [
      p('Building all feeds once during the night', 'Montar todos os feeds uma vez de madrugada'),
      p('Copying a post after its first reader', 'Copiar um post depois do primeiro leitor'),
      p('Showing everybody the very same feed', 'Mostrar exatamente o mesmo feed para todos'),
    ],
    why: p(
      'The post is stored once. Opening the app asks all the accounts you follow for their newest posts and sorts them.',
      'O post é guardado uma vez. Abrir o app consulta os posts mais novos de todas as contas que você segue e os ordena.',
    ),
  },
  {
    ask: p(
      'Which approach makes opening a feed fastest?',
      'Qual abordagem abre o feed mais rápido?',
    ),
    right: p('Fan-out on write', 'Fan-out na escrita'),
    wrong: [
      p('Fan-out on read', 'Fan-out na leitura'),
      p('Mixed, for everybody', 'Misto, para todo mundo'),
      p('They are all the same', 'São todas iguais'),
    ],
    why: p(
      'The list is ready and needs a single request. The others still have posts to collect and sort.',
      'A lista está pronta e exige um único pedido. As outras ainda têm posts para juntar e ordenar.',
    ),
  },
  {
    ask: p(
      'Why are the copies made by workers behind a queue?',
      'Por que as cópias são feitas por workers atrás de uma fila?',
    ),
    right: p(
      'So the author does not wait for all of them',
      'Para quem posta não esperar por todas elas',
    ),
    wrong: [
      p(
        'So that each follower receives several copies',
        'Para cada seguidor receber várias cópias do post',
      ),
      p(
        'So that the post is checked by a person first',
        'Para uma pessoa conferir o post antes de publicar',
      ),
      p(
        'So that old posts are removed from the feeds',
        'Para que os posts antigos sejam tirados dos feeds',
      ),
    ],
    why: p(
      'The post is saved at once and the app says "done". The copies follow in the next moments.',
      'O post é salvo na hora e o app diz "pronto". As cópias vêm nos instantes seguintes.',
    ),
  },
  {
    ask: p('What does a ready feed usually contain?', 'O que um feed pronto costuma guardar?'),
    right: p('The ids of recent posts, in order', 'Os ids dos posts recentes, em ordem'),
    wrong: [
      p('Every photo and video in full size', 'Toda foto e vídeo em tamanho real'),
      p('A list of all the user’s followers', 'Uma lista dos seguidores do usuário'),
      p('All of the posts since the account began', 'Todos os posts desde o início da conta'),
    ],
    why: p(
      'An id is tiny, and the post itself stays in one place. An edit or a delete then does not have to touch millions of feeds.',
      'Um id é minúsculo, e o post em si fica em um lugar só. Assim, editar ou apagar não precisa mexer em milhões de feeds.',
    ),
  },
  {
    ask: p(
      'What makes a celebrity a special case?',
      'O que torna uma celebridade um caso especial?',
    ),
    right: p('One post means millions of copies', 'Um post significa milhões de cópias'),
    wrong: [
      p('Their posts are longer than others', 'Os posts dela são mais longos que os outros'),
      p('They follow millions of accounts', 'Ela segue milhões de contas'),
      p('They read their feed all day long', 'Ela lê o próprio feed o dia todo'),
    ],
    why: p(
      'Most accounts have a few hundred followers. The average hides a few accounts that are thousands of times larger.',
      'A maioria das contas tem algumas centenas de seguidores. A média esconde umas poucas milhares de vezes maiores.',
    ),
  },
  {
    ask: p(
      'In the simulation, a celebrity posts with fan-out on write. Who has to wait?',
      'Na simulação, uma celebridade posta com fan-out na escrita. Quem precisa esperar?',
    ),
    right: p(
      'Everybody whose posts are behind it in the queue',
      'Todos cujos posts estão atrás dela na fila',
    ),
    wrong: [
      p(
        'Only the people who follow this one celebrity',
        'Só as pessoas que seguem essa celebridade',
      ),
      p(
        'Only the celebrity, until all copies are made',
        'Só a celebridade, até as cópias ficarem prontas',
      ),
      p(
        'Nobody, since the copies are made in parallel',
        'Ninguém, já que as cópias são feitas em paralelo',
      ),
    ],
    why: p(
      'The workers share one queue. A post from a small account waits behind five million copies that have nothing to do with it.',
      'Os workers dividem uma fila. Um post de uma conta pequena espera atrás de cinco milhões de cópias que não têm nada a ver com ele.',
    ),
  },
  {
    ask: p(
      'In the simulation, you switch to fan-out on read and a celebrity posts. Why does nothing line up?',
      'Na simulação, você muda para fan-out na leitura e uma celebridade posta. Por que nada entra na fila?',
    ),
    right: p('The post is stored once and not copied', 'O post é guardado uma vez e não é copiado'),
    wrong: [
      p('The workers are now many times faster', 'Os workers agora são muitas vezes mais rápidos'),
      p('Posts of celebrities are refused', 'Os posts de celebridades são recusados'),
      p('The copies are made during the night', 'As cópias são feitas durante a madrugada'),
    ],
    why: p(
      'The number of followers no longer matters for writing. The cost moved to the readers.',
      'O número de seguidores deixa de importar na escrita. O custo passou para quem lê.',
    ),
  },
  {
    ask: p(
      'In the simulation with fan-out on read, why do 20,000 feeds opened per second break it?',
      'Na simulação com fan-out na leitura, por que 20.000 feeds abertos por segundo derrubam o sistema?',
    ),
    right: p('Each one checks 200 accounts', 'Cada um consulta 200 contas'),
    wrong: [
      p('Each one creates 200 copies', 'Cada um cria 200 cópias'),
      p('Each one opens for 200 seconds', 'Cada um fica aberto 200 segundos'),
      p('Each one adds 200 new posts', 'Cada um adiciona 200 posts novos'),
    ],
    why: p(
      '20,000 × 200 = 4 million lookups per second, and the store can do 2 million.',
      '20.000 × 200 = 4 milhões de consultas por segundo, e o armazenamento faz 2 milhões.',
    ),
  },
  {
    ask: p(
      'In the simulation, what does the mixed approach do with a celebrity’s post?',
      'Na simulação, o que o misto faz com o post de uma celebridade?',
    ),
    right: p(
      'Stores it once and adds it when a feed is opened',
      'Guarda uma vez e junta quando um feed é aberto',
    ),
    wrong: [
      p(
        'Copies it to all followers, but at a slower pace',
        'Copia para todos os seguidores, mas em ritmo mais lento',
      ),
      p(
        'Copies it only to followers who are also celebrities',
        'Copia só para seguidores que também são celebridades',
      ),
      p(
        'Shows it to everybody, whether they follow or not',
        'Mostra para todo mundo, seguindo a conta ou não',
      ),
    ],
    why: p(
      'Posts from normal accounts are already in the feed. Looking up a handful of big accounts on top is cheap.',
      'Os posts de contas normais já estão no feed. Consultar além disso um punhado de contas grandes é barato.',
    ),
  },
  {
    ask: p(
      'In the simulation with fan-out on write, which setting has no effect on the queue?',
      'Na simulação com fan-out na escrita, qual ajuste não afeta a fila?',
    ),
    right: p('Feeds opened', 'Feeds abertos'),
    wrong: [
      p('New posts', 'Posts novos'),
      p('Followers per account', 'Seguidores por conta'),
      p('A celebrity posts', 'Uma celebridade posta'),
    ],
    why: p(
      'The queue is filled by posts times followers. Readers only fetch what is already prepared.',
      'A fila se enche com posts vezes seguidores. Quem lê só busca o que já está preparado.',
    ),
  },
  {
    ask: p(
      'In the simulation with fan-out on write, 500 posts per second and 1,000 followers each, the delay keeps growing. Why?',
      'Na simulação com fan-out na escrita, 500 posts por segundo e 1.000 seguidores cada, o atraso só cresce. Por quê?',
    ),
    right: p(
      'More copies are ordered than can be made',
      'São pedidas mais cópias do que dá para fazer',
    ),
    wrong: [
      p('The feeds are opened too often by readers', 'Os leitores abrem os feeds vezes demais'),
      p('The store runs out of space for new posts', 'O armazenamento fica sem espaço para posts'),
      p('The workers take breaks between two posts', 'Os workers fazem pausas entre dois posts'),
    ],
    why: p(
      '500 × 1,000 = 500,000 copies per second for workers that make 200,000. The queue never gets a chance to shrink.',
      '500 × 1.000 = 500.000 cópias por segundo para workers que fazem 200.000. A fila nunca tem chance de diminuir.',
    ),
  },
  {
    ask: p(
      '100 posts per second, 300 followers each. How many copies per second does fan-out on write make?',
      '100 posts por segundo, 300 seguidores cada. Quantas cópias por segundo o fan-out na escrita faz?',
    ),
    right: p('30,000', '30.000'),
    wrong: [same('400'), p('3,000', '3.000'), p('300,000', '300.000')],
    why: p(
      '100 × 300 = 30,000. Each post is written once per follower.',
      '100 × 300 = 30.000. Cada post é escrito uma vez por seguidor.',
    ),
  },
  {
    ask: p(
      'An account has 10 million followers, and workers make 500,000 copies per second. How long until a post reaches everybody?',
      'Uma conta tem 10 milhões de seguidores, e os workers fazem 500.000 cópias por segundo. Quanto demora até um post chegar a todos?',
    ),
    right: p('20 seconds', '20 segundos'),
    wrong: [
      p('2 seconds', '2 segundos'),
      p('5 seconds', '5 segundos'),
      p('200 seconds', '200 segundos'),
    ],
    why: p(
      '10,000,000 ÷ 500,000 = 20, if nothing else is waiting.',
      '10.000.000 ÷ 500.000 = 20, se não houver mais nada na fila.',
    ),
  },
  {
    ask: p(
      '4,000 feeds are opened per second, and each reader follows 250 accounts. How many lookups per second with fan-out on read?',
      'São abertos 4.000 feeds por segundo, e cada leitor segue 250 contas. Quantas consultas por segundo com fan-out na leitura?',
    ),
    right: p('1 million', '1 milhão'),
    wrong: [p('4,250', '4.250'), p('100,000', '100.000'), p('10 million', '10 milhões')],
    why: p('4,000 × 250 = 1,000,000.', '4.000 × 250 = 1.000.000.'),
  },
  {
    ask: p(
      'A feed keeps 500 post ids of 16 bytes each. How much memory do 100 million feeds need?',
      'Um feed guarda 500 ids de posts com 16 bytes cada. Quanta memória 100 milhões de feeds exigem?',
    ),
    right: same('800 GB'),
    wrong: [same('8 GB'), same('80 GB'), same('80 TB')],
    why: p(
      '500 × 16 = 8,000 bytes per feed. Times 100 million that is 800 billion bytes, spread over several machines.',
      '500 × 16 = 8.000 bytes por feed. Vezes 100 milhões, são 800 bilhões de bytes, divididos entre várias máquinas.',
    ),
  },
  {
    ask: p(
      'Half of the accounts have not been opened for a year. How do you save work with fan-out on write?',
      'Metade das contas não é aberta há um ano. Como poupar trabalho com fan-out na escrita?',
    ),
    right: p(
      'Skip them, and build their feed if they return',
      'Pular essas contas e montar o feed se voltarem',
    ),
    wrong: [
      p(
        'Copy the posts to them first, to be done with it',
        'Copiar os posts para elas primeiro, para acabar logo',
      ),
      p(
        'Delete the accounts and all of their followers',
        'Apagar as contas e todos os seguidores delas',
      ),
      p(
        'Move everybody else over to fan-out on read',
        'Passar todas as outras para fan-out na leitura',
      ),
    ],
    why: p(
      'Preparing something nobody looks at is wasted. One slow opening after a year is a fair price.',
      'Preparar algo que ninguém olha é desperdício. Uma abertura lenta depois de um ano é um preço justo.',
    ),
  },
  {
    ask: p(
      'A company tool has 200 users who post a few times a day. Which approach fits best?',
      'Uma ferramenta interna tem 200 usuários que postam poucas vezes por dia. Qual abordagem combina melhor?',
    ),
    right: p('On read, with one simple query', 'Na leitura, com uma consulta simples'),
    wrong: [
      p('On write, with a queue and workers', 'Na escrita, com uma fila e workers'),
      p('Mixed, with a list of big accounts', 'Misto, com uma lista de contas grandes'),
      p('A new database for each of the users', 'Um banco novo para cada usuário'),
    ],
    why: p(
      'The database can sort this in a moment. Ready feeds, queues and workers would only be more to look after.',
      'O banco ordena isso em um instante. Feeds prontos, filas e workers seriam só mais coisas para cuidar.',
    ),
  },
  {
    ask: p(
      'Somebody deletes a post that was copied to 3 million feeds. What is the practical way to hide it?',
      'Alguém apaga um post que foi copiado para 3 milhões de feeds. Qual é o jeito prático de escondê-lo?',
    ),
    right: p('Skip deleted posts when a feed is shown', 'Pular posts apagados ao mostrar o feed'),
    wrong: [
      p('Rebuild all the feeds from the beginning', 'Remontar todos os feeds desde o começo'),
      p(
        'Wait until the feeds are full of new posts',
        'Esperar os feeds se encherem de posts novos',
      ),
      p('Ask the followers to reload their feeds', 'Pedir aos seguidores que recarreguem o feed'),
    ],
    why: p(
      'The feed holds ids, and the post is looked up when shown. If it is gone, it is left out. The ids can be cleaned up later.',
      'O feed guarda ids, e o post é consultado ao ser mostrado. Se não existe mais, fica de fora. Os ids podem ser limpos depois.',
    ),
  },
  {
    ask: p(
      'How would you decide which accounts are "big" in a mixed system?',
      'Como decidir quais contas são "grandes" em um sistema misto?',
    ),
    right: p(
      'By the number of followers, then adjust by measuring',
      'Pelo número de seguidores, e ajustar medindo',
    ),
    wrong: [
      p(
        'By the number of posts they have written so far',
        'Pelo número de posts que escreveram até agora',
      ),
      p(
        'By the number of accounts that they follow',
        'Pelo número de contas que elas próprias seguem',
      ),
      p(
        'By how long ago each of the accounts was created',
        'Pela data em que cada uma das contas foi criada',
      ),
    ],
    why: p(
      'Followers decide how many copies a post costs. A lower limit shortens the queue but adds lookups to every read, so watch both.',
      'Os seguidores definem quantas cópias um post custa. Um limite menor encurta a fila mas soma consultas a cada leitura, então observe os dois.',
    ),
  },
];
