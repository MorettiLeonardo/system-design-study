import { p, same, type Area } from '../types.ts';
import { from } from './sources.ts';

export const node: Area = {
  title: p('TypeScript and Node.js', 'TypeScript e Node.js'),
  text: p(
    'How your TypeScript really runs: the engine and its memory, one thread that serves thousands of people, and what a framework and an ORM do behind your back.',
    'Como o seu TypeScript roda de verdade: o motor e a memória dele, uma thread que atende milhares de pessoas, e o que um framework e um ORM fazem sem você ver.',
  ),
  steps: [
    {
      title: p('TypeScript, V8 and memory', 'TypeScript, V8 e memória'),
      text: p(
        'What is left of your types when the program runs, and how the engine turns the rest into fast code.',
        'O que sobra dos seus tipos quando o programa roda e como o motor transforma o resto em código rápido.',
      ),
      subjects: [
        {
          title: p('TypeScript, V8 and Node.js', 'TypeScript, V8 e Node.js'),
          text: p(
            'TypeScript checks your code and then steps away. V8, the engine made for Chrome, runs the JavaScript that remains. Node.js puts files, network and timers around V8.',
            'O TypeScript confere o seu código e sai de cena. O V8, o motor feito para o Chrome, roda o JavaScript que sobra. O Node.js coloca arquivos, rede e timers em volta do V8.',
          ),
          links: [from.nodeV8, from.tsBasics],
        },
        {
          title: p('Types disappear', 'Os tipos desaparecem'),
          text: p(
            'Types do not exist while the program runs. Node.js can run a `.ts` file directly by erasing them, and it checks nothing. So run `tsc --noEmit` in CI, and never trust a type on data that came from outside.',
            'Os tipos não existem enquanto o programa roda. O Node.js roda um arquivo `.ts` direto apagando os tipos, e não confere nada. Então rode `tsc --noEmit` no CI, e nunca confie no tipo de um dado que veio de fora.',
          ),
          links: [from.nodeTypescript, from.tsBasics],
        },
        {
          title: p('Structural typing', 'Tipagem estrutural'),
          text: p(
            'TypeScript compares shapes, not names. If an object has the right fields, it fits, whatever its class is called. A user id and an order id are both strings, so the compiler lets you swap them by mistake.',
            'O TypeScript compara formatos, não nomes. Se o objeto tem os campos certos, ele serve, não importa o nome da classe. O id de um usuário e o de um pedido são strings, então o compilador deixa você trocar um pelo outro sem querer.',
          ),
          links: [from.tsCompatibility],
        },
        {
          title: same('Bytecode'),
          text: p(
            'V8 first turns your JavaScript into bytecode, short instructions for a virtual machine, and starts running it at once. You can print it with `node --print-bytecode`.',
            'O V8 primeiro transforma o seu JavaScript em bytecode, instruções curtas para uma máquina virtual, e começa a rodar na hora. Dá para imprimir com `node --print-bytecode`.',
          ),
          links: [from.v8Ignition],
        },
        {
          title: p('JIT compilation', 'Compilação JIT'),
          text: p(
            'V8 watches which functions run often and compiles those to machine code while the program runs. It bets that the types stay the same. Pass a string where numbers always came and it throws the fast version away.',
            'O V8 observa quais funções rodam muito e as compila para código de máquina com o programa rodando. Ele aposta que os tipos continuam iguais. Passe uma string onde sempre vieram números e ele joga fora a versão rápida.',
          ),
          links: [from.v8Maglev],
        },
        {
          title: same('Hidden classes'),
          text: p(
            'V8 gives objects with the same fields in the same order a shared description, and finds a field quickly through it. Create all the fields in the constructor, always in the same order, and avoid `delete`.',
            'O V8 dá a objetos com os mesmos campos, na mesma ordem, uma descrição em comum, e por ela acha um campo rápido. Crie todos os campos no construtor, sempre na mesma ordem, e evite `delete`.',
          ),
          links: [from.v8Classes],
        },
        {
          title: p('Loading modules', 'Carregamento de módulos'),
          text: p(
            'Each file runs once, on the first import, and everybody gets the same copy. That is why a module can hold one shared connection pool. New code uses `import`, and `require` is the older system.',
            'Cada arquivo roda uma vez, no primeiro import, e todos recebem a mesma cópia. Por isso um módulo pode guardar um pool de conexões compartilhado. Código novo usa `import`, e `require` é o sistema antigo.',
          ),
          links: [from.nodeModules],
        },
        {
          title: same('Call stack'),
          text: p(
            'V8 has one call stack for your JavaScript, of about 1 MB. While a function is on it, nothing else in your code can run, not even another request.',
            'O V8 tem uma call stack para o seu JavaScript, de cerca de 1 MB. Enquanto uma função está nela, nada mais do seu código roda, nem outra requisição.',
          ),
          links: [from.mdnExecution],
        },
        {
          title: p('The V8 heap', 'O heap do V8'),
          text: p(
            'Objects, strings and functions live here. The limit depends on the machine, and `--max-old-space-size` changes it. The content of a `Buffer` is outside this heap, so a process can use more memory than the heap shows.',
            'Objetos, strings e funções ficam aqui. O limite depende da máquina, e `--max-old-space-size` o altera. O conteúdo de um `Buffer` fica fora desse heap, então o processo pode usar mais memória do que o heap mostra.',
          ),
          links: [from.nodeMemory],
        },
        {
          title: same('Garbage collection'),
          text: p(
            'The garbage collector finds objects that the program can no longer reach and frees their memory. You never call it. You help it by letting go of what you no longer need.',
            'O garbage collector acha os objetos que o programa não alcança mais e libera a memória. Você nunca o chama. Você ajuda soltando o que não precisa mais.',
          ),
          links: [from.v8Garbage, from.mdnMemory],
        },
        {
          title: same('GC roots'),
          text: p(
            'The search starts from the roots: global variables and whatever the running functions hold. Anything that can be reached from there stays. One forgotten reference keeps a whole tree of objects alive.',
            'A busca começa nas raízes: variáveis globais e o que as funções em execução seguram. Tudo que se alcança dali fica. Uma referência esquecida mantém viva uma árvore inteira de objetos.',
          ),
          links: [from.mdnMemory, from.v8Garbage],
        },
        {
          title: p('Young and old objects', 'Objetos jovens e velhos'),
          text: p(
            'Most objects die young, such as the ones made for a single request. V8 cleans the small young area often and quickly. What survives two cleanings moves to the old area, which is cleaned rarely.',
            'A maioria dos objetos morre jovem, como os criados para uma única requisição. O V8 limpa a área jovem, que é pequena, com frequência e rapidez. O que sobrevive a duas limpezas vai para a área velha, limpa raramente.',
          ),
          links: [from.v8Garbage],
        },
        {
          title: p('Pauses', 'Pausas'),
          text: p(
            'Part of the cleaning stops your code. V8 does most of it on other threads, so a pause is usually a few milliseconds. A heap that is nearly full makes the pauses long and frequent, and every request waits.',
            'Parte da limpeza para o seu código. O V8 faz a maior parte em outras threads, então a pausa costuma ser de poucos milissegundos. Um heap quase cheio deixa as pausas longas e frequentes, e toda requisição espera.',
          ),
          links: [from.v8Garbage],
        },
        {
          title: p('Memory leaks', 'Vazamentos de memória'),
          text: p(
            'Memory leaks when something you no longer need can still be reached. The usual causes are a `Map` used as a cache without a limit, listeners that are never removed, and timers that are never cleared.',
            'A memória vaza quando algo que você não precisa mais ainda pode ser alcançado. As causas comuns são um `Map` usado como cache sem limite, listeners nunca removidos e timers nunca cancelados.',
          ),
          links: [from.nodeSnapshots, from.nodeMemory],
        },
        {
          title: p('Heap out of memory', 'Heap sem memória'),
          text: p(
            'The process stops with "JavaScript heap out of memory". Take two heap snapshots some minutes apart and compare them: what keeps growing is your leak. A higher limit only delays it.',
            'O processo para com "JavaScript heap out of memory". Tire dois heap snapshots com alguns minutos de diferença e compare: o que só cresce é o vazamento. Aumentar o limite só adia.',
          ),
          links: [from.nodeSnapshots],
        },
        {
          title: p('Stack overflow', 'Estouro da stack'),
          text: p(
            '"Maximum call stack size exceeded" means too many calls inside each other, around ten thousand. It is nearly always recursion without an end. For very deep data, use a loop with your own stack.',
            '"Maximum call stack size exceeded" quer dizer chamadas demais uma dentro da outra, por volta de dez mil. Quase sempre é recursão sem fim. Para dados muito profundos, use um laço com uma pilha sua.',
          ),
          links: [from.mdnRecursion],
        },
      ],
    },
    {
      title: p('Foundations of concurrency', 'Fundamentos de concorrência'),
      text: p(
        'Ideas that hold in any language. In Node.js most of these problems appear between one `await` and the next, or between two copies of your app.',
        'Ideias que valem em qualquer linguagem. No Node.js, a maioria desses problemas aparece entre um `await` e o próximo, ou entre duas cópias do seu app.',
      ),
      subjects: [
        {
          title: p('Process or thread, again', 'Processo ou thread, de novo'),
          text: p(
            'Threads share memory and must take turns. Processes do not, and send messages. Node.js leans to the second idea: even its threads share nothing unless you ask.',
            'Threads dividem a memória e precisam se revezar. Processos não dividem, e trocam mensagens. O Node.js prefere a segunda ideia: nem as threads dele dividem algo, a não ser que você peça.',
          ),
          links: [from.ipc, from.nodeWorkers],
        },
        {
          title: p('Concurrency and parallelism', 'Concorrência e paralelismo'),
          text: p(
            'Concurrency is one cook with three pots, moving between them. Parallelism is three cooks. One Node.js thread is concurrent: it can wait for thousands of answers, but computes only one thing at a time.',
            'Concorrência é um cozinheiro com três panelas, indo de uma a outra. Paralelismo são três cozinheiros. Uma thread de Node.js é concorrente: espera milhares de respostas, mas calcula uma coisa por vez.',
          ),
          links: [from.threadsSingleCore, from.threadsMulticore],
        },
        {
          title: same('Race condition'),
          text: p(
            'The result depends on who gets there first. Two withdrawals of 10 both read a balance of 100, both wait, and both save 90. One of them is lost, on a single thread, because of the `await` in the middle.',
            'O resultado depende de quem chega primeiro. Dois saques de 10 leem o mesmo saldo de 100, os dois esperam e os dois salvam 90. Um deles se perde, em uma única thread, por causa do `await` no meio.',
          ),
          links: [from.raceConditions],
        },
        {
          title: p('Critical section', 'Seção crítica'),
          text: p(
            'This is the part of the code that only one task may run at a time. In Node.js, code without an `await` is already one. As soon as you wait in the middle, others can come in.',
            'É a parte do código que só uma tarefa pode rodar por vez. No Node.js, código sem `await` já é uma. Assim que você espera no meio, outras podem entrar.',
          ),
          links: [from.mdnExecution],
        },
        {
          title: p('Safe sharing', 'Compartilhar com segurança'),
          text: p(
            'Data is safe to share when nobody changes it, when only one task can see it, or when everybody takes turns. A variable at the top of a module is seen by every request, so do not keep the current user there.',
            'É seguro dividir um dado quando ninguém o muda, quando só uma tarefa o vê, ou quando todas se revezam. Uma variável no topo de um módulo é vista por todas as requisições, então não guarde ali o usuário atual.',
          ),
          links: [from.nodeAsyncContext],
        },
        {
          title: same('Mutex'),
          text: p(
            'A mutex is a key to a room: one holder at a time, and the rest wait outside. The one who took it must give it back, even after an error, so release it in `finally`.',
            'Um mutex é a chave de uma sala: uma pessoa por vez, e as outras esperam fora. Quem pegou precisa devolver, mesmo depois de um erro, então libere no `finally`.',
          ),
          links: [from.mdnLocks],
        },
        {
          title: p('Kinds of lock', 'Tipos de lock'),
          text: p(
            'Some locks let many read and one write. Some give the turn to whoever waited longest. A lock in memory protects one process only. For several copies of your app, lock in the database.',
            'Alguns locks deixam muitos lerem e um escrever. Outros dão a vez a quem espera há mais tempo. Um lock na memória protege só um processo. Para várias cópias do app, trave no banco de dados.',
          ),
          links: [from.mdnLocks, from.postgresLocks],
        },
        {
          title: p('Semaphore', 'Semáforo'),
          text: p(
            'A semaphore has a fixed number of permits, say 10. Each task takes one and returns it, and the eleventh waits. Use it to call an API for a thousand items without sending a thousand requests at once.',
            'Um semáforo tem um número fixo de permissões, por exemplo 10. Cada tarefa pega uma e devolve, e a décima primeira espera. Use para chamar uma API para mil itens sem mandar mil requisições de uma vez.',
          ),
          links: [from.nodeBlocking],
        },
        {
          title: p('Atomicity', 'Atomicidade'),
          text: p(
            'An atomic operation happens completely or not at all, and nobody sees the middle. Read, wait, write is not atomic. `UPDATE accounts SET balance = balance - 10` is, so let the database do it.',
            'Uma operação atômica acontece inteira ou não acontece, e ninguém vê o meio. Ler, esperar e escrever não é atômico. `UPDATE accounts SET balance = balance - 10` é, então deixe o banco fazer.',
          ),
          links: [from.postgresTransactions, from.mdnAtomics],
        },
        {
          title: p('Visibility', 'Visibilidade'),
          text: p(
            'Between threads that share memory, a write by one may not be seen at once by another, because each core has its own cache. On a single thread this cannot happen.',
            'Entre threads que dividem memória, o que uma escreve pode não ser visto na hora pela outra, porque cada núcleo tem o próprio cache. Em uma única thread isso não acontece.',
          ),
          links: [from.mdnAtomics],
        },
        {
          title: same('Deadlock'),
          text: p(
            'A waits for B and B waits for A, forever. It needs no threads: two functions that take two locks in opposite orders are enough. Always take them in the same order, and give up after a time limit.',
            'A espera B e B espera A, para sempre. Nem precisa de threads: bastam duas funções que pegam dois locks em ordens opostas. Pegue sempre na mesma ordem e desista depois de um limite de tempo.',
          ),
          links: [from.postgresLocks],
        },
      ],
    },
    {
      title: p('Concurrency in Node.js', 'Concorrência no Node.js'),
      text: p(
        'How one thread serves thousands of connections, and what to do when one thread is not enough.',
        'Como uma thread atende milhares de conexões e o que fazer quando uma thread não basta.',
      ),
      subjects: [
        {
          title: same('Event loop'),
          text: p(
            'Node.js repeats one loop: take the next thing that is ready, a timer or an answer from the network, and run its callback to the end. If one callback takes 200 ms, everybody waits 200 ms.',
            'O Node.js repete um ciclo: pega a próxima coisa pronta, um timer ou uma resposta da rede, e roda o callback até o fim. Se um callback leva 200 ms, todo mundo espera 200 ms.',
          ),
          links: [from.nodeEventLoop, from.eventLoopTalk],
        },
        {
          title: p('Blocking the event loop', 'Bloquear o event loop'),
          text: p(
            'A large `JSON.parse`, a slow regular expression or any function that ends in `Sync` stops the whole server. Split the work into parts or move it to another thread.',
            'Um `JSON.parse` grande, uma expressão regular lenta ou qualquer função terminada em `Sync` para o servidor inteiro. Divida o trabalho em partes ou leve para outra thread.',
          ),
          links: [from.nodeBlocking],
        },
        {
          title: p('Microtasks and timers', 'Microtasks e timers'),
          text: p(
            'What follows an `await` is a microtask, and all of those run before the next timer or network event. So `setTimeout(f, 0)` runs after every promise that is already resolved.',
            'O que vem depois de um `await` é uma microtask, e todas elas rodam antes do próximo timer ou evento de rede. Então `setTimeout(f, 0)` roda depois de toda promise já resolvida.',
          ),
          links: [from.mdnMicrotasks, from.inTheLoop],
        },
        {
          title: same('Promises'),
          text: p(
            'A promise stands for a value that is not here yet. It ends once, with a value or with an error. A promise that fails and has no handler stops a Node.js process.',
            'Uma promise representa um valor que ainda não chegou. Ela termina uma vez, com um valor ou com um erro. Uma promise que falha sem ninguém tratar derruba o processo do Node.js.',
          ),
          links: [from.mdnPromises],
        },
        {
          title: same('async and await'),
          text: p(
            '`await` pauses this function, not the thread. Two awaits in a row take the sum of their times. If the second does not need the first, start both and wait for them together.',
            '`await` pausa esta função, não a thread. Dois awaits seguidos levam a soma dos tempos. Se o segundo não precisa do primeiro, inicie os dois e espere juntos.',
          ),
          links: [from.mdnPromises],
        },
        {
          title: p('Combining promises', 'Combinar promises'),
          text: p(
            '`Promise.all` waits for everything and fails on the first error, but the others keep running. `allSettled` gives you every result, good or bad. `race` ends with the first to finish.',
            '`Promise.all` espera tudo e falha no primeiro erro, mas as outras continuam rodando. `allSettled` entrega todos os resultados, bons ou ruins. `race` termina com a primeira que acabar.',
          ),
          links: [from.mdnPromise],
        },
        {
          title: p('Cancelling with AbortSignal', 'Cancelar com AbortSignal'),
          text: p(
            'A promise cannot be stopped from outside. Pass a signal to the function instead. `fetch(url, { signal: AbortSignal.timeout(2000) })` gives up after two seconds and closes the connection.',
            'Uma promise não pode ser parada por fora. Passe um sinal para a função. `fetch(url, { signal: AbortSignal.timeout(2000) })` desiste depois de dois segundos e fecha a conexão.',
          ),
          links: [from.mdnAbort],
        },
        {
          title: p('Thread pool', 'Pool de threads'),
          text: p(
            'Files, `scrypt`, compression and `dns.lookup` do not run on your thread. They use a pool of 4 threads inside Node.js. Four slow password hashes fill it, and reading a file then waits. `UV_THREADPOOL_SIZE` changes the size.',
            'Arquivos, `scrypt`, compressão e `dns.lookup` não rodam na sua thread. Usam um pool de 4 threads dentro do Node.js. Quatro hashes de senha lentos o enchem, e ler um arquivo passa a esperar. `UV_THREADPOOL_SIZE` muda o tamanho.',
          ),
          links: [from.libuvPool, from.nodeBlocking],
        },
        {
          title: same('Worker threads'),
          text: p(
            'A worker runs JavaScript on another thread, with its own event loop and memory. Data is copied to it as a message. Use workers for heavy calculation, not for waiting on the network, and keep a few alive in a pool.',
            'Um worker roda JavaScript em outra thread, com event loop e memória próprios. Os dados são copiados para ele em mensagens. Use para cálculo pesado, não para esperar a rede, e mantenha alguns vivos em um pool.',
          ),
          links: [from.nodeWorkers],
        },
        {
          title: p('Shared memory and Atomics', 'Memória compartilhada e Atomics'),
          text: p(
            'A `SharedArrayBuffer` is seen by several workers without copying. All the old thread problems come back with it. `Atomics` offers operations that no other thread can interrupt.',
            'Um `SharedArrayBuffer` é visto por vários workers sem cópia. Com ele voltam todos os velhos problemas de threads. O `Atomics` oferece operações que nenhuma outra thread interrompe.',
          ),
          links: [from.mdnAtomics, from.mdnSharedBuffer],
        },
        {
          title: p('A mutex for async code', 'Um mutex para código assíncrono'),
          text: p(
            'To keep a block with an `await` to one task at a time, make each task wait for the promise of the one before. It takes about ten lines, and it works inside one process only.',
            'Para deixar um bloco com `await` para uma tarefa por vez, faça cada tarefa esperar a promise da anterior. São umas dez linhas, e só funciona dentro de um processo.',
          ),
          links: [from.mdnLocks],
        },
        {
          title: p('Streams and backpressure', 'Streams e backpressure'),
          text: p(
            'A stream handles a 5 GB file in small pieces, using a few megabytes of memory. When the reader is slower than the writer, the writer must pause: that is backpressure. `pipeline` does it for you.',
            'Um stream trata um arquivo de 5 GB em pedaços pequenos, usando poucos megabytes de memória. Quando quem lê é mais lento que quem escreve, quem escreve precisa parar: é o backpressure. O `pipeline` faz isso por você.',
          ),
          links: [from.nodeBackpressure],
        },
        {
          title: p('Using every core', 'Usar todos os núcleos'),
          text: p(
            'One Node.js process keeps about one core busy with your code. To use eight, run eight copies, with the `cluster` module or with containers behind a load balancer. Whatever they share must live outside them.',
            'Um processo de Node.js ocupa cerca de um núcleo com o seu código. Para usar oito, rode oito cópias, com o módulo `cluster` ou com containers atrás de um load balancer. O que elas dividem precisa ficar fora delas.',
          ),
          links: [from.nodeCluster],
          topic: 'load-balancing',
        },
      ],
    },
    {
      title: p('NestJS and ORMs from the inside', 'NestJS e ORMs por dentro'),
      text: p(
        'NestJS is the TypeScript framework with the most structure, so it shows these ideas clearly. They also help with Fastify, Express or Hono, where you connect the parts yourself.',
        'O NestJS é o framework de TypeScript com mais estrutura, então mostra bem estas ideias. Elas também servem para Fastify, Express ou Hono, onde você mesmo liga as partes.',
      ),
      subjects: [
        {
          title: p('Inversion of control', 'Inversão de controle'),
          text: p(
            'The framework creates your objects and calls your code, not the other way around. You say what each part needs, and a container puts them together when the app starts.',
            'O framework cria os seus objetos e chama o seu código, e não o contrário. Você diz do que cada parte precisa, e um container monta tudo quando o app inicia.',
          ),
          links: [from.nestCustomProviders],
        },
        {
          title: p('Dependency injection', 'Injeção de dependência'),
          text: p(
            'A class receives what it needs in the constructor instead of creating it. A test can then pass a fake database. You do not need a framework for this: a function with parameters does the same.',
            'A classe recebe no construtor o que precisa, em vez de criar. Assim um teste pode passar um banco falso. Não é preciso um framework para isso: uma função com parâmetros faz o mesmo.',
          ),
          links: [from.nestProviders],
        },
        {
          title: same('Providers'),
          text: p(
            'A provider is anything the container can create and hand out, usually a class marked with `@Injectable()`. An interface cannot be the key to find one, because it disappears when the program runs. Use a class or a token.',
            'Um provider é qualquer coisa que o container cria e entrega, em geral uma classe com `@Injectable()`. Uma interface não pode ser a chave para achar um, porque ela desaparece quando o programa roda. Use uma classe ou um token.',
          ),
          links: [from.nestProviders, from.nestCustomProviders],
        },
        {
          title: p('Modules', 'Módulos'),
          text: p(
            'A module groups the providers of one subject, such as orders, and says which ones others may use. If two modules need each other, the border between them is probably in the wrong place.',
            'Um módulo agrupa os providers de um assunto, como pedidos, e diz quais os outros podem usar. Se dois módulos precisam um do outro, a fronteira entre eles deve estar no lugar errado.',
          ),
          links: [from.nestModules],
        },
        {
          title: same('Decorators'),
          text: p(
            'A decorator such as `@Get()` is a function that runs when the class is loaded and leaves a note on it. Nest reads those notes to build the routes. The method itself does not change.',
            'Um decorator como `@Get()` é uma função que roda quando a classe é carregada e deixa uma anotação nela. O Nest lê essas anotações para montar as rotas. O método em si não muda.',
          ),
          links: [from.tsDecorators, from.nestControllers],
        },
        {
          title: p('Starting and stopping', 'Iniciar e desligar'),
          text: p(
            'Nest calls `onModuleInit` when it starts and `onApplicationShutdown` when it stops, once you turn on the shutdown hooks. On a stop signal, finish the open requests and close the pool. Otherwise each deploy causes errors.',
            'O Nest chama `onModuleInit` ao iniciar e `onApplicationShutdown` ao parar, se você ligar os shutdown hooks. No sinal de parada, termine as requisições abertas e feche o pool. Sem isso, cada deploy gera erros.',
          ),
          links: [from.nestLifecycle],
        },
        {
          title: p('How long a provider lives', 'Quanto tempo vive um provider'),
          text: p(
            'By default there is one of each for the whole app, so never store the data of one request in it. Request scope creates a new one per request, and everything that depends on it is created again too.',
            'Por padrão existe um de cada para o app inteiro, então nunca guarde nele os dados de uma requisição. O escopo de requisição cria um novo por requisição, e tudo que depende dele também é criado de novo.',
          ),
          links: [from.nestScopes],
        },
        {
          title: p('The path of a request', 'O caminho de uma requisição'),
          text: p(
            'In Nest a request passes middleware, guards (may you?), interceptors, pipes (is the data valid?) and then your method. Interceptors see it again on the way out, and filters catch the errors. Fastify has the same idea with hooks.',
            'No Nest, a requisição passa por middleware, guards (pode?), interceptors, pipes (os dados são válidos?) e então o seu método. Os interceptors a veem de novo na saída, e os filters pegam os erros. O Fastify tem a mesma ideia com hooks.',
          ),
          links: [from.nestRequest, from.fastifyLifecycle],
        },
        {
          title: same('Controllers'),
          text: p(
            'A controller turns HTTP into a normal function call and the result back into HTTP. Keep it thin. When the rules live in a service, a queue worker can use them too.',
            'Um controller transforma HTTP em uma chamada de função comum e o resultado de volta em HTTP. Mantenha-o fino. Com as regras em um serviço, um worker de fila também consegue usá-las.',
          ),
          links: [from.nestControllers],
        },
        {
          title: p('Checking data at the door', 'Validar os dados na entrada'),
          text: p(
            '`await request.json() as Order` checks nothing. Describe the shape once with Zod, parse what comes in, and get the type from the schema. After this point the types tell the truth.',
            '`await request.json() as Order` não confere nada. Descreva o formato uma vez com Zod, valide o que chega e tire o tipo do schema. Desse ponto em diante, os tipos dizem a verdade.',
          ),
          links: [from.zod],
        },
        {
          title: p('SQL, query builder or ORM', 'SQL, query builder ou ORM'),
          text: p(
            'Three ways to reach the database. Plain SQL gives full control. A query builder is SQL with types. An ORM turns rows into objects and writes the SQL. Whichever you choose, read the SQL that is sent.',
            'Três jeitos de chegar ao banco. SQL puro dá controle total. Um query builder é SQL com tipos. Um ORM transforma linhas em objetos e escreve o SQL. Em qualquer caso, leia o SQL enviado.',
          ),
          links: [from.drizzle, from.prisma],
        },
        {
          title: p('Prisma and Drizzle', 'Prisma e Drizzle'),
          text: p(
            'Prisma has its own schema file and generates a typed client from it. In Drizzle the schema is TypeScript, and the queries look like SQL. Both return plain objects, and neither saves anything until you ask.',
            'O Prisma tem um arquivo de schema próprio e gera dele um cliente tipado. No Drizzle o schema é TypeScript, e as queries parecem SQL. Os dois devolvem objetos simples, e nenhum salva nada até você pedir.',
          ),
          links: [from.prisma, from.drizzle],
        },
        {
          title: p('Unit of work', 'Unidade de trabalho'),
          text: p(
            'MikroORM works another way: it remembers every object it loaded, notices what you changed and saves it all with one `flush`. That memory must belong to one request, or users will see each other’s data.',
            'O MikroORM funciona de outro jeito: lembra de cada objeto que carregou, percebe o que você mudou e salva tudo com um `flush`. Essa memória precisa ser de uma requisição só, ou um usuário verá dados do outro.',
          ),
          links: [from.mikroUnitOfWork, from.mikroIdentityMap],
        },
        {
          title: p('Migrations', 'Migrações'),
          text: p(
            'A migration is a file that changes the tables, kept with the code and run in order. Read the generated SQL before you use it. On a large table, even adding an index can block writes for minutes.',
            'Uma migração é um arquivo que muda as tabelas, guardado com o código e rodado em ordem. Leia o SQL gerado antes de usar. Em uma tabela grande, até criar um índice pode bloquear a escrita por minutos.',
          ),
          links: [from.drizzleMigrations],
        },
        {
          title: p('Loading relations', 'Carregar relações'),
          text: p(
            'Lazy loading reads the related rows when you touch them, and eager loading reads them with the first query. Prisma and Drizzle never load on their own: you name what you want. That is one surprise less.',
            'O carregamento lazy lê as linhas relacionadas quando você toca nelas, e o eager lê junto com a primeira query. Prisma e Drizzle nunca carregam sozinhos: você diz o que quer. É uma surpresa a menos.',
          ),
          links: [from.mikroLoading, from.drizzleRelations],
        },
        {
          title: p('The N+1 problem', 'O problema N+1'),
          text: p(
            'You load 100 orders, then ask for the customer of each one inside a loop: 101 queries instead of 1 or 2. Ask for the relation in the first query, or collect the ids and fetch them together.',
            'Você carrega 100 pedidos e depois busca o cliente de cada um em um laço: 101 queries em vez de 1 ou 2. Peça a relação na primeira query, ou junte os ids e busque todos de uma vez.',
          ),
          links: [from.mikroDataloaders, from.drizzleRelations],
        },
        {
          title: p('Transactions in code', 'Transações no código'),
          text: p(
            '`db.transaction(async (tx) => ...)` confirms at the end and undoes everything if you throw. Use `tx` for every query inside. One that uses `db` runs outside the transaction, and no error tells you.',
            '`db.transaction(async (tx) => ...)` confirma no fim e desfaz tudo se você lançar um erro. Use `tx` em toda query de dentro. Uma que usa `db` roda fora da transação, e nenhum erro avisa.',
          ),
          links: [from.drizzleTransactions, from.prismaTransactions],
        },
      ],
    },
  ],
};
