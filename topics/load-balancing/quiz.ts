import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p(
      'What is the main job of a load balancer?',
      'Qual é a principal tarefa de um load balancer?',
    ),
    right: p(
      'Spreading requests over several servers',
      'Distribuir requisições entre vários servidores',
    ),
    wrong: [
      p('Storing copies of the most popular pages', 'Guardar cópias das páginas mais populares'),
      p('Making every single request smaller', 'Deixar cada requisição menor'),
      p('Backing up the database every night', 'Fazer backup do banco toda noite'),
    ],
    why: p(
      'Users see one address. Behind it, any number of servers can share the work.',
      'Os usuários veem um endereço só. Atrás dele, qualquer número de servidores divide o trabalho.',
    ),
  },
  {
    ask: p('What is a health check?', 'O que é um health check?'),
    right: p(
      'A regular question to see if a server still answers',
      'Uma pergunta regular para ver se o servidor responde',
    ),
    wrong: [
      p(
        'A yearly inspection of the hardware by a technician',
        'Uma inspeção anual do equipamento feita por um técnico',
      ),
      p(
        'A test that users run before they open the website',
        'Um teste que os usuários fazem antes de abrir o site',
      ),
      p(
        'A report about how many people visited yesterday',
        'Um relatório de quantas pessoas visitaram ontem',
      ),
    ],
    why: p(
      'The balancer calls a small page such as /health every few seconds and stops using servers that fail it.',
      'O balanceador chama uma página pequena, como /health, a cada poucos segundos e para de usar quem falha.',
    ),
  },
  {
    ask: p('How does round robin choose a server?', 'Como o round robin escolhe um servidor?'),
    right: p('Each server gets a turn, in order', 'Cada servidor tem sua vez, em ordem'),
    wrong: [
      p('The fastest server always wins', 'O servidor mais rápido sempre ganha'),
      p('The user picks a server by name', 'O usuário escolhe o servidor pelo nome'),
      p('The newest server gets them all', 'O servidor mais novo recebe todas'),
    ],
    why: p(
      'It is simple and fair when servers and requests are alike. It does not look at how busy anybody is.',
      'É simples e justo quando servidores e requisições são parecidos. Ele não olha quem está ocupado.',
    ),
  },
  {
    ask: p('What does least connections look at?', 'O que o least connections observa?'),
    right: p(
      'Which server has the fewest open requests',
      'Qual servidor tem menos requisições abertas',
    ),
    wrong: [
      p('Which server was started the longest ago', 'Qual servidor foi ligado há mais tempo'),
      p('Which server has the most free disk space', 'Qual servidor tem mais espaço em disco'),
      p('Which server is nearest to the database', 'Qual servidor está mais perto do banco'),
    ],
    why: p(
      'Open requests pile up on servers that are slow, so the count works as a sign of how busy each one is.',
      'Requisições abertas se acumulam em servidores lentos, então a contagem mostra quem está ocupado.',
    ),
  },
  {
    ask: p(
      'Adding more servers behind a load balancer is called what?',
      'Como se chama adicionar mais servidores atrás de um load balancer?',
    ),
    right: p('Horizontal scaling', 'Escala horizontal'),
    wrong: [
      p('Vertical scaling', 'Escala vertical'),
      same('Sharding'),
      p('Replication lag', 'Atraso de replicação'),
    ],
    why: p(
      'Horizontal means more machines. Vertical means one bigger machine, which has a limit and is a single point of failure.',
      'Horizontal são mais máquinas. Vertical é uma máquina maior, que tem limite e é um ponto único de falha.',
    ),
  },
  {
    ask: p(
      'What does it mean that a server is stateless?',
      'O que significa um servidor ser stateless (sem estado)?',
    ),
    right: p('Any server can handle any request', 'Qualquer servidor atende qualquer requisição'),
    wrong: [
      p('The server has no operating system', 'O servidor não tem sistema operacional'),
      p('The server never uses a database', 'O servidor nunca usa banco de dados'),
      p('The server forgets its own address', 'O servidor esquece o próprio endereço'),
    ],
    why: p(
      'Sessions and files live somewhere shared, so it does not matter which server the next request reaches.',
      'Sessões e arquivos ficam em um lugar compartilhado, então tanto faz qual servidor recebe a próxima requisição.',
    ),
  },
  {
    ask: p(
      'In the simulation, you crash a server. Why do some requests fail for a while?',
      'Na simulação, você derruba um servidor. Por que algumas requisições falham por um tempo?',
    ),
    right: p('The balancer has not noticed yet', 'O balanceador ainda não percebeu'),
    wrong: [
      p('The other servers crash as well', 'Os outros servidores também caem'),
      p('The users are sent to a new address', 'Os usuários vão para outro endereço'),
      p('The balancer restarts itself first', 'O balanceador reinicia primeiro'),
    ],
    why: p(
      'It keeps sending requests there until the next health check fails.',
      'Ele continua mandando requisições para lá até o próximo health check falhar.',
    ),
  },
  {
    ask: p(
      'In the simulation, server 2 is slow and the method is round robin. What happens?',
      'Na simulação, o servidor 2 é lento e o método é round robin. O que acontece?',
    ),
    right: p('Requests pile up on server 2', 'Requisições se acumulam no servidor 2'),
    wrong: [
      p('Server 2 gets fewer requests', 'O servidor 2 recebe menos requisições'),
      p('All of the servers become slow', 'Todos os servidores ficam lentos'),
      p('Server 2 is taken out of use', 'O servidor 2 é retirado de uso'),
    ],
    why: p(
      'It still gets an equal share. The health check passes too, because a slow server does answer.',
      'Ele ainda recebe uma parte igual. O health check também passa, porque um servidor lento responde.',
    ),
  },
  {
    ask: p(
      'In the simulation, one server of four is slow. Why does the "95% answered within" time jump, while the average moves less?',
      'Na simulação, um servidor de quatro é lento. Por que o tempo de "95% respondidas em até" dispara, e a média muda menos?',
    ),
    right: p(
      'Most requests still go to fast servers',
      'A maioria ainda vai para servidores rápidos',
    ),
    wrong: [
      p('The average leaves out failed servers', 'A média ignora servidores com falha'),
      p('The 95% figure counts requests twice', 'O número de 95% conta tudo duas vezes'),
      p('The average is measured once a day', 'A média é medida uma vez por dia'),
    ],
    why: p(
      'An average hides a bad experience for a minority. Percentiles such as p95 show it.',
      'A média esconde a experiência ruim de uma minoria. Percentis como o p95 a mostram.',
    ),
  },
  {
    ask: p(
      'In the simulation, server 1 crashes under least connections. Why do nearly all requests fail until the check?',
      'Na simulação, o servidor 1 cai com least connections. Por que quase todas as requisições falham até o check?',
    ),
    right: p(
      'With nothing open, it looks like the best choice',
      'Sem nada aberto, ele parece a melhor escolha',
    ),
    wrong: [
      p(
        'The balancer sends each request to all the servers',
        'O balanceador envia cada requisição a todos os servidores',
      ),
      p(
        'Least connections turns off the other servers',
        'O least connections desliga os outros servidores',
      ),
      p(
        'The healthy servers wait for server 1 to return',
        'Os servidores saudáveis esperam o servidor 1 voltar',
      ),
    ],
    why: p(
      'A server that fails at once never builds up open requests. Real balancers also count recent errors to avoid this trap.',
      'Um servidor que falha na hora nunca acumula requisições abertas. Balanceadores reais também contam erros recentes para evitar essa armadilha.',
    ),
  },
  {
    ask: p(
      'In the simulation, what does a health check every second change, compared to every 10 seconds?',
      'Na simulação, o que muda com um health check por segundo, em vez de a cada 10 segundos?',
    ),
    right: p('Fewer requests fail after a crash', 'Menos requisições falham após uma queda'),
    wrong: [
      p('Servers crash less often', 'Os servidores caem com menos frequência'),
      p('Slow servers become faster', 'Servidores lentos ficam mais rápidos'),
      p('Each server takes more traffic', 'Cada servidor aguenta mais tráfego'),
    ],
    why: p(
      'The time to notice is shorter. The price is more check traffic, and more false alarms if one missed check is enough.',
      'O tempo para perceber é menor. O preço é mais tráfego de checks e mais alarmes falsos, se um check perdido já bastar.',
    ),
  },
  {
    ask: p(
      'In the simulation, server 1 is restarted. When does it get traffic again?',
      'Na simulação, o servidor 1 é religado. Quando ele volta a receber tráfego?',
    ),
    right: p(
      'After the next successful health check',
      'Depois do próximo health check bem-sucedido',
    ),
    wrong: [
      p('At the very moment it is switched on', 'No exato momento em que é ligado'),
      p('Only after all the other servers restart', 'Só depois que os outros servidores reiniciam'),
      p('When users reload the page by hand', 'Quando os usuários recarregam a página'),
    ],
    why: p(
      'The balancer only knows what the checks tell it, for good news as well as bad.',
      'O balanceador só sabe o que os checks contam, tanto para notícias boas quanto ruins.',
    ),
  },
  {
    ask: p(
      '300 requests per second go to 5 equal servers with round robin. How many does each one get?',
      '300 requisições por segundo vão para 5 servidores iguais com round robin. Quantas cada um recebe?',
    ),
    right: p('60 per second', '60 por segundo'),
    wrong: [
      p('300 per second', '300 por segundo'),
      p('50 per second', '50 por segundo'),
      p('75 per second', '75 por segundo'),
    ],
    why: p('300 ÷ 5 = 60.', '300 ÷ 5 = 60.'),
  },
  {
    ask: p(
      'Four servers run at 75% each. One crashes, and the others take over its work. How busy are they now?',
      'Quatro servidores rodam a 75% cada. Um cai, e os outros assumem o trabalho. Quão ocupados ficam?',
    ),
    right: same('100%'),
    wrong: [same('75%'), same('85%'), same('150%')],
    why: p(
      '4 × 75% = 300% of work for 3 servers. To survive a crash with four servers, stay well below 75%.',
      '4 × 75% = 300% de trabalho para 3 servidores. Para sobreviver a uma queda com quatro, fique bem abaixo de 75%.',
    ),
  },
  {
    ask: p(
      'Checks run every 5 seconds, and a server is removed after 3 failures in a row. How long can it get traffic after a crash?',
      'Os checks rodam a cada 5 segundos, e um servidor sai após 3 falhas seguidas. Por quanto tempo ele pode receber tráfego após cair?',
    ),
    right: p('Up to about 15 seconds', 'Até cerca de 15 segundos'),
    wrong: [
      p('Up to about 5 seconds', 'Até cerca de 5 segundos'),
      p('Up to about 3 seconds', 'Até cerca de 3 segundos'),
      p('Up to about 60 seconds', 'Até cerca de 60 segundos'),
    ],
    why: p(
      'Three checks, 5 seconds apart. Waiting for several failures avoids false alarms but delays the reaction.',
      'Três checks, com 5 segundos entre eles. Esperar várias falhas evita alarmes falsos, mas atrasa a reação.',
    ),
  },
  {
    ask: p(
      'A server handles 60 requests per second. You expect 500 per second and want to survive the loss of one server. What is the minimum?',
      'Um servidor atende 60 requisições por segundo. Você espera 500 por segundo e quer sobreviver à perda de um. Qual é o mínimo?',
    ),
    right: p('10 servers', '10 servidores'),
    wrong: [
      p('8 servers', '8 servidores'),
      p('9 servers', '9 servidores'),
      p('20 servers', '20 servidores'),
    ],
    why: p(
      '500 ÷ 60 = 8.3, so 9 are needed. One more covers the loss of any of them.',
      '500 ÷ 60 = 8,3, então são necessários 9. Mais um cobre a perda de qualquer um deles.',
    ),
  },
  {
    ask: p(
      'Some requests take 10 ms and others 10 seconds. Which method fits best?',
      'Algumas requisições levam 10 ms e outras 10 segundos. Qual método combina melhor?',
    ),
    right: same('Least connections'),
    wrong: [
      same('Round robin'),
      p('Random choice', 'Escolha ao acaso'),
      p('One server for all', 'Um servidor para tudo'),
    ],
    why: p(
      'Equal numbers of requests are not equal amounts of work here. Counting open requests takes that into account.',
      'Aqui, números iguais de requisições não são quantidades iguais de trabalho. Contar as abertas leva isso em conta.',
    ),
  },
  {
    ask: p(
      'Users are logged out at random after you add a second server. What is the likely cause?',
      'Usuários são deslogados ao acaso depois que você adiciona um segundo servidor. Qual é a causa provável?',
    ),
    right: p(
      'Sessions are kept in the memory of one server',
      'As sessões ficam na memória de um servidor',
    ),
    wrong: [
      p('The load balancer deletes the passwords', 'O load balancer apaga as senhas'),
      p(
        'The second server has a slower processor',
        'O segundo servidor tem processador mais lento',
      ),
      p('The health check signs in as each user', 'O health check entra como cada usuário'),
    ],
    why: p(
      'The other server has never heard of that session. Move sessions to a shared store, or into a signed token.',
      'O outro servidor nunca ouviu falar daquela sessão. Leve as sessões para um lugar compartilhado ou para um token assinado.',
    ),
  },
  {
    ask: p(
      'Your only load balancer is now the weakest point. What do you do?',
      'Seu único load balancer agora é o ponto mais frágil. O que fazer?',
    ),
    right: p('Run a second one that can take over', 'Ter um segundo que possa assumir'),
    wrong: [
      p('Remove it and use one large server', 'Removê-lo e usar um servidor grande'),
      p('Make its health checks less frequent', 'Deixar os health checks mais raros'),
      p('Move the database onto the same machine', 'Colocar o banco na mesma máquina'),
    ],
    why: p(
      'Two balancers can share one address, and the spare takes over if the first stops. Cloud providers do this for you.',
      'Dois balanceadores podem dividir um endereço, e o reserva assume se o primeiro parar. Provedores de nuvem fazem isso por você.',
    ),
  },
  {
    ask: p(
      'The health check only tests whether the server is on. The database behind it is down. What is the danger?',
      'O health check só testa se o servidor está ligado. O banco atrás dele caiu. Qual é o perigo?',
    ),
    right: p(
      'Servers look healthy while every request fails',
      'Servidores parecem saudáveis e tudo falha',
    ),
    wrong: [
      p('The balancer switches off the database', 'O balanceador desliga o banco'),
      p('The check repairs the database too late', 'O check conserta o banco tarde demais'),
      p('The servers begin to store the data', 'Os servidores começam a guardar os dados'),
    ],
    why: p(
      'A check should test what matters. But careful: if every server fails it together, the balancer has nobody left to use.',
      'Um check deve testar o que importa. Mas cuidado: se todos falham juntos, o balanceador fica sem ninguém para usar.',
    ),
  },
];
