import { p, same, type Area } from '../types.ts';
import { from } from './sources.ts';

export const fundamentals: Area = {
  title: p('Fundamentals', 'Fundamentos'),
  text: p(
    'How a computer runs a program, and what the operating system does for it. Performance, concurrency and Node.js itself all rest on this.',
    'Como um computador executa um programa e o que o sistema operacional faz por ele. Desempenho, concorrência e o próprio Node.js se apoiam nisso.',
  ),
  steps: [
    {
      title: p('How computers run programs', 'Como computadores executam programas'),
      text: p(
        'From the code you write to the instructions the processor follows, and where the data lives meanwhile.',
        'Do código que você escreve até as instruções que o processador segue, e onde os dados ficam enquanto isso.',
      ),
      subjects: [
        {
          title: same('CPU'),
          text: p(
            'The processor reads an instruction, works out what it means and carries it out, billions of times per second. It keeps recent data in small, very fast caches, so data that is close together is quicker to use.',
            'O processador lê uma instrução, entende o que ela pede e a executa, bilhões de vezes por segundo. Ele guarda dados recentes em caches pequenos e muito rápidos, por isso dados próximos uns dos outros são mais rápidos de usar.',
          ),
          links: [from.contextSwitch, from.cs50Week1],
        },
        {
          title: same('RAM'),
          text: p(
            'Main memory holds the code and data of running programs, and loses everything when the power goes off. A read takes about 100 nanoseconds, roughly 100 times longer than the fastest CPU cache.',
            'A memória principal guarda o código e os dados dos programas em execução, e perde tudo sem energia. Uma leitura leva cerca de 100 nanossegundos, umas 100 vezes mais que o cache mais rápido da CPU.',
          ),
          links: [from.cs50Week4],
        },
        {
          title: p('Source code and machine code', 'Código fonte e código de máquina'),
          text: p(
            'Source code is text for people. Machine code is the list of binary instructions the processor understands. Compilers and interpreters bridge the two.',
            'Código fonte é texto para pessoas. Código de máquina é a lista de instruções binárias que o processador entende. Compiladores e interpretadores fazem a ponte entre os dois.',
          ),
          links: [from.cs50Week1, from.programVsProcess],
        },
        {
          title: p('Compilation', 'Compilação'),
          text: p(
            'Compiling translates a program into another form before it runs, and finds some mistakes on the way. TypeScript is compiled to JavaScript, and V8 later compiles that JavaScript to machine code.',
            'Compilar é traduzir um programa para outra forma antes de rodar, achando alguns erros no caminho. TypeScript é compilado para JavaScript, e depois o V8 compila esse JavaScript para código de máquina.',
          ),
          links: [from.cs50Week1, from.cs50Week2],
        },
        {
          title: p(
            'Preprocessing, compiling, assembling and linking',
            'Preprocessing, compiling, assembling e linking',
          ),
          text: p(
            'A C program is built in four stages: expand the includes, turn the code into assembly, turn that into machine code, and join all the parts in one file. Node.js and its native packages are built this way.',
            'Um programa em C é montado em quatro etapas: expandir os includes, transformar o código em assembly, transformar isso em código de máquina e juntar as partes em um arquivo. O Node.js e os pacotes nativos são feitos assim.',
          ),
          links: [from.cs50Week2],
        },
        {
          title: p('Memory addresses', 'Endereços de memória'),
          text: p(
            'Every byte of memory has a number, its address. A pointer is a variable that holds one. JavaScript hides pointers, but an object variable still holds a reference, which is why two variables can change the same object.',
            'Cada byte da memória tem um número, o endereço. Um ponteiro é uma variável que guarda um deles. JavaScript esconde os ponteiros, mas uma variável de objeto ainda guarda uma referência, por isso duas variáveis podem mudar o mesmo objeto.',
          ),
          links: [from.cs50Week4],
        },
        {
          title: same('Stack'),
          text: p(
            'The stack is the memory for function calls: local variables and where to return to. The last call in is the first one out. It is very fast and quite small.',
            'A stack é a memória das chamadas de função: variáveis locais e para onde voltar. A última chamada a entrar é a primeira a sair. É muito rápida e bem pequena.',
          ),
          links: [from.cs50Week4],
        },
        {
          title: same('Heap'),
          text: p(
            'The heap is the memory for data that must outlive the function that made it, such as objects and arrays. It is large and flexible. Somebody has to free it: the programmer in C, the garbage collector in JavaScript.',
            'O heap é a memória para dados que precisam durar mais que a função que os criou, como objetos e arrays. É grande e flexível. Alguém precisa liberar: o programador em C, o garbage collector em JavaScript.',
          ),
          links: [from.cs50Week4],
        },
        {
          title: same('Call stack'),
          text: p(
            'Each call adds a frame to the stack and each return removes one. The stack trace of an error is this list, printed. A function that calls itself forever fills it up.',
            'Cada chamada coloca um frame na stack e cada retorno tira um. O stack trace de um erro é essa lista, impressa. Uma função que chama a si mesma para sempre enche a stack.',
          ),
          links: [from.cs50Week4],
        },
      ],
    },
    {
      title: p(
        'Operating system, processes and memory',
        'Sistema operacional, processos e memória',
      ),
      text: p(
        'How one machine runs many programs at once and keeps them out of each other’s way.',
        'Como uma máquina roda muitos programas ao mesmo tempo sem que um atrapalhe o outro.',
      ),
      subjects: [
        {
          title: p('Operating system', 'Sistema operacional'),
          text: p(
            'It manages the hardware and gives programs simpler things to use: files, processes, network connections. A program asks for them through system calls.',
            'Ele cuida do hardware e dá aos programas coisas mais simples de usar: arquivos, processos, conexões de rede. O programa pede isso por meio de system calls.',
          ),
          links: [from.kernelMode, from.osSpecific],
        },
        {
          title: p('Process', 'Processo'),
          text: p(
            'A process is a program that is running, with its own memory and open files. One process cannot read the memory of another. Each `node server.ts` you start is a process.',
            'Processo é um programa em execução, com memória e arquivos abertos só dele. Um processo não lê a memória de outro. Cada `node server.ts` que você inicia é um processo.',
          ),
          links: [from.programVsProcess, from.processes, from.scheduling],
        },
        {
          title: same('Thread'),
          text: p(
            'A thread is one line of execution inside a process. Threads of the same process share its memory, and each has its own stack. Your JavaScript runs on one thread unless you ask for more.',
            'Uma thread é uma linha de execução dentro de um processo. As threads do mesmo processo dividem a memória, e cada uma tem a própria stack. Seu JavaScript roda em uma thread, a não ser que você peça mais.',
          ),
          links: [from.threadsSingleCore, from.threadsMulticore],
        },
        {
          title: p('Process or thread', 'Processo ou thread'),
          text: p(
            'Processes are isolated, so a crash stays contained, but they cost more to create and must send messages to talk. Threads are lighter and share memory, so they must take turns when they change it.',
            'Processos são isolados, então uma queda fica contida, mas custam mais para criar e precisam trocar mensagens. Threads são mais leves e dividem a memória, por isso precisam se revezar ao mudá-la.',
          ),
          links: [from.threadsMulticore, from.ipc],
        },
        {
          title: same('Context switch'),
          text: p(
            'To move from one thread to another, the CPU saves the state of the first and loads the state of the second. Each switch takes a few microseconds. With thousands of busy threads, that becomes real work.',
            'Para trocar de uma thread para outra, a CPU salva o estado da primeira e carrega o da segunda. Cada troca leva alguns microssegundos. Com milhares de threads ocupadas, isso vira trabalho de verdade.',
          ),
          links: [from.contextSwitch, from.scheduling],
        },
        {
          title: p('Virtual memory', 'Memória virtual'),
          text: p(
            'Each process sees its own private range of addresses, and the operating system maps it to the real memory. That keeps processes apart, and lets them ask for more than the machine has.',
            'Cada processo enxerga uma faixa de endereços só dele, e o sistema operacional liga essa faixa à memória real. Isso separa os processos e permite pedir mais do que a máquina tem.',
          ),
          links: [from.memoryProtection],
        },
        {
          title: same('Address space'),
          text: p(
            'This is the full range of addresses a process may use, split into regions: the code, the global data, the heap and one stack per thread.',
            'É a faixa completa de endereços que um processo pode usar, dividida em regiões: o código, os dados globais, o heap e uma stack por thread.',
          ),
          links: [from.processes, from.memoryProtection],
        },
        {
          title: p('Paging', 'Paginação'),
          text: p(
            'Memory is handed out in fixed blocks called pages, usually 4 KB. When a program touches a page that is not in RAM, a page fault makes the system load it, sometimes from the much slower disk.',
            'A memória é entregue em blocos fixos chamados páginas, em geral de 4 KB. Quando o programa toca uma página que não está na RAM, um page fault faz o sistema carregá-la, às vezes do disco, que é muito mais lento.',
          ),
          links: [from.osSeries],
        },
        {
          title: p('Input and output (I/O)', 'Entrada e saída (I/O)'),
          text: p(
            'I/O is any exchange with the disk, the network or a device. It is thousands of times slower than the CPU. Node.js is built around this: it starts the I/O and does other work until the answer comes.',
            'I/O é qualquer troca com o disco, a rede ou um dispositivo. É milhares de vezes mais lento que a CPU. O Node.js foi feito em torno disso: inicia o I/O e faz outra coisa até a resposta chegar.',
          ),
          links: [from.kernelMode, from.libuvDesign],
        },
      ],
    },
  ],
};
