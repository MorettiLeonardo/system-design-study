import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p('What does a rate limiter do?', 'O que faz um rate limiter?'),
    right: p(
      'Refuses requests above a set number',
      'Recusa requisições acima de um número definido',
    ),
    wrong: [
      p('Makes the network connection faster', 'Deixa a conexão de rede mais rápida'),
      p('Sends requests to the closest server', 'Envia requisições ao servidor mais próximo'),
      p('Charges users for each request made', 'Cobra dos usuários por requisição feita'),
    ],
    why: p(
      'The number applies per client and per period, such as 100 requests per minute for each key.',
      'O número vale por cliente e por período, como 100 requisições por minuto para cada chave.',
    ),
  },
  {
    ask: p(
      'Which HTTP status means "too many requests"?',
      'Qual status HTTP significa "requisições demais"?',
    ),
    right: same('429'),
    wrong: [same('404'), same('500'), same('301')],
    why: p(
      '404 is "not found", 500 is a server error and 301 is a permanent redirect.',
      '404 é "não encontrado", 500 é erro do servidor e 301 é redirecionamento permanente.',
    ),
  },
  {
    ask: p('How does a fixed window count?', 'Como a janela fixa conta?'),
    right: p('From zero again at regular moments', 'Do zero de novo em momentos regulares'),
    wrong: [
      p('Over the last few seconds at any moment', 'Pelos últimos segundos, a qualquer momento'),
      p('Only the requests that were refused', 'Só as requisições que foram recusadas'),
      p('From the first visit of each user, forever', 'Desde a primeira visita de cada usuário'),
    ],
    why: p(
      'For example at every full minute. It needs a single number per client, which makes it cheap.',
      'Por exemplo, a cada minuto cheio. Precisa de um único número por cliente, o que o torna barato.',
    ),
  },
  {
    ask: p('How does a sliding window count?', 'Como a janela deslizante conta?'),
    right: p(
      'It looks back a fixed time from right now',
      'Olha para trás um tempo fixo a partir de agora',
    ),
    wrong: [
      p('It starts from zero at every full minute', 'Começa do zero a cada minuto cheio'),
      p('It raises the limit a little every hour', 'Aumenta um pouco o limite a cada hora'),
      p(
        'It counts requests from all clients together',
        'Conta as requisições de todos os clientes juntas',
      ),
    ],
    why: p(
      'The window moves along with the clock, so there is no special moment at which the count is forgotten.',
      'A janela anda junto com o relógio, então não há um momento especial em que a contagem é esquecida.',
    ),
  },
  {
    ask: p(
      'In a token bucket, what happens to tokens while a client is quiet?',
      'No token bucket, o que acontece com os tokens enquanto o cliente está quieto?',
    ),
    right: p('They build up until the bucket is full', 'Acumulam-se até o balde encher'),
    wrong: [
      p('They are passed on to other clients', 'São repassados para outros clientes'),
      p('They expire one after the other', 'Expiram um depois do outro'),
      p('They build up without any limit', 'Acumulam-se sem nenhum limite'),
    ],
    why: p(
      'The size of the bucket is the largest burst allowed. The refill speed is the rate allowed over time.',
      'O tamanho do balde é a maior rajada permitida. A velocidade de reposição é o ritmo permitido ao longo do tempo.',
    ),
  },
  {
    ask: p(
      'Which of these is a good reason to limit requests?',
      'Qual destas é uma boa razão para limitar requisições?',
    ),
    right: p(
      'One client should not slow down all the others',
      'Um cliente não deve deixar os outros lentos',
    ),
    wrong: [
      p(
        'Pages look better when fewer people visit them',
        'Páginas ficam melhores com menos visitas',
      ),
      p('Requests are lost if they are not counted', 'Requisições se perdem se não forem contadas'),
      p(
        'Browsers can only send ten requests per day',
        'Navegadores só enviam dez requisições por dia',
      ),
    ],
    why: p(
      'Often it is not an attack, just a program with a mistake that asks in an endless loop.',
      'Muitas vezes nem é um ataque, só um programa com defeito que pede em um laço sem fim.',
    ),
  },
  {
    ask: p(
      'In the simulation, bursts arrive around a window edge. How many can a fixed window with limit 10 let through?',
      'Na simulação, rajadas chegam na virada da janela. Quantas uma janela fixa com limite 10 pode deixar passar?',
    ),
    right: p('20 in less than a second', '20 em menos de um segundo'),
    wrong: [
      p('10 in less than a second', '10 em menos de um segundo'),
      p('5 in less than a second', '5 em menos de um segundo'),
      p('40 in less than a second', '40 em menos de um segundo'),
    ],
    why: p(
      '10 at the end of one window and 10 at the start of the next. Each window on its own is within the limit.',
      '10 no fim de uma janela e 10 no começo da próxima. Cada janela, sozinha, está dentro do limite.',
    ),
  },
  {
    ask: p(
      'In the simulation, you switch from fixed to sliding window with the same bursts. What changes?',
      'Na simulação, você troca a janela fixa pela deslizante com as mesmas rajadas. O que muda?',
    ),
    right: p('The second half of the burst is refused', 'A segunda metade da rajada é recusada'),
    wrong: [
      p('The whole burst is accepted', 'A rajada inteira é aceita'),
      p('The whole burst is refused', 'A rajada inteira é recusada'),
      p('The bursts come less often', 'As rajadas vêm com menos frequência'),
    ],
    why: p(
      'When it arrives, the first half is still inside the last 4 seconds and uses up the limit.',
      'Quando ela chega, a primeira metade ainda está nos últimos 4 segundos e já gastou o limite.',
    ),
  },
  {
    ask: p(
      'In the simulation, a token bucket gets 5 requests per second and refills 2.5 per second. What happens after a while?',
      'Na simulação, um token bucket recebe 5 requisições por segundo e repõe 2,5 por segundo. O que acontece depois de um tempo?',
    ),
    right: p('About half of the requests pass', 'Cerca de metade das requisições passa'),
    wrong: [
      p('All of the requests pass', 'Todas as requisições passam'),
      p('None of the requests pass', 'Nenhuma requisição passa'),
      p('They pass in bursts of ten', 'Passam em rajadas de dez'),
    ],
    why: p(
      'The full bucket helps at first. Once it is empty, only as many pass as tokens come back.',
      'O balde cheio ajuda no início. Depois de vazio, só passam tantas quantos tokens voltam.',
    ),
  },
  {
    ask: p(
      'In the simulation, the average traffic is below the limit, but some requests are still refused. How can that be?',
      'Na simulação, o tráfego médio está abaixo do limite, mas algumas requisições são recusadas. Como pode?',
    ),
    right: p('They all arrive in a short burst', 'Elas chegam todas em uma rajada curta'),
    wrong: [
      p('The limiter refuses some at random', 'O limitador recusa algumas ao acaso'),
      p('The API behind it is overloaded', 'A API atrás dele está sobrecarregada'),
      p('The limit gets lower with time', 'O limite diminui com o tempo'),
    ],
    why: p(
      '16 requests every 8 seconds average 2 per second. If the 16 come together, a limit of 10 stops 6 of them.',
      '16 requisições a cada 8 segundos dão média de 2 por segundo. Se as 16 vêm juntas, um limite de 10 barra 6.',
    ),
  },
  {
    ask: p(
      'In the simulation, bursts of 8 arrive every 8 seconds and the bucket holds 10. Why does everything pass?',
      'Na simulação, chegam rajadas de 8 a cada 8 segundos e o balde comporta 10. Por que tudo passa?',
    ),
    right: p('The bucket refills in the quiet time', 'O balde enche de novo no tempo calmo'),
    wrong: [
      p('The limiter is off during bursts', 'O limitador se desliga nas rajadas'),
      p('The bucket grows with each burst', 'O balde cresce a cada rajada'),
      p('Bursts count as a single request', 'Rajadas contam como uma requisição só'),
    ],
    why: p(
      'At 2.5 tokens per second it needs about 3 seconds to win back 8 tokens, and it has almost 8.',
      'A 2,5 tokens por segundo, ele leva cerca de 3 segundos para recuperar 8 tokens, e tem quase 8.',
    ),
  },
  {
    ask: p(
      'In the simulation, what does the API receive when the limiter refuses a request?',
      'Na simulação, o que a API recebe quando o limitador recusa uma requisição?',
    ),
    right: p('Nothing', 'Nada'),
    wrong: [
      p('A smaller request', 'Uma requisição menor'),
      p('The request, but later', 'A requisição, mas depois'),
      p('An error message', 'Uma mensagem de erro'),
    ],
    why: p(
      'The limiter answers the client itself. That is why it belongs in front of the expensive part.',
      'O próprio limitador responde ao cliente. Por isso ele fica na frente da parte cara.',
    ),
  },
  {
    ask: p(
      'The limit is 100 per minute with a fixed window. What is the most a client can send within 2 seconds?',
      'O limite é 100 por minuto com janela fixa. Qual é o máximo que um cliente consegue passar em 2 segundos?',
    ),
    right: same('200'),
    wrong: [same('100'), same('3'), p('6,000', '6.000')],
    why: p(
      '100 in the last second of one minute and 100 in the first second of the next.',
      '100 no último segundo de um minuto e 100 no primeiro segundo do próximo.',
    ),
  },
  {
    ask: p(
      'A bucket holds 20 tokens and refills 5 per second. It is empty. How long until it is full?',
      'Um balde comporta 20 tokens e repõe 5 por segundo. Ele está vazio. Quanto falta para encher?',
    ),
    right: p('4 seconds', '4 segundos'),
    wrong: [
      p('5 seconds', '5 segundos'),
      p('20 seconds', '20 segundos'),
      p('100 seconds', '100 segundos'),
    ],
    why: p(
      '20 ÷ 5 = 4, as long as no request takes a token meanwhile.',
      '20 ÷ 5 = 4, desde que nenhuma requisição gaste tokens nesse meio-tempo.',
    ),
  },
  {
    ask: p(
      'A full bucket holds 50 tokens and refills 10 per second. How many requests can pass in the first 5 seconds?',
      'Um balde cheio comporta 50 tokens e repõe 10 por segundo. Quantas requisições podem passar nos primeiros 5 segundos?',
    ),
    right: same('100'),
    wrong: [same('50'), same('60'), same('250')],
    why: p(
      'The 50 that were saved up, plus 5 × 10 that come back.',
      'As 50 acumuladas, mais 5 × 10 que voltam.',
    ),
  },
  {
    ask: p(
      'A sliding window remembers the time of every request, 8 bytes each. 1 million clients can make 1,000 requests per hour. How much memory at most?',
      'Uma janela deslizante guarda a hora de cada requisição, com 8 bytes cada. 1 milhão de clientes podem fazer 1.000 requisições por hora. Quanta memória, no máximo?',
    ),
    right: same('8 GB'),
    wrong: [same('8 MB'), same('80 MB'), same('800 GB')],
    why: p(
      '1 million × 1,000 × 8 bytes = 8 billion bytes. A fixed window needs one number per client, and there are approximations in between.',
      '1 milhão × 1.000 × 8 bytes = 8 bilhões de bytes. A janela fixa precisa de um número por cliente, e há aproximações no meio do caminho.',
    ),
  },
  {
    ask: p(
      'People open your app and it sends 15 requests at once, then almost none. Which method treats them best?',
      'As pessoas abrem seu app e ele envia 15 requisições de uma vez, depois quase nenhuma. Qual método as trata melhor?',
    ),
    right: p('A token bucket with room for the burst', 'Token bucket com espaço para a rajada'),
    wrong: [
      p(
        'A sliding window of 1 request per second',
        'Janela deslizante de 1 requisição por segundo',
      ),
      p('A fixed window of 5 requests per minute', 'Janela fixa de 5 requisições por minuto'),
      p('No limit, since they are real people', 'Nenhum limite, já que são pessoas de verdade'),
    ],
    why: p(
      'Short bursts are normal for people. A bucket allows them while keeping the long-term rate low.',
      'Rajadas curtas são normais para pessoas. O balde as permite e mantém baixo o ritmo de longo prazo.',
    ),
  },
  {
    ask: p(
      'You have 5 API servers, and each counts on its own with a limit of 100. What can a client really do?',
      'Você tem 5 servidores de API, e cada um conta sozinho com limite 100. Quanto um cliente consegue de verdade?',
    ),
    right: p('Up to about 500 requests', 'Até cerca de 500 requisições'),
    wrong: [
      p('Up to about 100 requests', 'Até cerca de 100 requisições'),
      p('Up to about 20 requests', 'Até cerca de 20 requisições'),
      p('Any number of requests', 'Qualquer número de requisições'),
    ],
    why: p(
      'The load balancer spreads the client over all five. Keep the count in one shared place, such as Redis.',
      'O load balancer espalha o cliente pelos cinco. Mantenha a contagem em um lugar compartilhado, como o Redis.',
    ),
  },
  {
    ask: p(
      'What should a 429 answer tell a well-behaved client?',
      'O que uma resposta 429 deve dizer a um cliente bem-comportado?',
    ),
    right: p('How long to wait before trying again', 'Quanto esperar antes de tentar de novo'),
    wrong: [
      p('Which other clients are using the API', 'Quais outros clientes estão usando a API'),
      p('How to turn the limiter off for a while', 'Como desligar o limitador por um tempo'),
      p('That the account was closed for good', 'Que a conta foi encerrada de vez'),
    ],
    why: p(
      'The Retry-After header does this. Without it, clients guess, and many guess "right now".',
      'O cabeçalho Retry-After faz isso. Sem ele, os clientes chutam, e muitos chutam "agora mesmo".',
    ),
  },
  {
    ask: p(
      'You limit sign-in attempts to stop password guessing. Why is limiting only by IP address weak?',
      'Você limita tentativas de login para impedir que adivinhem senhas. Por que limitar só por endereço IP é fraco?',
    ),
    right: p(
      'Attackers use many addresses, and offices share one',
      'Atacantes usam vários endereços, e empresas dividem um',
    ),
    wrong: [
      p(
        'Addresses are secret and the server cannot see them',
        'Endereços são secretos e o servidor não os enxerga',
      ),
      p(
        'An address changes with every request that is sent',
        'O endereço muda a cada requisição que é enviada',
      ),
      p(
        'Passwords are tied to the address of the computer',
        'Senhas são ligadas ao endereço do computador',
      ),
    ],
    why: p(
      'Limit per account as well. That way a thousand addresses still get only a few guesses at one password.',
      'Limite também por conta. Assim, mil endereços ainda têm só poucas tentativas para uma senha.',
    ),
  },
];
