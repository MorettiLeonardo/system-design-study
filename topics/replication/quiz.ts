import { p, same, type Question } from '../types.ts';

export const quiz: Question[] = [
  {
    ask: p('What is a replica?', 'O que é uma réplica?'),
    right: p(
      'A full copy of the data on another machine',
      'Uma cópia completa dos dados em outra máquina',
    ),
    wrong: [
      p('One part of the data on its own machine', 'Uma parte dos dados em uma máquina própria'),
      p('A list of all the changes made in a day', 'Uma lista das mudanças feitas em um dia'),
      p(
        'A temporary copy that expires after a while',
        'Uma cópia temporária que expira após um tempo',
      ),
    ],
    why: p(
      'A part of the data would be a shard. A copy that expires would be a cache.',
      'Uma parte dos dados seria um shard. Uma cópia que expira seria um cache.',
    ),
  },
  {
    ask: p(
      'What do the letters N, W and R mean in a quorum?',
      'O que significam as letras N, W e R em um quórum?',
    ),
    right: p(
      'Copies, confirmations to write, copies asked to read',
      'Cópias, confirmações na escrita, cópias consultadas',
    ),
    wrong: [
      p(
        'Nodes that failed, writes per second, reads per second',
        'Nós com falha, escritas por segundo, leituras por segundo',
      ),
      p(
        'Network delay, waiting time, retries before giving up',
        'Atraso da rede, tempo de espera, tentativas até desistir',
      ),
      p(
        'New rows, written rows and removed rows in a table',
        'Linhas novas, linhas gravadas e linhas removidas da tabela',
      ),
    ],
    why: p(
      'For example N = 3, W = 2, R = 2: three copies exist, and two take part in every operation.',
      'Por exemplo, N = 3, W = 2, R = 2: existem três cópias, e duas participam de cada operação.',
    ),
  },
  {
    ask: p('What is replication lag?', 'O que é o atraso de replicação (replication lag)?'),
    right: p(
      'The time until a copy receives a change',
      'O tempo até uma cópia receber uma mudança',
    ),
    wrong: [
      p('The time a machine needs to restart', 'O tempo que uma máquina leva para reiniciar'),
      p('The time users wait for a web page', 'O tempo que usuários esperam por uma página'),
      p('The time between two daily backups', 'O tempo entre dois backups diários'),
    ],
    why: p(
      'It is usually milliseconds, but it can grow to minutes when a copy is overloaded or far away.',
      'Costuma ser de milissegundos, mas pode virar minutos se a cópia estiver sobrecarregada ou longe.',
    ),
  },
  {
    ask: p('What is a stale read?', 'O que é uma leitura desatualizada (stale read)?'),
    right: p(
      'Getting an old value after a newer one was saved',
      'Receber um valor antigo depois de salvarem um novo',
    ),
    wrong: [
      p(
        'Getting an error because a machine is offline',
        'Receber um erro porque uma máquina está fora do ar',
      ),
      p('Reading the same value two times in a row', 'Ler o mesmo valor duas vezes seguidas'),
      p(
        'Reading a value that was never written at all',
        'Ler um valor que nunca chegou a ser gravado',
      ),
    ],
    why: p(
      'The copy that answered had not received the change yet. The answer looks normal, which makes it hard to notice.',
      'A cópia que respondeu ainda não tinha recebido a mudança. A resposta parece normal, o que dificulta notar.',
    ),
  },
  {
    ask: p(
      'What is the difference between synchronous and asynchronous replication?',
      'Qual é a diferença entre replicação síncrona e assíncrona?',
    ),
    right: p('Whether the write waits for the copies', 'Se a escrita espera ou não pelas cópias'),
    wrong: [
      p('Whether the copies are encrypted', 'Se as cópias são criptografadas ou não'),
      p('Whether there are two or three copies', 'Se há duas ou três cópias dos dados'),
      p('Whether the copies can be read by users', 'Se os usuários podem ler as cópias'),
    ],
    why: p(
      'Waiting is safer and slower. Not waiting is faster, but the newest writes can be lost in a crash.',
      'Esperar é mais seguro e mais lento. Não esperar é mais rápido, mas as últimas escritas podem se perder em uma queda.',
    ),
  },
  {
    ask: p('Does replication replace backups?', 'A replicação substitui os backups?'),
    right: p(
      'No, a mistaken delete is copied as well',
      'Não, uma exclusão por engano também é copiada',
    ),
    wrong: [
      p(
        'Yes, as long as there are at least three copies',
        'Sim, desde que haja pelo menos três cópias',
      ),
      p(
        'Yes, because the copies are on other machines',
        'Sim, porque as cópias estão em outras máquinas',
      ),
      p(
        'No, because replicas can only store new rows',
        'Não, porque réplicas só guardam linhas novas',
      ),
    ],
    why: p(
      'Replication protects from broken machines. A backup lets you go back to before the mistake.',
      'A replicação protege contra máquinas quebradas. Um backup permite voltar para antes do erro.',
    ),
  },
  {
    ask: p(
      'In the simulation with N = 3, you set W = 1 and R = 1. Why do some reads return an old value?',
      'Na simulação com N = 3, você coloca W = 1 e R = 1. Por que algumas leituras devolvem um valor antigo?',
    ),
    right: p(
      'The copy asked may not have the write yet',
      'A cópia consultada pode ainda não ter a escrita',
    ),
    wrong: [
      p('One of the copies always has broken data', 'Uma das cópias sempre tem dados corrompidos'),
      p(
        'The write is thrown away by two of the copies',
        'A escrita é descartada por duas das cópias',
      ),
      p(
        'Reads are answered before any write is sent',
        'Leituras são respondidas antes de qualquer escrita',
      ),
    ],
    why: p(
      'One copy confirmed and another one was asked. Nothing makes them the same copy.',
      'Uma cópia confirmou e outra foi consultada. Nada obriga que sejam a mesma.',
    ),
  },
  {
    ask: p(
      'In the simulation, why does W + R > N always return the latest confirmed write?',
      'Na simulação, por que W + R > N sempre devolve a última escrita confirmada?',
    ),
    right: p(
      'The two groups share at least one copy',
      'Os dois grupos têm ao menos uma cópia em comum',
    ),
    wrong: [
      p('All copies receive the write together', 'Todas as cópias recebem a escrita juntas'),
      p(
        'Reads wait until every copy has caught up',
        'Leituras esperam todas as cópias se atualizarem',
      ),
      p('The coordinator remembers every value', 'O coordenador lembra de todos os valores'),
    ],
    why: p(
      'If 2 of 3 have the write and you ask 2 of 3, one of those you ask must have it. The newest version wins.',
      'Se 2 de 3 têm a escrita e você consulta 2 de 3, uma das consultadas precisa tê-la. A versão mais nova vence.',
    ),
  },
  {
    ask: p(
      'In the simulation, you raise W from 1 to 3. Why do writes take longer?',
      'Na simulação, você sobe W de 1 para 3. Por que as escritas demoram mais?',
    ),
    right: p(
      'They wait for the slowest of three copies',
      'Elas esperam a mais lenta das três cópias',
    ),
    wrong: [
      p('The same data is written three times larger', 'O mesmo dado é gravado três vezes maior'),
      p('Reads get to go first in the queue', 'As leituras passam na frente na fila'),
      p('The copies write one after another', 'As cópias gravam uma depois da outra'),
    ],
    why: p(
      'The updates leave together. With W = 1 the first confirmation is enough. With W = 3 the last one decides.',
      'As atualizações saem juntas. Com W = 1 basta a primeira confirmação. Com W = 3 quem decide é a última.',
    ),
  },
  {
    ask: p(
      'In the simulation with N = 3, W = 2 and R = 2, one copy crashes. What happens?',
      'Na simulação com N = 3, W = 2 e R = 2, uma cópia cai. O que acontece?',
    ),
    right: p('Everything still works', 'Tudo continua funcionando'),
    wrong: [
      p('Writes are refused, reads work', 'Escritas são recusadas, leituras funcionam'),
      p('Reads return old values', 'Leituras devolvem valores antigos'),
      p('Everything is refused', 'Tudo é recusado'),
    ],
    why: p(
      'Two copies are left, and both numbers are 2. A second crash would stop everything.',
      'Restam duas cópias, e os dois números são 2. Uma segunda queda pararia tudo.',
    ),
  },
  {
    ask: p(
      'In the simulation with N = 3, W = 3 and R = 1, one copy crashes. What happens?',
      'Na simulação com N = 3, W = 3 e R = 1, uma cópia cai. O que acontece?',
    ),
    right: p('Writes are refused, reads go on', 'Escritas são recusadas, leituras continuam'),
    wrong: [
      p('Reads are refused, writes go on', 'Leituras são recusadas, escritas continuam'),
      p('Nothing changes for anybody', 'Nada muda para ninguém'),
      p('Both are refused right away', 'As duas são recusadas na hora'),
    ],
    why: p(
      'A write needs all three confirmations and can no longer get them. A read needs any one copy.',
      'Uma escrita precisa das três confirmações e não consegue mais. Uma leitura precisa de qualquer cópia.',
    ),
  },
  {
    ask: p(
      'In the simulation, a copy comes back after a crash. Why does it say "behind" for a moment?',
      'Na simulação, uma cópia volta depois de cair. Por que ela mostra "atrás" por um momento?',
    ),
    right: p(
      'It missed the writes made while it was down',
      'Perdeu as escritas feitas enquanto estava fora',
    ),
    wrong: [
      p('It lost all of its data when it stopped', 'Perdeu todos os dados quando parou'),
      p('It has to wait for users to visit again', 'Precisa esperar os usuários visitarem de novo'),
      p('It is placed further away than before', 'Fica em um lugar mais distante que antes'),
    ],
    why: p(
      'It has the old versions and asks the others for what it missed. Until then, a quorum hides that it is behind.',
      'Ela tem as versões antigas e pede às outras o que perdeu. Até lá, o quórum esconde que ela está atrasada.',
    ),
  },
  {
    ask: p(
      'N = 5 and W = 3. What is the smallest R that never returns an old value?',
      'N = 5 e W = 3. Qual é o menor R que nunca devolve um valor antigo?',
    ),
    right: same('3'),
    wrong: [same('1'), same('2'), same('5')],
    why: p('W + R must be more than 5. 3 + 3 = 6.', 'W + R precisa ser maior que 5. 3 + 3 = 6.'),
  },
  {
    ask: p(
      'With N = 5, W = 3 and R = 3, how many copies can crash while everything keeps working?',
      'Com N = 5, W = 3 e R = 3, quantas cópias podem cair e tudo continuar funcionando?',
    ),
    right: same('2'),
    wrong: [same('0'), same('1'), same('3')],
    why: p(
      'Three must be left to confirm writes and answer reads. 5 − 3 = 2.',
      'Três precisam sobrar para confirmar escritas e responder leituras. 5 − 3 = 2.',
    ),
  },
  {
    ask: p(
      'Three copies confirm a write after 5, 20 and 200 ms. How long does the write take with W = 2?',
      'Três cópias confirmam uma escrita após 5, 20 e 200 ms. Quanto demora a escrita com W = 2?',
    ),
    right: same('20 ms'),
    wrong: [same('5 ms'), same('200 ms'), same('25 ms')],
    why: p(
      'The second confirmation arrives at 20 ms. The slow copy catches up later, and nobody waits for it.',
      'A segunda confirmação chega em 20 ms. A cópia lenta se atualiza depois, e ninguém espera por ela.',
    ),
  },
  {
    ask: p(
      'Each copy is down 1% of the time, independently. With W = 1 and 3 copies, how often are writes impossible?',
      'Cada cópia fica fora 1% do tempo, de forma independente. Com W = 1 e 3 cópias, com que frequência não dá para gravar?',
    ),
    right: p('0.0001% of the time', '0,0001% do tempo'),
    wrong: [
      p('3% of the time', '3% do tempo'),
      p('1% of the time', '1% do tempo'),
      p('0.33% of the time', '0,33% do tempo'),
    ],
    why: p(
      'All three must be down together: 0.01 × 0.01 × 0.01. In practice failures are often related, such as a power cut.',
      'As três precisam cair juntas: 0,01 × 0,01 × 0,01. Na prática as falhas costumam ter ligação, como uma queda de energia.',
    ),
  },
  {
    ask: p(
      'A page shows how many people liked a photo. Which setting makes sense?',
      'Uma página mostra quantas pessoas curtiram uma foto. Qual configuração faz sentido?',
    ),
    right: p(
      'R = 1, since a slightly old number is fine',
      'R = 1, pois um número meio antigo serve',
    ),
    wrong: [
      p('R = N, since the number must be exact', 'R = N, pois o número precisa ser exato'),
      p(
        'W = N, so that no like is ever counted late',
        'W = N, para nenhuma curtida contar com atraso',
      ),
      p('One copy, since likes are not important', 'Uma cópia, pois curtidas não importam'),
    ],
    why: p(
      'Nobody is harmed by 1,204 instead of 1,207, and the page is faster and keeps working in a crash.',
      'Ninguém se prejudica com 1.204 em vez de 1.207, e a página fica mais rápida e continua no ar em uma queda.',
    ),
  },
  {
    ask: p(
      'A user saves a new profile photo, reloads, and sees the old one. Which fix is the lightest?',
      'Uma pessoa salva uma foto nova, recarrega e vê a antiga. Qual correção é a mais leve?',
    ),
    right: p(
      'Read their own profile from the main copy',
      'Ler o próprio perfil a partir da cópia principal',
    ),
    wrong: [
      p(
        'Make every read of every user ask all copies',
        'Fazer toda leitura consultar todas as cópias',
      ),
      p('Remove all of the replicas from the system', 'Remover todas as réplicas do sistema'),
      p(
        'Ask users to wait a minute before reloading',
        'Pedir para esperar um minuto antes de recarregar',
      ),
    ],
    why: p(
      'This is called read-your-own-writes. Only the person who made the change notices the delay, so only they need the fresh copy.',
      'Isso se chama read-your-own-writes. Só quem fez a mudança nota o atraso, então só essa pessoa precisa da cópia atual.',
    ),
  },
  {
    ask: p(
      'The network between two data centres breaks, and each side has some of the copies. What must a system choose?',
      'A rede entre dois data centers cai, e cada lado tem parte das cópias. O que o sistema precisa escolher?',
    ),
    right: p(
      'To refuse some requests or risk old answers',
      'Recusar pedidos ou arriscar respostas antigas',
    ),
    wrong: [
      p('To delete one side or to delete the other', 'Apagar um lado ou apagar o outro'),
      p('To encrypt the data or to compress it', 'Criptografar os dados ou comprimi-los'),
      p('To add more shards or to remove some', 'Adicionar mais shards ou remover alguns'),
    ],
    why: p(
      'This is the CAP theorem. While the two sides cannot talk, you get consistency or availability, not both.',
      'Esse é o teorema CAP. Enquanto os lados não se falam, você tem consistência ou disponibilidade, não as duas.',
    ),
  },
  {
    ask: p(
      'An app reads a thousand times more than it writes. Which quorum with N = 3 makes reads fast and still up to date?',
      'Um app lê mil vezes mais do que grava. Qual quórum com N = 3 deixa a leitura rápida e ainda atual?',
    ),
    right: p('W = 3 and R = 1', 'W = 3 e R = 1'),
    wrong: [
      p('W = 1 and R = 3', 'W = 1 e R = 3'),
      p('W = 1 and R = 1', 'W = 1 e R = 1'),
      p('W = 2 and R = 1', 'W = 2 e R = 1'),
    ],
    why: p(
      '3 + 1 is more than 3, and each read asks a single copy. The price is that one crash stops writes.',
      '3 + 1 é maior que 3, e cada leitura consulta uma cópia só. O preço é que uma queda para as escritas.',
    ),
  },
];
