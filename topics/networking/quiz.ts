import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p('What does DNS do?', 'O que o DNS faz?'),
    right: p('Turns a name into an address', 'Transforma um nome em um endereço'),
    wrong: [
      p('Encrypts the connection', 'Criptografa a conexão'),
      p('Compresses the page', 'Comprime a página'),
      p('Stores the user’s password', 'Guarda a senha do usuário'),
    ],
    why: p(
      'People use names like example.com. Computers need a number, the IP address, to know where to connect.',
      'Pessoas usam nomes como example.com. Computadores precisam de um número, o endereço IP, para saber onde conectar.',
    ),
  },
  {
    ask: p('What is a round trip?', 'O que é um round trip?'),
    right: p(
      'The time for a message to go and its answer to come back',
      'O tempo de uma mensagem ir e a resposta voltar',
    ),
    wrong: [
      p(
        'The time the server needs to prepare a page for the user',
        'O tempo que o servidor leva para preparar a página do usuário',
      ),
      p(
        'The number of servers that a message visits on its way there',
        'O número de servidores que uma mensagem visita no caminho',
      ),
      p(
        'The distance in kilometres between the browser and the server',
        'A distância em quilômetros entre o navegador e o servidor',
      ),
    ],
    why: p(
      'It is often written RTT, for round-trip time. Distance is its main cause, but it is measured in time.',
      'Costuma ser escrito RTT, de round-trip time. A distância é a causa principal, mas a medida é de tempo.',
    ),
  },
  {
    ask: p(
      'What does TCP give to the programs that use it?',
      'O que o TCP oferece aos programas que o usam?',
    ),
    right: p('Data that arrives complete and in order', 'Dados que chegam completos e em ordem'),
    wrong: [
      p('Data that nobody else can read', 'Dados que ninguém mais consegue ler'),
      p('Data that arrives in no time at all', 'Dados que chegam instantaneamente'),
      p('Data that is always compressed', 'Dados que estão sempre comprimidos'),
    ],
    why: p(
      'TCP numbers what it sends and repeats what gets lost. Keeping it secret is the job of TLS.',
      'O TCP numera o que envia e repete o que se perde. Manter em segredo é trabalho do TLS.',
    ),
  },
  {
    ask: p('What is TLS for?', 'Para que serve o TLS?'),
    right: p(
      'Encrypting traffic and proving who the server is',
      'Criptografar o tráfego e provar quem é o servidor',
    ),
    wrong: [
      p(
        'Finding the server that is closest to the user',
        'Encontrar o servidor que está mais perto do usuário',
      ),
      p(
        'Splitting large files into several smaller ones',
        'Dividir arquivos grandes em vários arquivos menores',
      ),
      p(
        'Keeping a copy of the page for the next visit',
        'Guardar uma cópia da página para a próxima visita',
      ),
    ],
    why: p(
      'It is the S in HTTPS. The certificate shows that you are talking to the real site.',
      'É o S de HTTPS. O certificado mostra que você está falando com o site verdadeiro.',
    ),
  },
  {
    ask: p(
      'In which order do these steps happen on a first visit over HTTP/2?',
      'Em que ordem estes passos acontecem na primeira visita com HTTP/2?',
    ),
    right: same('DNS, TCP, TLS, HTTP'),
    wrong: [same('TCP, DNS, HTTP, TLS'), same('DNS, TLS, TCP, HTTP'), same('HTTP, DNS, TCP, TLS')],
    why: p(
      'You need the address before connecting, a connection before encrypting, and encryption before asking.',
      'É preciso o endereço antes de conectar, a conexão antes de criptografar, e a criptografia antes de pedir.',
    ),
  },
  {
    ask: p(
      'What is the difference between latency and bandwidth?',
      'Qual é a diferença entre latência e banda?',
    ),
    right: p(
      'Latency is delay, bandwidth is amount per second',
      'Latência é atraso, banda é quantidade por segundo',
    ),
    wrong: [
      p(
        'Latency is for uploads, bandwidth is for downloads',
        'Latência é para envios, banda é para downloads',
      ),
      p(
        'They are two names for the speed of the connection',
        'São dois nomes para a velocidade da conexão',
      ),
      p(
        'Latency is measured in bytes, bandwidth in seconds',
        'Latência se mede em bytes, banda em segundos',
      ),
    ],
    why: p(
      'A truck full of disks has huge bandwidth and terrible latency. A phone call is the opposite.',
      'Um caminhão cheio de discos tem banda enorme e latência péssima. Uma ligação telefônica é o contrário.',
    ),
  },
  {
    ask: p(
      'In the simulation, the round trip goes from 5 to 300 ms and the files stay the same. Why is the page several times slower?',
      'Na simulação, a ida e volta vai de 5 para 300 ms e os arquivos são os mesmos. Por que a página fica várias vezes mais lenta?',
    ),
    right: p(
      'Each step waits for an answer before the next one',
      'Cada passo espera uma resposta antes do próximo',
    ),
    wrong: [
      p(
        'The files grow while they travel over the network',
        'Os arquivos crescem enquanto viajam pela rede',
      ),
      p(
        'The server takes longer to build a distant page',
        'O servidor demora mais para montar uma página distante',
      ),
      p(
        'The browser lowers the bandwidth on long distances',
        'O navegador reduz a banda em longas distâncias',
      ),
    ],
    why: p(
      'DNS, TCP, TLS and the page come one after another. The delay is paid again in each of them.',
      'DNS, TCP, TLS e a página vêm um após o outro. O atraso é pago de novo em cada um.',
    ),
  },
  {
    ask: p(
      'In the simulation, why is HTTP/1.1 slow with 60 files?',
      'Na simulação, por que o HTTP/1.1 é lento com 60 arquivos?',
    ),
    right: p('Each connection fetches one file at a time', 'Cada conexão busca um arquivo por vez'),
    wrong: [
      p('It sends every file twice for safety', 'Ele envia cada arquivo duas vezes por segurança'),
      p('It does not allow images on a page', 'Ele não permite imagens na página'),
      p('It looks up DNS again for each file', 'Ele consulta o DNS de novo a cada arquivo'),
    ],
    why: p(
      'With 6 connections and 60 files, each connection waits for about 10 round trips in a row.',
      'Com 6 conexões e 60 arquivos, cada conexão espera cerca de 10 idas e voltas seguidas.',
    ),
  },
  {
    ask: p(
      'In the simulation, how does HTTP/2 load many files faster?',
      'Na simulação, como o HTTP/2 carrega muitos arquivos mais rápido?',
    ),
    right: p(
      'It asks for all of them at once on one connection',
      'Pede todos de uma vez em uma conexão',
    ),
    wrong: [
      p(
        'It opens one new connection for each of the files',
        'Abre uma conexão nova para cada um dos arquivos',
      ),
      p(
        'It joins all of the files into a single large image',
        'Junta todos os arquivos em uma única imagem grande',
      ),
      p(
        'It skips the files that the user has not looked at yet',
        'Pula os arquivos que o usuário ainda não olhou',
      ),
    ],
    why: p(
      'This is called multiplexing. All the requests share one wait instead of standing in line.',
      'Isso se chama multiplexação. Todos os pedidos dividem uma espera só em vez de fazer fila.',
    ),
  },
  {
    ask: p(
      'What does HTTP/3 save when it opens a connection?',
      'O que o HTTP/3 economiza ao abrir uma conexão?',
    ),
    right: p('One round trip', 'Uma ida e volta'),
    wrong: [
      p('The DNS lookup', 'A consulta ao DNS'),
      p('The encryption', 'A criptografia'),
      p('The page request', 'O pedido da página'),
    ],
    why: p(
      'It runs on QUIC, which connects and agrees on encryption in the same step. Everything is still encrypted.',
      'Ele usa o QUIC, que conecta e combina a criptografia no mesmo passo. Tudo continua criptografado.',
    ),
  },
  {
    ask: p(
      'In the simulation, "Connection is already open" is on. Which bars disappear?',
      'Na simulação, "Conexão já está aberta" está ligado. Quais barras somem?',
    ),
    right: p('DNS, TCP and TLS', 'DNS, TCP e TLS'),
    wrong: [
      p('Only DNS', 'Só DNS'),
      p('The page and its files', 'A página e seus arquivos'),
      p('Only the files', 'Só os arquivos'),
    ],
    why: p(
      'Those three steps only exist to open the connection. The page and the files still have to be fetched.',
      'Esses três passos só existem para abrir a conexão. A página e os arquivos ainda precisam ser buscados.',
    ),
  },
  {
    ask: p(
      'In the simulation, going from 1 to 100 files over HTTP/2 adds no round trips. What makes the page slower?',
      'Na simulação, ir de 1 para 100 arquivos com HTTP/2 não adiciona idas e voltas. O que deixa a página mais lenta?',
    ),
    right: p('Downloading more data', 'Baixar mais dados'),
    wrong: [
      p('Opening more connections', 'Abrir mais conexões'),
      p('Asking DNS more often', 'Consultar mais o DNS'),
      p('Repeating the TLS step', 'Repetir o passo do TLS'),
    ],
    why: p(
      'The wait is shared, but the bytes still have to fit through the same line. Here bandwidth matters, not latency.',
      'A espera é dividida, mas os bytes ainda precisam passar pela mesma linha. Aqui pesa a banda, não a latência.',
    ),
  },
  {
    ask: p(
      'The round trip is 100 ms. With TCP and TLS 1.3, how long until the browser can send its first request, not counting DNS?',
      'A ida e volta é de 100 ms. Com TCP e TLS 1.3, quanto demora até o navegador enviar o primeiro pedido, sem contar o DNS?',
    ),
    right: same('200 ms'),
    wrong: [same('100 ms'), same('50 ms'), same('400 ms')],
    why: p(
      'One round trip for TCP and one for TLS 1.3.',
      'Uma ida e volta para o TCP e uma para o TLS 1.3.',
    ),
  },
  {
    ask: p(
      'How long does a 10 MB file take over a 100 Mbit/s line, ignoring latency?',
      'Quanto demora um arquivo de 10 MB em uma linha de 100 Mbit/s, sem contar a latência?',
    ),
    right: p('0.8 seconds', '0,8 segundo'),
    wrong: [
      p('0.1 seconds', '0,1 segundo'),
      p('8 seconds', '8 segundos'),
      p('10 seconds', '10 segundos'),
    ],
    why: p(
      '10 MB are 80 Mbit. 80 ÷ 100 = 0.8 s. Files are measured in bytes and lines in bits.',
      '10 MB são 80 Mbit. 80 ÷ 100 = 0,8 s. Arquivos se medem em bytes e linhas em bits.',
    ),
  },
  {
    ask: p(
      'Light in a fibre covers about 200 km per millisecond. What is the shortest possible round trip to a server 10,000 km away?',
      'A luz em uma fibra percorre cerca de 200 km por milissegundo. Qual é a menor ida e volta possível até um servidor a 10.000 km?',
    ),
    right: same('100 ms'),
    wrong: [same('50 ms'), same('10 ms'), same('200 ms')],
    why: p(
      '50 ms there and 50 ms back. No better server can change that, only a closer one.',
      '50 ms de ida e 50 ms de volta. Nenhum servidor melhor muda isso, só um mais perto.',
    ),
  },
  {
    ask: p(
      'HTTP/1.1 loads 30 files over 6 open connections, one at a time on each. The round trip is 100 ms. How much of the time is spent waiting on round trips?',
      'O HTTP/1.1 carrega 30 arquivos em 6 conexões abertas, um por vez em cada. A ida e volta é de 100 ms. Quanto tempo é gasto em idas e voltas?',
    ),
    right: same('500 ms'),
    wrong: [same('100 ms'), p('3,000 ms', '3.000 ms'), same('600 ms')],
    why: p(
      '30 ÷ 6 = 5 files in a row on each connection, and each one costs a round trip.',
      '30 ÷ 6 = 5 arquivos seguidos em cada conexão, e cada um custa uma ida e volta.',
    ),
  },
  {
    ask: p(
      'Your users in Brazil complain, and your only server is in Europe. What helps the most?',
      'Seus usuários no Brasil reclamam, e seu único servidor está na Europa. O que ajuda mais?',
    ),
    right: p(
      'Serving the content from a place near them',
      'Servir o conteúdo de um lugar perto deles',
    ),
    wrong: [
      p(
        'Buying a server with a faster processor',
        'Comprar um servidor com processador mais rápido',
      ),
      p('Doubling the bandwidth of the server', 'Dobrar a banda do servidor'),
      p('Adding more memory to the database', 'Colocar mais memória no banco de dados'),
    ],
    why: p(
      'The distance is the problem. A CDN keeps copies of files in many cities, so most trips become short.',
      'O problema é a distância. Uma CDN guarda cópias dos arquivos em muitas cidades, e a maioria das viagens fica curta.',
    ),
  },
  {
    ask: p(
      'Two of your own services call each other 1,000 times per second. What is the simplest improvement?',
      'Dois serviços seus chamam um ao outro 1.000 vezes por segundo. Qual é a melhoria mais simples?',
    ),
    right: p('Keep connections open and reuse them', 'Manter conexões abertas e reaproveitá-las'),
    wrong: [
      p('Open a new connection for every call', 'Abrir uma conexão nova a cada chamada'),
      p('Turn off encryption to save a step', 'Desligar a criptografia para poupar um passo'),
      p('Look up DNS before each of the calls', 'Consultar o DNS antes de cada chamada'),
    ],
    why: p(
      'Opening a connection takes more trips than the call itself. A pool of open ones pays that once.',
      'Abrir uma conexão exige mais viagens que a própria chamada. Um pool de conexões abertas paga isso uma vez.',
    ),
  },
  {
    ask: p(
      'A live video call loses a small piece of sound. Why is it often better not to send it again?',
      'Uma chamada de vídeo perde um pedacinho de som. Por que muitas vezes é melhor não reenviar?',
    ),
    right: p('It would arrive too late to be useful', 'Chegaria tarde demais para servir'),
    wrong: [
      p('Lost data can never be sent again', 'Dados perdidos nunca podem ser reenviados'),
      p('Sending it again breaks encryption', 'Reenviar quebra a criptografia'),
      p('Sound does not go over the network', 'O som não passa pela rede'),
    ],
    why: p(
      'Live media usually runs over UDP, which does not wait for lost pieces. A tiny gap is better than a pause.',
      'Mídia ao vivo costuma usar UDP, que não espera pedaços perdidos. Uma falha mínima é melhor que uma pausa.',
    ),
  },
  {
    ask: p(
      'A page makes 12 requests to your API, each one needing the answer of the one before. What is the best fix?',
      'Uma página faz 12 pedidos à sua API, cada um precisando da resposta do anterior. Qual é a melhor correção?',
    ),
    right: p('Offer one request that returns everything', 'Oferecer um pedido que devolva tudo'),
    wrong: [
      p('Switch the page to HTTP/2 or HTTP/3', 'Mudar a página para HTTP/2 ou HTTP/3'),
      p('Make each of the answers smaller', 'Deixar cada resposta menor'),
      p('Give the API servers more memory', 'Dar mais memória aos servidores da API'),
    ],
    why: p(
      'HTTP/2 only helps with requests that can go together. These depend on each other, so 12 trips stay 12 trips.',
      'O HTTP/2 só ajuda com pedidos que podem ir juntos. Estes dependem uns dos outros, então 12 viagens continuam 12 viagens.',
    ),
  },
];
