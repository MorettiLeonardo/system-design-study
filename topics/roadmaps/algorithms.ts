import { p, same, type Area } from '../types.ts';
import { from } from './sources.ts';

export const algorithms: Area = {
  title: p('Data structures and algorithms', 'Estruturas de dados e algoritmos'),
  text: p(
    'How to store data so that it is quick to use, and a small set of patterns that solve many problems. Practise each one by writing it in TypeScript.',
    'Como guardar dados para que sejam rápidos de usar, e um conjunto pequeno de padrões que resolve muitos problemas. Pratique cada um escrevendo em TypeScript.',
  ),
  steps: [
    {
      title: p('Big O and the basic structures', 'Big O e as estruturas básicas'),
      text: p(
        'How to say what an algorithm costs, and the structures that keep items in a line.',
        'Como dizer quanto custa um algoritmo, e as estruturas que guardam itens em fila.',
      ),
      subjects: [
        {
          title: p('Time complexity', 'Complexidade de tempo'),
          text: p(
            'It tells how the work grows when the input grows. If twice the items means twice the steps, the growth is linear. It says nothing about seconds, only about the shape of the growth.',
            'Diz como o trabalho cresce quando a entrada cresce. Se o dobro de itens dá o dobro de passos, o crescimento é linear. Não fala de segundos, só da forma do crescimento.',
          ),
          links: [from.cs50Week3, from.neetcodeCourse],
        },
        {
          title: p('Space complexity', 'Complexidade de espaço'),
          text: p(
            'It tells how much extra memory the algorithm needs as the input grows. Count helper arrays and maps, and also the stack that recursion uses.',
            'Diz quanta memória extra o algoritmo precisa conforme a entrada cresce. Conte arrays e maps auxiliares, e também a stack usada pela recursão.',
          ),
          links: [from.cs50Week3, from.neetcodeCourse],
        },
        {
          title: same('Big O'),
          text: p(
            'Big O is the short way to write that growth: O(1), O(log n), O(n), O(n log n), O(n²). For a million items, O(log n) is about 20 steps and O(n²) is a million million.',
            'Big O é o jeito curto de escrever esse crescimento: O(1), O(log n), O(n), O(n log n), O(n²). Para um milhão de itens, O(log n) dá cerca de 20 passos e O(n²) dá um trilhão.',
          ),
          links: [from.cs50Week3, from.neetcodeCourse],
        },
        {
          title: same('Array'),
          text: p(
            'Items sit side by side in memory, so reading any position takes one step. Adding or removing in the middle moves everything after it, which is O(n).',
            'Os itens ficam lado a lado na memória, então ler qualquer posição leva um passo. Inserir ou remover no meio move tudo o que vem depois, o que é O(n).',
          ),
          links: [from.neetcodeCourse, from.mdnArrays],
        },
        {
          title: p('Dynamic array', 'Array dinâmico'),
          text: p(
            'A dynamic array gets a larger block of memory when it is full and copies itself there. That is rare, so `push` is O(1) on average. Every JavaScript array works like this.',
            'Um array dinâmico pega um bloco maior de memória quando enche e se copia para lá. Isso é raro, então `push` é O(1) em média. Todo array de JavaScript funciona assim.',
          ),
          links: [from.neetcodeCourse, from.mdnArrays],
        },
        {
          title: p('Linked list', 'Lista ligada'),
          text: p(
            'Each item points to the next one. Adding or removing next to an item you already hold is O(1), but reaching the hundredth item means walking through 99 others.',
            'Cada item aponta para o próximo. Inserir ou remover ao lado de um item que você já tem é O(1), mas chegar ao centésimo exige passar por outros 99.',
          ),
          links: [from.cs50Week5, from.neetcodeCourse],
        },
        {
          title: p('Stack', 'Pilha (stack)'),
          text: p(
            'The last item in is the first one out, like a pile of plates. In TypeScript an array with `push` and `pop` is a stack. Undo and matching brackets use it.',
            'O último a entrar é o primeiro a sair, como uma pilha de pratos. Em TypeScript, um array com `push` e `pop` é uma pilha. Desfazer ações e conferir parênteses usam isso.',
          ),
          links: [from.cs50Week5, from.neetcodeCourse],
        },
        {
          title: p('Queue', 'Fila (queue)'),
          text: p(
            'The first item in is the first one out, like a line at a shop. Take care with `shift()`: on a large array it may move every other item. A linked list or a moving index avoids that.',
            'O primeiro a entrar é o primeiro a sair, como na fila de uma loja. Cuidado com `shift()`: em um array grande ele pode mover todos os outros itens. Uma lista ligada ou um índice que avança evita isso.',
          ),
          links: [from.cs50Week5, from.neetcodeCourse],
        },
        {
          title: same('Deque'),
          text: p(
            'A deque adds and removes at both ends in O(1). JavaScript has none built in, so write a small one with a linked list or a circular array.',
            'Um deque insere e remove nas duas pontas em O(1). JavaScript não traz um pronto, então escreva um pequeno com lista ligada ou array circular.',
          ),
          links: [from.neetcodeCourse],
        },
      ],
    },
    {
      title: p('Hash tables, trees, heaps and graphs', 'Hash tables, árvores, heaps e grafos'),
      text: p(
        'Structures that find things fast or describe how things are connected.',
        'Estruturas que acham coisas rápido ou descrevem como as coisas se ligam.',
      ),
      subjects: [
        {
          title: same('Hash table'),
          text: p(
            'A hash function turns a key into a position, so finding, adding and removing take O(1) on average. Two keys can land on the same position, and the table has to handle that collision.',
            'Uma função de hash transforma a chave em uma posição, então achar, inserir e remover é O(1) em média. Duas chaves podem cair na mesma posição, e a tabela precisa tratar essa colisão.',
          ),
          links: [from.cs50Week5, from.neetcodeCourse],
        },
        {
          title: same('Map'),
          text: p(
            '`Map` is the hash table of JavaScript, and it keeps the order of insertion. Objects used as keys are compared by identity: two equal-looking objects are two different keys.',
            '`Map` é a hash table do JavaScript, e mantém a ordem de inserção. Objetos usados como chave são comparados por identidade: dois objetos iguais na aparência são duas chaves diferentes.',
          ),
          links: [from.mdnMap, from.neetcodeCourse],
        },
        {
          title: same('Set'),
          text: p(
            '`Set` keeps each value once and tells in O(1) on average whether it is there. Searching an array with `includes` takes O(n), so the change pays off quickly.',
            '`Set` guarda cada valor uma vez e diz em O(1), em média, se ele está lá. Procurar em um array com `includes` leva O(n), então a troca compensa rápido.',
          ),
          links: [from.mdnSet, from.neetcodeCourse],
        },
        {
          title: p('Tree', 'Árvore'),
          text: p(
            'A tree starts at one root, and every other node has exactly one parent. Folders, the elements of a page and database indexes are trees.',
            'Uma árvore começa em uma raiz, e todo outro nó tem exatamente um pai. Pastas, os elementos de uma página e índices de banco são árvores.',
          ),
          links: [from.neetcodeCourse],
        },
        {
          title: p('Binary tree', 'Árvore binária'),
          text: p(
            'Each node has at most two children, left and right. There are three classic ways to visit it, before, between or after the children: pre-order, in-order and post-order.',
            'Cada nó tem no máximo dois filhos, esquerdo e direito. Há três jeitos clássicos de visitar, antes, entre ou depois dos filhos: pre-order, in-order e post-order.',
          ),
          links: [from.neetcodeCourse],
        },
        {
          title: p('Binary search tree', 'Árvore binária de busca'),
          text: p(
            'Smaller values go left and larger ones go right, so each step drops half of what is left. That is O(log n) while the tree is balanced. Insert sorted data without balancing and it turns into a slow list.',
            'Valores menores vão para a esquerda e maiores para a direita, então cada passo descarta metade do resto. É O(log n) enquanto a árvore está balanceada. Insira dados já ordenados sem balancear e ela vira uma lista lenta.',
          ),
          links: [from.cs50Week5, from.neetcodeCourse],
        },
        {
          title: same('Heap'),
          text: p(
            'This heap is a data structure, not the memory with the same name. It is a tree where a parent is never larger than its children, so the smallest item is always on top. Adding and removing take O(log n).',
            'Este heap é uma estrutura de dados, não a memória de mesmo nome. É uma árvore em que o pai nunca é maior que os filhos, então o menor item está sempre no topo. Inserir e remover custa O(log n).',
          ),
          links: [from.neetcodeCourse],
        },
        {
          title: p('Priority queue', 'Fila de prioridade'),
          text: p(
            'The item with the highest priority leaves first, no matter when it came in. It is usually built on a heap. JavaScript has none built in, and writing one is good practice.',
            'O item de maior prioridade sai primeiro, não importa quando entrou. Em geral é feita com um heap. JavaScript não traz uma pronta, e escrever a sua é um bom exercício.',
          ),
          links: [from.neetcodeCourse],
        },
        {
          title: p('Graph', 'Grafo'),
          text: p(
            'A graph is a set of points joined by lines, with or without direction. Roads, friendships and package dependencies are graphs. A `Map` from each point to its neighbours is enough to store one.',
            'Um grafo é um conjunto de pontos ligados por linhas, com ou sem direção. Estradas, amizades e dependências de pacotes são grafos. Um `Map` de cada ponto para os vizinhos já basta para guardar um.',
          ),
          links: [from.neetcodeCourse],
        },
      ],
    },
    {
      title: p('Basic algorithms', 'Algoritmos básicos'),
      text: p(
        'Searching, sorting and recursion. They appear inside almost every larger solution.',
        'Busca, ordenação e recursão. Aparecem dentro de quase toda solução maior.',
      ),
      subjects: [
        {
          title: p('Linear search', 'Busca linear'),
          text: p(
            'Look at the items one by one until you find the right one. It works on any list and takes O(n). For ten items nothing else is worth it.',
            'Olhe os itens um a um até achar o certo. Funciona em qualquer lista e leva O(n). Para dez itens, nada além disso compensa.',
          ),
          links: [from.cs50Week3],
        },
        {
          title: p('Binary search', 'Busca binária'),
          text: p(
            'In a sorted list, look at the middle and drop the half that cannot hold the answer. A million items take about 20 looks.',
            'Em uma lista ordenada, olhe o meio e descarte a metade que não pode ter a resposta. Um milhão de itens leva cerca de 20 olhadas.',
          ),
          links: [from.cs50Week3, from.neetcodeRoadmap],
        },
        {
          title: p('Sorting', 'Ordenação'),
          text: p(
            'Simple methods take O(n²) and good ones O(n log n). JavaScript’s `sort` compares items as text by default, so numbers need a function: `sort((a, b) => a - b)`.',
            'Métodos simples levam O(n²) e os bons, O(n log n). O `sort` do JavaScript compara os itens como texto por padrão, então números precisam de uma função: `sort((a, b) => a - b)`.',
          ),
          links: [from.cs50Week3, from.mdnArrays],
        },
        {
          title: same('Merge sort'),
          text: p(
            'Split the list in two, sort each half the same way, then merge the two sorted halves. It always takes O(n log n) and needs O(n) of extra memory.',
            'Divida a lista em duas, ordene cada metade do mesmo jeito e junte as duas metades ordenadas. Leva sempre O(n log n) e usa O(n) de memória extra.',
          ),
          links: [from.cs50Week3],
        },
        {
          title: p('Recursion', 'Recursão'),
          text: p(
            'A function solves a problem by calling itself on a smaller one, until it reaches a case it can answer directly. Forget that last case and the call stack overflows.',
            'Uma função resolve um problema chamando a si mesma em um menor, até chegar a um caso que responde direto. Esqueça esse último caso e a call stack estoura.',
          ),
          links: [from.cs50Week3],
        },
        {
          title: p('Divide and conquer', 'Dividir e conquistar'),
          text: p(
            'Split a problem into independent parts, solve each one and combine the answers. Merge sort does it on one machine, and many systems do it across hundreds.',
            'Divida um problema em partes independentes, resolva cada uma e combine as respostas. O merge sort faz isso em uma máquina, e muitos sistemas fazem em centenas.',
          ),
          links: [from.cs50Week3, from.neetcodeRoadmap],
        },
      ],
    },
    {
      title: p('Arrays and strings', 'Arrays e strings'),
      text: p(
        'The first patterns to practise. Most of them turn a slow double loop into a single pass.',
        'Os primeiros padrões para praticar. A maioria troca um laço duplo e lento por uma única passada.',
      ),
      subjects: [
        {
          title: same('Arrays'),
          text: p(
            'Walk through the list, swap items, change it in place. The usual question is whether a little extra memory can save a second loop.',
            'Percorra a lista, troque itens, altere no lugar. A pergunta de sempre é se um pouco de memória extra evita um segundo laço.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: same('Strings'),
          text: p(
            'Compare characters, count them, find palindromes and anagrams. A JavaScript string never changes, so each edit makes a new one. For heavy editing, collect the parts in an array and `join` them.',
            'Compare caracteres, conte, ache palíndromos e anagramas. Uma string em JavaScript nunca muda, então cada edição cria outra. Para muitas edições, junte as partes em um array e use `join`.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: same('Hashing'),
          text: p(
            'Remember what you have seen in a `Map` or `Set`. Finding two numbers that add up to a target then takes one pass, O(n), instead of comparing every pair.',
            'Guarde o que já viu em um `Map` ou `Set`. Achar dois números que somam um alvo passa a levar uma passada, O(n), em vez de comparar todos os pares.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Two pointers', 'Dois ponteiros'),
          text: p(
            'Keep two positions and move them toward each other, or one faster than the other. In a sorted list this finds a pair with a given sum in one pass.',
            'Mantenha duas posições e mova uma em direção à outra, ou uma mais rápido que a outra. Em uma lista ordenada, isso acha um par com certa soma em uma passada.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Sliding window', 'Janela deslizante'),
          text: p(
            'Keep a stretch of the list and move its two ends forward. It finds the best stretch, such as the longest one without repeats, in O(n). Some rate limiters count requests the same way.',
            'Mantenha um trecho da lista e avance as duas pontas. Acha o melhor trecho, como o mais longo sem repetição, em O(n). Alguns rate limiters contam requisições do mesmo jeito.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Prefix sum', 'Soma de prefixos'),
          text: p(
            'Store the running total at each position once. The sum of any stretch is then one subtraction, however long the stretch is.',
            'Guarde uma vez o total acumulado em cada posição. A soma de qualquer trecho vira uma subtração, não importa o tamanho dele.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
      ],
    },
    {
      title: p('Patterns with lists, stacks and heaps', 'Padrões com listas, pilhas e heaps'),
      text: p(
        'The same structures as before, now used to solve problems.',
        'As mesmas estruturas de antes, agora usadas para resolver problemas.',
      ),
      subjects: [
        {
          title: p('Linked list', 'Lista ligada'),
          text: p(
            'Reverse a list, merge two of them, or find a loop with one pointer that moves twice as fast as the other. An extra empty node at the start removes most special cases.',
            'Inverta uma lista, junte duas, ou ache um ciclo com um ponteiro que anda duas vezes mais rápido que o outro. Um nó vazio extra no começo elimina quase todos os casos especiais.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Stack', 'Pilha (stack)'),
          text: p(
            'Check that brackets match, or find the next larger value for each item. For the second one, keep the stack always in order and drop what no longer matters.',
            'Confira se os parênteses fecham, ou ache o próximo valor maior de cada item. No segundo caso, mantenha a pilha sempre em ordem e descarte o que não importa mais.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Queue', 'Fila (queue)'),
          text: p(
            'Handle things in the order they arrive. A queue drives the search level by level in a graph, and an ordered deque gives the largest value of a moving window.',
            'Trate as coisas na ordem de chegada. Uma fila conduz a busca nível a nível em um grafo, e um deque ordenado dá o maior valor de uma janela que se move.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Binary search', 'Busca binária'),
          text: p(
            'It also works on answers. If a speed of 10 is enough, 11 is too, so you can search for the smallest speed that works without any list at all.',
            'Também funciona em respostas. Se a velocidade 10 basta, 11 também basta, então dá para procurar a menor que serve sem ter lista nenhuma.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Heap and priority queue', 'Heap e fila de prioridade'),
          text: p(
            'To keep the 10 largest of a million values, hold a heap of just 10 and replace its smallest. It also merges many sorted lists into one.',
            'Para ficar com os 10 maiores entre um milhão de valores, mantenha um heap de só 10 e troque o menor deles. Também junta várias listas ordenadas em uma.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Intervals', 'Intervalos'),
          text: p(
            'Sort the intervals by their start, then go through them once. This merges the ones that overlap, or counts how many meeting rooms a day needs.',
            'Ordene os intervalos pelo início e percorra uma vez. Isso junta os que se sobrepõem, ou conta quantas salas de reunião um dia precisa.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
      ],
    },
    {
      title: p('Trees, graphs and recursion', 'Árvores, grafos e recursão'),
      text: p(
        'Two ways to explore anything that is connected, and three ways to choose between many options.',
        'Dois jeitos de explorar tudo o que é conectado, e três jeitos de escolher entre muitas opções.',
      ),
      subjects: [
        {
          title: p('Trees', 'Árvores'),
          text: p(
            'Most tree problems fit in a few lines of recursion: solve the left side, solve the right side, combine. Try the height of a tree first.',
            'Quase todo problema de árvore cabe em poucas linhas de recursão: resolva o lado esquerdo, resolva o direito, combine. Comece pela altura de uma árvore.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Depth-first search (DFS)', 'Busca em profundidade (DFS)'),
          text: p(
            'Follow one path to its end, then come back and try the next. It uses recursion or a stack, and it finds connected groups and loops.',
            'Siga um caminho até o fim, depois volte e tente o próximo. Usa recursão ou uma pilha, e acha grupos conectados e ciclos.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Breadth-first search (BFS)', 'Busca em largura (BFS)'),
          text: p(
            'Visit everything one step away, then two steps, and so on, with a queue. It finds the path with the fewest steps.',
            'Visite tudo que está a um passo, depois a dois, e assim por diante, com uma fila. Acha o caminho com menos passos.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Graphs', 'Grafos'),
          text: p(
            'Build the map of neighbours first, and mark what you have visited so that you do not go in circles. A topological sort then puts tasks in an order that respects their dependencies.',
            'Monte primeiro o mapa de vizinhos e marque o que já visitou, para não andar em círculos. Uma ordenação topológica então coloca tarefas em uma ordem que respeita as dependências.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: same('Backtracking'),
          text: p(
            'Build a solution piece by piece, and undo the last piece when it leads nowhere. It lists every subset or order, so it is slow by nature and only fits small inputs.',
            'Monte a solução peça por peça e desfaça a última quando ela não leva a nada. Lista todos os subconjuntos ou ordens, então é lento por natureza e só serve para entradas pequenas.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Greedy', 'Guloso (greedy)'),
          text: p(
            'Take the best option at each step and never look back. It is fast, but right only for some problems, so make sure that a good step now cannot spoil the end.',
            'Pegue a melhor opção em cada passo e nunca volte atrás. É rápido, mas só acerta em alguns problemas, então confirme que um bom passo agora não estraga o final.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
        {
          title: p('Basic dynamic programming', 'Programação dinâmica básica'),
          text: p(
            'When the same smaller problem comes back many times, solve it once and keep the answer. A plain recursive Fibonacci of 40 makes over 300 million calls. With saved answers it needs about 40 steps.',
            'Quando o mesmo problema menor volta muitas vezes, resolva uma vez e guarde a resposta. Um Fibonacci recursivo simples de 40 faz mais de 300 milhões de chamadas. Com respostas guardadas, precisa de uns 40 passos.',
          ),
          links: [from.neetcodeRoadmap, from.neetcode150],
        },
      ],
    },
  ],
};
