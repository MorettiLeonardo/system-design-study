import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p(
      'What is the goal of a capacity estimate?',
      'Qual é o objetivo de uma estimativa de capacidade?',
    ),
    right: p('To find the right order of magnitude', 'Achar a ordem de grandeza certa'),
    wrong: [
      p('To predict the exact number of requests', 'Prever o número exato de requisições'),
      p('To choose the programming language to use', 'Escolher a linguagem de programação'),
      p('To prove that the system has no bugs', 'Provar que o sistema não tem defeitos'),
    ],
    why: p(
      'Knowing whether you need 1, 20 or 2,000 servers changes the design. Knowing whether it is 20 or 23 does not.',
      'Saber se você precisa de 1, 20 ou 2.000 servidores muda o projeto. Saber se são 20 ou 23, não.',
    ),
  },
  {
    ask: p(
      'How do you turn requests per day into requests per second?',
      'Como transformar requisições por dia em requisições por segundo?',
    ),
    right: p('Divide by 86,400', 'Dividir por 86.400'),
    wrong: [
      p('Divide by 3,600', 'Dividir por 3.600'),
      p('Divide by 1,440', 'Dividir por 1.440'),
      p('Multiply by 24', 'Multiplicar por 24'),
    ],
    why: p(
      'A day has 24 × 60 × 60 = 86,400 seconds. Rounding it to 100,000 is fine for a quick estimate.',
      'Um dia tem 24 × 60 × 60 = 86.400 segundos. Arredondar para 100.000 serve para uma conta rápida.',
    ),
  },
  {
    ask: p('What is the peak factor?', 'O que é o fator de pico?'),
    right: p(
      'How many times busier the peak is than the average',
      'Quantas vezes o pico é mais movimentado que a média',
    ),
    wrong: [
      p(
        'The number of servers that are switched on during the night',
        'O número de servidores que ficam ligados durante a madrugada',
      ),
      p(
        'The largest request that the system is able to accept',
        'A maior requisição que o sistema consegue aceitar',
      ),
      p(
        'The share of the requests that fail on a very busy day',
        'A parte das requisições que falha em um dia muito movimentado',
      ),
    ],
    why: p(
      'People do not spread their visits over the day. Traffic in the evening is often 2 to 5 times the average.',
      'As pessoas não espalham as visitas pelo dia. O tráfego à noite costuma ser de 2 a 5 vezes a média.',
    ),
  },
  {
    ask: p(
      'Why plan to run servers at about 70% and not at 100%?',
      'Por que planejar servidores a cerca de 70% e não a 100%?',
    ),
    right: p(
      'To leave room for surprises and failures',
      'Para sobrar espaço para surpresas e falhas',
    ),
    wrong: [
      p('Because processors cannot go above 70%', 'Porque processadores não passam de 70%'),
      p(
        'Because the other 30% is needed for storage',
        'Porque os outros 30% são para armazenamento',
      ),
      p('To make every request use less bandwidth', 'Para cada requisição usar menos banda'),
    ],
    why: p(
      'Near 100% queues grow quickly, and there is nothing left for a sudden rise or for the traffic of a server that dies.',
      'Perto de 100% as filas crescem rápido, e não sobra nada para uma alta repentina ou para o tráfego de um servidor que morre.',
    ),
  },
  {
    ask: p(
      'What does retention mean in a storage estimate?',
      'O que significa retenção em uma estimativa de armazenamento?',
    ),
    right: p('How long the data is kept', 'Por quanto tempo os dados são guardados'),
    wrong: [
      p('How many users come back every day', 'Quantos usuários voltam todos os dias'),
      p('How fast the disk can write the data', 'A velocidade com que o disco grava os dados'),
      p('How many copies of the data exist', 'Quantas cópias dos dados existem'),
    ],
    why: p(
      'Data that arrives every day adds up. Keeping it for five years takes about sixty times the space of one month.',
      'Dados que chegam todo dia se acumulam. Guardar por cinco anos ocupa cerca de sessenta vezes o espaço de um mês.',
    ),
  },
  {
    ask: p(
      'Which of these requests makes storage grow?',
      'Qual destas requisições faz o armazenamento crescer?',
    ),
    right: p('Uploading a photo', 'Enviar uma foto'),
    wrong: [
      p('Viewing a photo', 'Ver uma foto'),
      p('Searching for a photo', 'Procurar uma foto'),
      p('Opening the home page', 'Abrir a página inicial'),
    ],
    why: p(
      'Only writes store something. Reads use servers and bandwidth, but leave the disks as they were.',
      'Só escritas gravam algo. Leituras usam servidores e banda, mas deixam os discos como estavam.',
    ),
  },
  {
    ask: p(
      'In the simulation you buy servers for the average hour. What happens during the day?',
      'Na simulação, você compra servidores para a hora média. O que acontece durante o dia?',
    ),
    right: p(
      'They are full in the evening and idle at dawn',
      'Ficam cheios à noite e ociosos de madrugada',
    ),
    wrong: [
      p(
        'They are equally busy at every hour of the day',
        'Ficam igualmente ocupados em todas as horas do dia',
      ),
      p('They are full all day and never catch up', 'Ficam cheios o dia todo e nunca dão conta'),
      p(
        'They refuse requests only in the early morning',
        'Recusam requisições só no começo da manhã',
      ),
    ],
    why: p(
      'The average hides the shape of the day. The number is right on paper and wrong at 8 in the evening.',
      'A média esconde o formato do dia. O número está certo no papel e errado às 8 da noite.',
    ),
  },
  {
    ask: p(
      'In the simulation, the peak goes from 3× to 8× the average. Which number stays the same?',
      'Na simulação, o pico vai de 3× para 8× a média. Qual número não muda?',
    ),
    right: p('Average traffic', 'Tráfego médio'),
    wrong: [
      p('Servers bought for the peak', 'Servidores comprados para o pico'),
      p('Bandwidth at the peak', 'Banda no pico'),
      p('Traffic at the peak', 'Tráfego no pico'),
    ],
    why: p(
      'The same requests arrive in a day, only more concentrated. Everything sized for the peak has to grow.',
      'Chegam as mesmas requisições por dia, só que mais concentradas. Tudo que é medido pelo pico precisa crescer.',
    ),
  },
  {
    ask: p(
      'In the simulation, the request size grows 100 times. Why does the number of servers not change?',
      'Na simulação, o tamanho da requisição cresce 100 vezes. Por que o número de servidores não muda?',
    ),
    right: p(
      'It is worked out from requests per second only',
      'Ele é calculado só pelas requisições por segundo',
    ),
    wrong: [
      p(
        'Large requests take less time to process',
        'Requisições grandes levam menos tempo para processar',
      ),
      p(
        'Storage servers replace the other servers',
        'Servidores de armazenamento substituem os outros',
      ),
      p('The extra size is removed by compression', 'O tamanho extra é eliminado pela compressão'),
    ],
    why: p(
      'This is a limit of the simple model. In real life very large requests also keep servers busy for longer, so check which resource runs out first.',
      'É um limite do modelo simples. Na vida real, requisições muito grandes também ocupam os servidores por mais tempo, então veja qual recurso acaba primeiro.',
    ),
  },
  {
    ask: p(
      'Why does the simulation multiply storage by 3?',
      'Por que a simulação multiplica o armazenamento por 3?',
    ),
    right: p('It keeps three copies of the data', 'Ela guarda três cópias dos dados'),
    wrong: [
      p('The traffic at the peak is three times higher', 'O tráfego no pico é três vezes maior'),
      p('Each user stores three files per day', 'Cada usuário grava três arquivos por dia'),
      p('Disks can only be filled to one third', 'Discos só podem ser usados até um terço'),
    ],
    why: p(
      'A single copy is lost when its disk breaks. Three copies are a common choice.',
      'Uma cópia só se perde quando o disco quebra. Três cópias são uma escolha comum.',
    ),
  },
  {
    ask: p(
      'In the simulation, which change makes storage grow but leaves traffic as it was?',
      'Na simulação, qual mudança aumenta o armazenamento sem mexer no tráfego?',
    ),
    right: p('Keeping the data for longer', 'Guardar os dados por mais tempo'),
    wrong: [
      p('Having more users per day', 'Ter mais usuários por dia'),
      p('A busier evening peak', 'Um pico maior à noite'),
      p('More requests per user', 'Mais requisições por usuário'),
    ],
    why: p(
      'Retention only decides when old data is deleted. The requests that arrive are the same.',
      'A retenção só decide quando os dados antigos são apagados. As requisições que chegam são as mesmas.',
    ),
  },
  {
    ask: p(
      'Why does the chart show a limit above the peak when servers are bought for the busiest hour?',
      'Por que o gráfico mostra um limite acima do pico quando os servidores são comprados para a hora mais cheia?',
    ),
    right: p(
      'Because of the spare 30% on each server',
      'Por causa dos 30% de folga em cada servidor',
    ),
    wrong: [
      p('Because the peak was measured incorrectly', 'Porque o pico foi medido errado'),
      p('Because some of the servers are only copies', 'Porque alguns servidores são só cópias'),
      p(
        'Because the limit counts requests per minute',
        'Porque o limite conta requisições por minuto',
      ),
    ],
    why: p(
      'Servers are counted at 350 requests per second but can take 500. The gap in the chart is that spare room.',
      'Os servidores são contados a 350 requisições por segundo, mas aguentam 500. A distância no gráfico é essa folga.',
    ),
  },
  {
    ask: p(
      '1 million users make 10 requests a day each. About how many requests per second is that on average?',
      '1 milhão de usuários fazem 10 requisições por dia cada. Quanto dá por segundo, em média?',
    ),
    right: p('About 100', 'Cerca de 100'),
    wrong: [
      p('About 10', 'Cerca de 10'),
      p('About 1,000', 'Cerca de 1.000'),
      p('About 10,000', 'Cerca de 10.000'),
    ],
    why: p(
      '10 million ÷ 86,400 is about 116. Dividing by 100,000 in your head gives 100, which is close enough.',
      '10 milhões ÷ 86.400 dá cerca de 116. Dividindo por 100.000 de cabeça dá 100, perto o bastante.',
    ),
  },
  {
    ask: p(
      'Average traffic is 2,000/s, the peak is 3× and a server should take 350/s. How many servers?',
      'O tráfego médio é 2.000/s, o pico é 3× e um servidor deve receber 350/s. Quantos servidores?',
    ),
    right: same('18'),
    wrong: [same('6'), same('12'), same('60')],
    why: p(
      '2,000 × 3 = 6,000 at the peak. 6,000 ÷ 350 = 17.1, and you round up.',
      '2.000 × 3 = 6.000 no pico. 6.000 ÷ 350 = 17,1, e arredonda-se para cima.',
    ),
  },
  {
    ask: p(
      '1 million photos of 2 MB arrive every day. How much storage do they need per year, with one copy?',
      '1 milhão de fotos de 2 MB chegam por dia. Quanto armazenamento por ano, com uma cópia?',
    ),
    right: p('About 730 TB', 'Cerca de 730 TB'),
    wrong: [
      p('About 2 TB', 'Cerca de 2 TB'),
      p('About 73 TB', 'Cerca de 73 TB'),
      p('About 7 PB', 'Cerca de 7 PB'),
    ],
    why: p(
      '1 million × 2 MB = 2 TB per day. 2 TB × 365 = 730 TB.',
      '1 milhão × 2 MB = 2 TB por dia. 2 TB × 365 = 730 TB.',
    ),
  },
  {
    ask: p(
      'At the peak, 5,000 answers of 100 KB leave per second. How much bandwidth is that?',
      'No pico, saem 5.000 respostas de 100 KB por segundo. Quanta banda é isso?',
    ),
    right: same('4 Gbit/s'),
    wrong: [same('500 Mbit/s'), same('50 Mbit/s'), same('40 Gbit/s')],
    why: p(
      '5,000 × 100 KB = 500 MB per second. A byte has 8 bits, so 4,000 Mbit/s, or 4 Gbit/s.',
      '5.000 × 100 KB = 500 MB por segundo. Um byte tem 8 bits, então 4.000 Mbit/s, ou 4 Gbit/s.',
    ),
  },
  {
    ask: p(
      'Traffic is quiet at night and 5 times higher in the evening. What saves the most money without refusing anybody?',
      'O tráfego é calmo de madrugada e 5 vezes maior à noite. O que economiza mais sem recusar ninguém?',
    ),
    right: p(
      'Adding and removing servers as traffic changes',
      'Adicionar e remover servidores conforme o tráfego',
    ),
    wrong: [
      p(
        'Buying servers for the average and hoping for the best',
        'Comprar servidores para a média e torcer pelo melhor',
      ),
      p(
        'Keeping enough servers for the peak running all day long',
        'Manter ligados o dia todo servidores suficientes para o pico',
      ),
      p(
        'Asking users to visit the site at another time of the day',
        'Pedir aos usuários que visitem o site em outra hora do dia',
      ),
    ],
    why: p(
      'Autoscaling follows the shape of the day. New servers take time to start, so keep some room for sudden rises.',
      'O autoscaling acompanha o formato do dia. Servidores novos demoram para ligar, então mantenha folga para altas repentinas.',
    ),
  },
  {
    ask: p(
      'Your estimate says 12 requests per second at the peak. Which design fits?',
      'Sua estimativa dá 12 requisições por segundo no pico. Qual projeto combina?',
    ),
    right: p(
      'One server and one database, plus a backup',
      'Um servidor e um banco, mais um backup',
    ),
    wrong: [
      p(
        'A sharded database in three regions of the world',
        'Um banco com sharding em três regiões do mundo',
      ),
      p(
        'Forty servers behind two load balancers',
        'Quarenta servidores atrás de dois load balancers',
      ),
      p(
        'A message queue in front of every single request',
        'Uma fila de mensagens na frente de cada requisição',
      ),
    ],
    why: p(
      'One ordinary machine handles this easily. Every extra part is something to pay for, watch and repair.',
      'Uma máquina comum dá conta com folga. Cada peça a mais é algo para pagar, vigiar e consertar.',
    ),
  },
  {
    ask: p(
      'You do not know how many requests a user makes. What is the best thing to do?',
      'Você não sabe quantas requisições um usuário faz. Qual é a melhor saída?',
    ),
    right: p(
      'State a reasonable guess and see how much it matters',
      'Assumir um valor razoável e ver quanto ele pesa',
    ),
    wrong: [
      p(
        'Stop until somebody measures it with real users for a year',
        'Parar até alguém medir com usuários reais durante um ano',
      ),
      p(
        'Use the highest number you can imagine, to be on the safe side',
        'Usar o maior número que você imaginar, por segurança',
      ),
      p(
        'Leave it out of the calculation, since it is unknown',
        'Deixar de fora da conta, já que é desconhecido',
      ),
    ],
    why: p(
      'Try half and double. If the design stays the same, the guess was good enough. If it changes, that is the number to measure.',
      'Teste metade e o dobro. Se o projeto não muda, o palpite serviu. Se muda, esse é o número a medir.',
    ),
  },
  {
    ask: p(
      'Storage costs more than everything else in your estimate. Which change helps the most?',
      'O armazenamento custa mais que todo o resto na sua estimativa. Qual mudança ajuda mais?',
    ),
    right: p(
      'Moving old data to cheaper storage or deleting it',
      'Mover dados antigos para algo mais barato ou apagá-los',
    ),
    wrong: [
      p(
        'Adding more servers so that each one does less work',
        'Adicionar servidores para que cada um trabalhe menos',
      ),
      p(
        'Spreading the traffic more evenly over the whole day',
        'Espalhar melhor o tráfego ao longo do dia inteiro',
      ),
      p(
        'Putting a load balancer in front of the storage system',
        'Colocar um load balancer na frente do armazenamento',
      ),
    ],
    why: p(
      'Most data is read soon after it is written and rarely again. Retention multiplies everything stored.',
      'A maioria dos dados é lida logo depois de gravada e raramente de novo. A retenção multiplica tudo que é guardado.',
    ),
  },
];
