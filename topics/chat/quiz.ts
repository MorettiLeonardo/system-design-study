import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p(
      'Why does a chat app keep a connection open?',
      'Por que um app de chat mantém uma conexão aberta?',
    ),
    right: p(
      'So the server can send without being asked',
      'Para o servidor poder enviar sem ninguém pedir',
    ),
    wrong: [
      p(
        'So that messages take up less space on the disk',
        'Para as mensagens ocuparem menos espaço no disco',
      ),
      p(
        'So the phone does not have to store a password',
        'Para o celular não precisar guardar uma senha',
      ),
      p(
        'So that two people cannot write at the same time',
        'Para duas pessoas não escreverem ao mesmo tempo',
      ),
    ],
    why: p(
      'With normal requests the server can only answer. A new message would wait until the phone asks again.',
      'Com requisições normais o servidor só pode responder. Uma mensagem nova esperaria até o celular perguntar de novo.',
    ),
  },
  {
    ask: p('What is a WebSocket?', 'O que é um WebSocket?'),
    right: p(
      'An open connection both sides can send on',
      'Uma conexão aberta em que os dois lados enviam',
    ),
    wrong: [
      p(
        'A special plug that connects servers together',
        'Um conector especial que liga servidores entre si',
      ),
      p(
        'A database made for storing short messages',
        'Um banco de dados feito para mensagens curtas',
      ),
      p(
        'A file with all the messages of one person',
        'Um arquivo com todas as mensagens de uma pessoa',
      ),
    ],
    why: p(
      'It begins as a normal HTTP request and then stays open, so either side can speak at any time.',
      'Começa como uma requisição HTTP normal e depois continua aberta, então qualquer lado fala a qualquer hora.',
    ),
  },
  {
    ask: p('What is polling?', 'O que é polling?'),
    right: p(
      'Asking again and again if there is something new',
      'Perguntar várias vezes se há algo novo',
    ),
    wrong: [
      p(
        'Sending one message to a large number of people',
        'Enviar uma mensagem para um grande número de pessoas',
      ),
      p(
        'Letting users vote on which feature comes next',
        'Deixar os usuários votarem na próxima função',
      ),
      p(
        'Closing connections that nobody is using now',
        'Fechar as conexões que ninguém está usando agora',
      ),
    ],
    why: p(
      'It is simple, but most answers are "nothing new", and a message waits until the next question.',
      'É simples, mas a maioria das respostas é "nada novo", e a mensagem espera até a próxima pergunta.',
    ),
  },
  {
    ask: p(
      'What happens to a message for somebody who is offline?',
      'O que acontece com uma mensagem para alguém offline?',
    ),
    right: p(
      'It is stored until they connect again',
      'Fica guardada até a pessoa conectar de novo',
    ),
    wrong: [
      p('It is sent back to the person who wrote it', 'Volta para a pessoa que a escreveu'),
      p(
        'It goes around the servers until they return',
        'Fica circulando entre os servidores até ela voltar',
      ),
      p(
        'It is deleted, and the writer is told about it',
        'É apagada, e quem escreveu recebe um aviso',
      ),
    ],
    why: p(
      'The store is the safe place. Many systems save every message first and deliver it afterwards, so a crash loses nothing.',
      'O armazenamento é o lugar seguro. Muitos sistemas salvam toda mensagem antes e entregam depois, então uma queda não perde nada.',
    ),
  },
  {
    ask: p(
      'Ana is connected to server 1 and Bia to server 3. What does the system need so Ana can write to Bia?',
      'Ana está conectada ao servidor 1 e Bia ao servidor 3. O que o sistema precisa para Ana escrever para Bia?',
    ),
    right: p(
      'A record of which server holds each person',
      'Um registro de qual servidor segura cada pessoa',
    ),
    wrong: [
      p(
        'A rule that friends must use the same server',
        'Uma regra para amigos usarem o mesmo servidor',
      ),
      p(
        'A second connection from Ana’s phone to server 3',
        'Uma segunda conexão do celular de Ana ao servidor 3',
      ),
      p(
        'A copy of all the connections on every server',
        'Uma cópia de todas as conexões em cada servidor',
      ),
    ],
    why: p(
      'Server 1 looks up Bia, finds server 3 and passes the message on. The connection itself cannot be shared or copied.',
      'O servidor 1 procura Bia, encontra o servidor 3 e repassa a mensagem. A conexão em si não pode ser dividida nem copiada.',
    ),
  },
  {
    ask: p(
      'Why is a chat server harder to replace than a normal web server?',
      'Por que um servidor de chat é mais difícil de trocar que um servidor web comum?',
    ),
    right: p(
      'It holds connections that break when it stops',
      'Ele segura conexões que caem quando ele para',
    ),
    wrong: [
      p(
        'It needs a special kind of processor to run',
        'Ele precisa de um tipo especial de processador',
      ),
      p(
        'It is the only one that knows the passwords',
        'Ele é o único que conhece as senhas de todos',
      ),
      p(
        'It cannot be placed behind a load balancer',
        'Ele não pode ficar atrás de um load balancer',
      ),
    ],
    why: p(
      'A web server can be swapped between two requests. Here every person on that machine has to connect again.',
      'Um servidor web pode ser trocado entre duas requisições. Aqui cada pessoa naquela máquina precisa conectar de novo.',
    ),
  },
  {
    ask: p(
      'In the simulation, one of four servers crashes. Why does it take many seconds until everybody is back?',
      'Na simulação, um de quatro servidores cai. Por que leva muitos segundos até todos voltarem?',
    ),
    right: p(
      'Opening connections is limited per second',
      'Abrir conexões tem um limite por segundo',
    ),
    wrong: [
      p('The phones do not notice that it crashed', 'Os celulares não percebem que ele caiu'),
      p('The other servers have no room for them', 'Os outros servidores não têm espaço para eles'),
      p(
        'Their messages have to be delivered first',
        'As mensagens deles precisam ser entregues antes',
      ),
    ],
    why: p(
      'Holding a connection is cheap. Opening one means agreeing on encryption and signing in, which is real work.',
      'Segurar uma conexão é barato. Abrir uma exige combinar a criptografia e fazer login, o que dá trabalho.',
    ),
  },
  {
    ask: p(
      'In the simulation, why does a random wait bring people back sooner?',
      'Na simulação, por que uma espera aleatória traz as pessoas de volta mais cedo?',
    ),
    right: p(
      'Servers stop wasting work on failed attempts',
      'Os servidores param de gastar trabalho com falhas',
    ),
    wrong: [
      p(
        'Phones with a random wait connect to more servers',
        'Celulares com espera aleatória conectam a mais servidores',
      ),
      p(
        'The crashed server gets the time to start again',
        'O servidor que caiu ganha tempo para ligar de novo',
      ),
      p(
        'Some of the people give up and do not come back',
        'Uma parte das pessoas desiste e não volta mais',
      ),
    ],
    why: p(
      'When 50,000 try at once, most fail halfway and try again. Spread out, nearly every attempt succeeds the first time.',
      'Quando 50.000 tentam juntos, a maioria falha no meio e tenta de novo. Espalhadas, quase todas as tentativas dão certo de primeira.',
    ),
  },
  {
    ask: p(
      'In the simulation, the crashed server comes back but stays empty. Why?',
      'Na simulação, o servidor que caiu volta, mas continua vazio. Por quê?',
    ),
    right: p('Open connections stay where they are', 'Conexões abertas ficam onde estão'),
    wrong: [
      p('It is still marked as out of order', 'Ele ainda está marcado como quebrado'),
      p('It only takes offline messages now', 'Ele agora só recebe mensagens offline'),
      p('The other servers refuse to share', 'Os outros servidores não querem dividir'),
    ],
    why: p(
      'Only new connections can go there. Some systems ask a few phones at a time to reconnect, to even things out.',
      'Só conexões novas podem ir para lá. Alguns sistemas pedem que alguns celulares por vez reconectem, para equilibrar.',
    ),
  },
  {
    ask: p(
      'In the simulation, you jump to 300,000 people without a random wait. There is room, yet it never recovers. Why?',
      'Na simulação, você pula para 300.000 pessoas sem espera aleatória. Há espaço, mas nunca se recupera. Por quê?',
    ),
    right: p(
      'Overloaded servers drop people, who try again too',
      'Servidores sobrecarregados derrubam gente, que tenta de novo',
    ),
    wrong: [
      p(
        'Every server has a fixed limit of 50,000 connections',
        'Cada servidor tem um limite fixo de 50.000 conexões abertas',
      ),
      p(
        'The message store is full and blocks new connections',
        'O armazenamento de mensagens encheu e bloqueia as conexões',
      ),
      p(
        'People who are refused once are not allowed back in',
        'Quem é recusado uma vez não tem permissão para voltar mais',
      ),
    ],
    why: p(
      'The storm feeds itself: attempts cause drops, and drops cause attempts. Something has to slow the attempts down.',
      'A tempestade se alimenta: tentativas causam quedas, e quedas causam tentativas. Algo precisa desacelerar as tentativas.',
    ),
  },
  {
    ask: p(
      'In the simulation, more messages go to people who are offline. Which reading grows?',
      'Na simulação, mais mensagens vão para pessoas offline. Qual leitura cresce?',
    ),
    right: p('Stored for later', 'Guardadas para depois'),
    wrong: [
      p('Messages sent', 'Mensagens enviadas'),
      p('Trying to connect', 'Tentando conectar'),
      p('People connected', 'Pessoas conectadas'),
    ],
    why: p(
      'The same number of messages is written. More of them have to wait in storage for their reader.',
      'O número de mensagens escritas é o mesmo. Mais delas precisam esperar guardadas por quem vai ler.',
    ),
  },
  {
    ask: p(
      'In the simulation, "Messages sent" falls right after a crash. Why?',
      'Na simulação, "Mensagens enviadas" cai logo após uma queda. Por quê?',
    ),
    right: p(
      'People without a connection cannot send',
      'Quem está sem conexão não consegue enviar',
    ),
    wrong: [
      p('The other servers delete some messages', 'Os outros servidores apagam mensagens'),
      p(
        'Messages are only counted once a minute',
        'As mensagens só são contadas uma vez por minuto',
      ),
      p('The message store has to be emptied first', 'O armazenamento precisa ser esvaziado antes'),
    ],
    why: p(
      'A good app keeps those messages on the phone and sends them after it reconnects.',
      'Um bom app guarda essas mensagens no celular e as envia depois de reconectar.',
    ),
  },
  {
    ask: p(
      'A server holds 100,000 connections. You expect 450,000 people and want to survive the loss of one server. How many do you need?',
      'Um servidor segura 100.000 conexões. Você espera 450.000 pessoas e quer sobreviver à perda de um servidor. Quantos são necessários?',
    ),
    right: same('6'),
    wrong: [same('4'), same('5'), same('9')],
    why: p(
      '450,000 ÷ 100,000 = 4.5, so 5 are needed. One more covers a crash.',
      '450.000 ÷ 100.000 = 4,5, então são necessários 5. Mais um cobre uma queda.',
    ),
  },
  {
    ask: p(
      '300,000 people write 2 messages per minute each. How many messages per second?',
      '300.000 pessoas escrevem 2 mensagens por minuto cada. Quantas mensagens por segundo?',
    ),
    right: p('10,000', '10.000'),
    wrong: [p('5,000', '5.000'), p('36,000', '36.000'), p('600,000', '600.000')],
    why: p(
      '300,000 × 2 = 600,000 per minute. Divided by 60 seconds that is 10,000.',
      '300.000 × 2 = 600.000 por minuto. Dividido por 60 segundos, são 10.000.',
    ),
  },
  {
    ask: p(
      '60,000 people must reconnect. Three servers can each open 5,000 connections per second. What is the shortest time possible?',
      '60.000 pessoas precisam reconectar. Três servidores abrem 5.000 conexões por segundo cada. Qual é o menor tempo possível?',
    ),
    right: p('4 seconds', '4 segundos'),
    wrong: [
      p('1 second', '1 segundo'),
      p('12 seconds', '12 segundos'),
      p('20 seconds', '20 segundos'),
    ],
    why: p(
      '60,000 ÷ 15,000 = 4. It only takes that long if nobody has to try twice.',
      '60.000 ÷ 15.000 = 4. Só leva esse tempo se ninguém precisar tentar duas vezes.',
    ),
  },
  {
    ask: p(
      '1 million phones ask "anything new?" every 5 seconds. How many requests per second is that?',
      '1 milhão de celulares perguntam "alguma novidade?" a cada 5 segundos. Quantas requisições por segundo?',
    ),
    right: p('200,000', '200.000'),
    wrong: [p('20,000', '20.000'), p('1 million', '1 milhão'), p('5 million', '5 milhões')],
    why: p(
      '1,000,000 ÷ 5 = 200,000, even when nobody writes anything. That is why open connections win here.',
      '1.000.000 ÷ 5 = 200.000, mesmo quando ninguém escreve nada. Por isso conexões abertas ganham aqui.',
    ),
  },
  {
    ask: p(
      'A page shows a number that changes once per hour. What is the sensible way to keep it up to date?',
      'Uma página mostra um número que muda uma vez por hora. Qual é o jeito sensato de mantê-lo atualizado?',
    ),
    right: p('Ask for it again every few minutes', 'Perguntar de novo a cada poucos minutos'),
    wrong: [
      p('Keep a WebSocket open all day long', 'Manter um WebSocket aberto o dia todo'),
      p('Ask for it again many times a second', 'Perguntar de novo várias vezes por segundo'),
      p('Store the number on each of the phones', 'Guardar o número em cada um dos celulares'),
    ],
    why: p(
      'An open connection for every visitor costs memory and care. It pays off when news is frequent or urgent.',
      'Uma conexão aberta por visitante custa memória e cuidado. Compensa quando as novidades são frequentes ou urgentes.',
    ),
  },
  {
    ask: p(
      'You need to update all chat servers today. What is the gentlest way?',
      'Você precisa atualizar todos os servidores de chat hoje. Qual é o jeito mais suave?',
    ),
    right: p('One by one, moving people away slowly', 'Um por um, movendo as pessoas aos poucos'),
    wrong: [
      p('All at once, so that it is over quickly', 'Todos de uma vez, para acabar logo'),
      p('Half of them at a time, without a warning', 'Metade de cada vez, sem nenhum aviso'),
      p('All at once, but with twice the memory', 'Todos de uma vez, mas com o dobro de memória'),
    ],
    why: p(
      'This is called draining. Every restart causes reconnections, and small groups never come close to the limit.',
      'Isso se chama draining. Todo reinício causa reconexões, e grupos pequenos nunca chegam perto do limite.',
    ),
  },
  {
    ask: p(
      'A phone sends a message, loses the network and sends it again. How do you avoid showing it twice?',
      'Um celular envia uma mensagem, perde a rede e envia de novo. Como evitar que ela apareça duas vezes?',
    ),
    right: p('Give each message an id on the phone', 'Dar a cada mensagem um id no celular'),
    wrong: [
      p('Never send any message a second time', 'Nunca enviar uma mensagem pela segunda vez'),
      p('Delete messages that have the same text', 'Apagar mensagens que tenham o mesmo texto'),
      p('Wait a minute before showing a message', 'Esperar um minuto antes de mostrar a mensagem'),
    ],
    why: p(
      'The server sees an id it already has and ignores the copy. People do write "ok" twice on purpose, so the text is no help.',
      'O servidor vê um id que já tem e ignora a cópia. As pessoas escrevem "ok" duas vezes de propósito, então o texto não ajuda.',
    ),
  },
  {
    ask: p(
      'A group has 100,000 members. What is the best way to deliver a message to it?',
      'Um grupo tem 100.000 membros. Qual é o melhor jeito de entregar uma mensagem a ele?',
    ),
    right: p(
      'Store it once and let members fetch it',
      'Guardar uma vez e deixar os membros buscarem',
    ),
    wrong: [
      p('Store one copy of it for each member', 'Guardar uma cópia para cada um dos membros'),
      p('Send it from the writer’s phone to all', 'Enviar do celular de quem escreveu para todos'),
      p('Move all of the members to one server', 'Mover todos os membros para um mesmo servidor'),
    ],
    why: p(
      'For a small group, copies are fine. At this size each message would become 100,000 writes. The news feed topic is about this choice.',
      'Para um grupo pequeno, cópias servem. Nesse tamanho cada mensagem viraria 100.000 escritas. O tópico do feed trata dessa escolha.',
    ),
  },
];
