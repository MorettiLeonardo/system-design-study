import type { Source } from '../types.ts';

/** Every page the roadmaps send the reader to. */
export const from = {
  karpathyDeepDive: {
    name: 'Andrej Karpathy: Deep Dive into LLMs like ChatGPT',
    url: 'https://www.youtube.com/watch?v=7xTGNNLPyMI',
  },
  karpathyIntro: {
    name: 'Andrej Karpathy: Intro to Large Language Models',
    url: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
  },
  transformers: {
    name: '3Blue1Brown: Transformers, the tech behind LLMs',
    url: 'https://www.youtube.com/watch?v=wjZofJX0v4M',
  },
  aiEngineering: {
    name: 'Chip Huyen: AI Engineering',
    url: 'https://www.oreilly.com/library/view/ai-engineering/9781098166298/',
  },
  claudeTokens: {
    name: 'Claude Docs: Token counting',
    url: 'https://platform.claude.com/docs/en/build-with-claude/token-counting',
  },
  tiktoken: { name: 'tiktoken', url: 'https://github.com/openai/tiktoken' },
  claudeContext: {
    name: 'Claude Docs: Context windows',
    url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows',
  },
  claudeMessages: {
    name: 'Claude API: Messages',
    url: 'https://platform.claude.com/docs/en/api/messages',
  },
  claudeHallucinations: {
    name: 'Claude Docs: Reduce hallucinations',
    url: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations',
  },
  openaiHallucinations: {
    name: 'OpenAI: Why language models hallucinate',
    url: 'https://openai.com/index/why-language-models-hallucinate/',
  },
  claudePrompting: {
    name: 'Claude Docs: Prompt engineering',
    url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
  },
  anthropicCourses: { name: 'Anthropic Courses', url: 'https://github.com/anthropics/courses' },
  claudeStructured: {
    name: 'Claude Docs: Structured outputs',
    url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs',
  },
  jsonSchema: { name: 'JSON Schema', url: 'https://json-schema.org/' },
  openaiOptimization: {
    name: 'OpenAI: Model optimization',
    url: 'https://developers.openai.com/api/docs/guides/model-optimization',
  },
  peft: { name: 'Hugging Face: PEFT', url: 'https://huggingface.co/docs/peft/index' },
  claudeEmbeddings: {
    name: 'Claude Docs: Embeddings',
    url: 'https://platform.claude.com/docs/en/build-with-claude/embeddings',
  },
  openaiEmbeddings: {
    name: 'OpenAI: Embeddings',
    url: 'https://developers.openai.com/api/docs/guides/embeddings',
  },
  workersAi: {
    name: 'Cloudflare Workers AI',
    url: 'https://developers.cloudflare.com/workers-ai/',
  },
  contextualRetrieval: {
    name: 'Anthropic: Contextual Retrieval',
    url: 'https://www.anthropic.com/research/contextual-retrieval',
  },
  pineconeChunking: {
    name: 'Pinecone: Chunking strategies',
    url: 'https://www.pinecone.io/learn/chunking-strategies/',
  },
  pineconeLearn: { name: 'Pinecone Learn', url: 'https://www.pinecone.io/learn/' },
  vectorize: { name: 'Cloudflare Vectorize', url: 'https://developers.cloudflare.com/vectorize/' },
  pgvector: { name: 'pgvector', url: 'https://github.com/pgvector/pgvector' },
  qdrant: { name: 'Qdrant Docs', url: 'https://qdrant.tech/documentation/' },
  postgresSearch: {
    name: 'PostgreSQL: Full text search',
    url: 'https://www.postgresql.org/docs/current/textsearch.html',
  },
  hybridSearch: {
    name: 'Elastic: What is hybrid search',
    url: 'https://www.elastic.co/what-is/hybrid-search',
  },
  cohereRerank: { name: 'Cohere: Rerank', url: 'https://docs.cohere.com/docs/rerank-overview' },
  voyageRerank: { name: 'Voyage AI: Rerankers', url: 'https://docs.voyageai.com/docs/reranker' },
  claudeCitations: {
    name: 'Claude Docs: Citations',
    url: 'https://platform.claude.com/docs/en/build-with-claude/citations',
  },
  whisper: { name: 'OpenAI Whisper', url: 'https://github.com/openai/whisper' },
  clip: { name: 'OpenAI: CLIP', url: 'https://openai.com/index/clip/' },
  claudeVision: {
    name: 'Claude Docs: Vision',
    url: 'https://platform.claude.com/docs/en/build-with-claude/vision',
  },
  claudeTools: {
    name: 'Claude Docs: Tool use',
    url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview',
  },
  mcp: { name: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/' },
  mcpSpec: {
    name: 'MCP: Specification',
    url: 'https://modelcontextprotocol.io/specification/latest',
  },
  secondBrain: {
    name: 'second-brain-mcp, an example server',
    url: 'https://github.com/YudiG12/second-brain-mcp',
  },
  effectiveAgents: {
    name: 'Anthropic: Building effective agents',
    url: 'https://www.anthropic.com/research/building-effective-agents',
  },
  claudeAgentSdk: {
    name: 'Claude Agent SDK',
    url: 'https://code.claude.com/docs/en/agent-sdk/overview',
  },
  openaiAgentsSdk: {
    name: 'OpenAI Agents SDK for TypeScript',
    url: 'https://openai.github.io/openai-agents-js/',
  },
  langgraph: {
    name: 'LangGraph for TypeScript',
    url: 'https://docs.langchain.com/oss/javascript/langgraph/overview',
  },
  langgraphInterrupts: {
    name: 'LangGraph: Interrupts',
    url: 'https://docs.langchain.com/oss/javascript/langgraph/interrupts',
  },
  cloudflareWorkflows: {
    name: 'Cloudflare Workflows',
    url: 'https://developers.cloudflare.com/workflows/',
  },
  temporal: { name: 'Temporal Docs', url: 'https://docs.temporal.io/' },
  multiAgent: {
    name: 'Anthropic: How we built our multi-agent research system',
    url: 'https://www.anthropic.com/research/multi-agent-research-system',
  },
  crewai: { name: 'CrewAI Docs', url: 'https://docs.crewai.com/' },
  hamelEvals: {
    name: 'Hamel Husain: Your AI product needs evals',
    url: 'https://hamel.dev/blog/posts/evals/',
  },
  hamelJudge: {
    name: 'Hamel Husain: Creating a LLM-as-a-Judge',
    url: 'https://hamel.dev/blog/posts/llm-judge/',
  },
  yanEvaluators: {
    name: 'Eugene Yan: Evaluating LLM evaluators',
    url: 'https://eugeneyan.com/writing/llm-evaluators',
  },
  claudeEvals: {
    name: 'Claude Docs: Define success and build evals',
    url: 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests',
  },
  promptfoo: { name: 'Promptfoo', url: 'https://www.promptfoo.dev/docs/intro/' },
  promptfooCi: {
    name: 'Promptfoo: GitHub Action',
    url: 'https://www.promptfoo.dev/docs/integrations/github-action/',
  },
  braintrust: { name: 'Braintrust Docs', url: 'https://docs.braintrust.dev/' },
  ragas: { name: 'Ragas', url: 'https://docs.ragas.io/en/stable/' },
  deepeval: { name: 'DeepEval', url: 'https://deepeval.com/docs/getting-started' },
  retrievalMeasures: {
    name: 'Pinecone: Evaluation measures in retrieval',
    url: 'https://www.pinecone.io/learn/offline-evaluation/',
  },
  claudeModels: {
    name: 'Claude Docs: Choosing a model',
    url: 'https://platform.claude.com/docs/en/about-claude/models/choosing-a-model',
  },
  openrouter: { name: 'OpenRouter Docs', url: 'https://openrouter.ai/docs' },
  claudeCaching: {
    name: 'Claude Docs: Prompt caching',
    url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching',
  },
  claudeStreaming: {
    name: 'Claude Docs: Streaming',
    url: 'https://platform.claude.com/docs/en/build-with-claude/streaming',
  },
  aiSdk: { name: 'Vercel AI SDK', url: 'https://ai-sdk.dev/docs/introduction' },
  claudeBatch: {
    name: 'Claude Docs: Batch processing',
    url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing',
  },
  contextEngineering: {
    name: 'Anthropic: Effective context engineering for AI agents',
    url: 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents',
  },
  willisonInjection: {
    name: 'Simon Willison: Prompt injection',
    url: 'https://simonwillison.net/series/prompt-injection/',
  },
  owaspLlm: {
    name: 'OWASP Top 10 for LLM Applications',
    url: 'https://genai.owasp.org/llm-top-10/',
  },
  garak: { name: 'garak', url: 'https://github.com/NVIDIA/garak' },
  guardrailsAi: { name: 'Guardrails AI', url: 'https://github.com/guardrails-ai/guardrails' },
  nemoGuardrails: { name: 'NeMo Guardrails', url: 'https://github.com/NVIDIA-NeMo/Guardrails' },
  llamaGuard: { name: 'Llama Guard 3', url: 'https://huggingface.co/meta-llama/Llama-Guard-3-8B' },
  mcpAuth: {
    name: 'MCP: Authorization',
    url: 'https://modelcontextprotocol.io/specification/latest/basic/authorization',
  },
  oauth: { name: 'OAuth 2.0', url: 'https://oauth.net/2/' },
  presidio: { name: 'Microsoft Presidio', url: 'https://microsoft.github.io/presidio/' },
  langfuse: { name: 'Langfuse Docs', url: 'https://langfuse.com/docs' },
  langsmith: {
    name: 'LangSmith: Observability',
    url: 'https://docs.langchain.com/langsmith/observability',
  },
  otelGenai: {
    name: 'OpenTelemetry: Generative AI conventions',
    url: 'https://opentelemetry.io/docs/specs/semconv/gen-ai/',
  },
  aiGateway: {
    name: 'Cloudflare AI Gateway',
    url: 'https://developers.cloudflare.com/ai-gateway/',
  },
  claudeRateLimits: {
    name: 'Claude API: Rate limits',
    url: 'https://platform.claude.com/docs/en/api/rate-limits',
  },
  claudeErrors: {
    name: 'Claude API: Errors',
    url: 'https://platform.claude.com/docs/en/api/errors',
  },
  cloudflareQueues: { name: 'Cloudflare Queues', url: 'https://developers.cloudflare.com/queues/' },
  osSeries: {
    name: 'Core Dumped: Operating Systems',
    url: 'https://www.youtube.com/playlist?list=PL9vTTBa7QaQPdvEuMTqS9McY-ieaweU8M',
  },
  programVsProcess: {
    name: 'Core Dumped: A program is not a process',
    url: 'https://www.youtube.com/watch?v=7ge7u5VUSbE',
  },
  processes: {
    name: 'Core Dumped: The most successful idea in computer science',
    url: 'https://www.youtube.com/watch?v=LDhoD4IVElk',
  },
  kernelMode: {
    name: 'Core Dumped: How a single bit shields your operating system',
    url: 'https://www.youtube.com/watch?v=H4SDPLiUnv4',
  },
  ipc: {
    name: 'Core Dumped: To share memory or to send messages',
    url: 'https://www.youtube.com/watch?v=Y2mDwW2pMv4',
  },
  threadsSingleCore: {
    name: 'Core Dumped: Why threads are needed on one core',
    url: 'https://www.youtube.com/watch?v=M9HHWFp84f0',
  },
  threadsMulticore: {
    name: 'Core Dumped: Threads on multicore systems',
    url: 'https://www.youtube.com/watch?v=5sw9XJokAqw',
  },
  osSpecific: {
    name: 'Core Dumped: Why applications are operating-system specific',
    url: 'https://www.youtube.com/watch?v=eP_P4KOjwhs',
  },
  contextSwitch: {
    name: 'Core Dumped: How hardware assists software when multitasking',
    url: 'https://www.youtube.com/watch?v=1HHeyUVz43k',
  },
  scheduling: {
    name: 'Core Dumped: The algorithms that make your computer feel smoother',
    url: 'https://www.youtube.com/watch?v=O2tV9q6784k',
  },
  raceConditions: {
    name: 'Core Dumped: The weirdest bug in programming',
    url: 'https://www.youtube.com/watch?v=bhpzTWtee2A',
  },
  memoryProtection: {
    name: "Core Dumped: Why programs cannot access each other's memory",
    url: 'https://www.youtube.com/watch?v=Zmtxl7LZwjQ',
  },
  cs50Week1: { name: 'CS50: Week 1, C', url: 'https://cs50.harvard.edu/x/weeks/1/' },
  cs50Week2: { name: 'CS50: Week 2, Arrays', url: 'https://cs50.harvard.edu/x/weeks/2/' },
  cs50Week3: { name: 'CS50: Week 3, Algorithms', url: 'https://cs50.harvard.edu/x/weeks/3/' },
  cs50Week4: { name: 'CS50: Week 4, Memory', url: 'https://cs50.harvard.edu/x/weeks/4/' },
  cs50Week5: { name: 'CS50: Week 5, Data Structures', url: 'https://cs50.harvard.edu/x/weeks/5/' },
  cs50Sql: { name: 'CS50 SQL', url: 'https://cs50.harvard.edu/sql/' },
  neetcodeCourse: {
    name: 'NeetCode: Data Structures and Algorithms for Beginners',
    url: 'https://neetcode.io/courses/dsa-for-beginners/0',
  },
  neetcodeRoadmap: { name: 'NeetCode Roadmap', url: 'https://neetcode.io/roadmap' },
  neetcode150: { name: 'NeetCode 150', url: 'https://neetcode.io/practice/practice/neetcode150' },
  cursoDev: { name: 'curso.dev', url: 'https://curso.dev/web/aulas' },
  systemDesign101: {
    name: 'ByteByteGo: System Design 101',
    url: 'https://github.com/ByteByteGoHq/system-design-101',
  },
  planetscale: {
    name: 'PlanetScale: MySQL for Developers',
    url: 'https://planetscale.com/learn/courses/mysql-for-developers',
  },
  indexLuke: { name: 'Use The Index, Luke', url: 'https://use-the-index-luke.com/' },
  kafkaCourse: {
    name: 'Confluent: Apache Kafka 101',
    url: 'https://developer.confluent.io/courses/apache-kafka/',
  },
  kafkaArchitecture: {
    name: 'Confluent: Kafka architecture',
    url: 'https://developer.confluent.io/courses/architecture/get-started/',
  },
  kafkaJs: {
    name: 'Confluent: JavaScript client for Kafka',
    url: 'https://docs.confluent.io/kafka-clients/javascript/current/overview.html',
  },
  bullmq: { name: 'BullMQ', url: 'https://docs.bullmq.io/' },
  mdnArrays: {
    name: 'MDN: Indexed collections',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections',
  },
  mdnMap: {
    name: 'MDN: Map',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map',
  },
  mdnSet: {
    name: 'MDN: Set',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set',
  },
  mdnMemory: {
    name: 'MDN: Memory management',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management',
  },
  mdnExecution: {
    name: 'MDN: JavaScript execution model',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model',
  },
  mdnRecursion: {
    name: 'MDN: Too much recursion',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion',
  },
  mdnPromises: {
    name: 'MDN: How to use promises',
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises',
  },
  mdnPromise: {
    name: 'MDN: Promise',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise',
  },
  mdnMicrotasks: {
    name: 'MDN: Microtask guide',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide',
  },
  mdnAbort: {
    name: 'MDN: AbortSignal',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal',
  },
  mdnLocks: {
    name: 'MDN: Web Locks API',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API',
  },
  mdnAtomics: {
    name: 'MDN: Atomics',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics',
  },
  mdnSharedBuffer: {
    name: 'MDN: SharedArrayBuffer',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer',
  },
  mdnHttp: {
    name: 'MDN: Overview of HTTP',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
  },
  mdnConnections: {
    name: 'MDN: Connection management in HTTP/1.x',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x',
  },
  mdnRest: { name: 'MDN: REST', url: 'https://developer.mozilla.org/en-US/docs/Glossary/REST' },
  mdnCors: {
    name: 'MDN: Cross-Origin Resource Sharing',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS',
  },
  mdnCookies: {
    name: 'MDN: Using HTTP cookies',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
  },
  networkingBook: { name: 'High Performance Browser Networking', url: 'https://hpbn.co/' },
  cloudflareDns: {
    name: 'Cloudflare: What is DNS?',
    url: 'https://www.cloudflare.com/learning/dns/what-is-dns/',
  },
  cloudflareTls: {
    name: 'Cloudflare: What is SSL?',
    url: 'https://www.cloudflare.com/learning/ssl/what-is-ssl/',
  },
  cloudflareCdn: {
    name: 'Cloudflare: What is a CDN?',
    url: 'https://www.cloudflare.com/learning/cdn/what-is-a-cdn/',
  },
  nodeEventLoop: {
    name: 'Node.js: The event loop',
    url: 'https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick',
  },
  nodeBlocking: {
    name: 'Node.js: Do not block the event loop',
    url: 'https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop',
  },
  nodeV8: {
    name: 'Node.js: The V8 JavaScript engine',
    url: 'https://nodejs.org/learn/getting-started/the-v8-javascript-engine',
  },
  nodeMemory: {
    name: 'Node.js: Understanding and tuning memory',
    url: 'https://nodejs.org/learn/diagnostics/memory/understanding-and-tuning-memory',
  },
  nodeSnapshots: {
    name: 'Node.js: Using heap snapshots',
    url: 'https://nodejs.org/learn/diagnostics/memory/using-heap-snapshot',
  },
  nodeBackpressure: {
    name: 'Node.js: Backpressure in streams',
    url: 'https://nodejs.org/learn/modules/backpressuring-in-streams',
  },
  nodeTypescript: { name: 'Node.js: TypeScript', url: 'https://nodejs.org/api/typescript.html' },
  nodeModules: { name: 'Node.js: ECMAScript modules', url: 'https://nodejs.org/api/esm.html' },
  nodeNet: { name: 'Node.js: net', url: 'https://nodejs.org/api/net.html' },
  nodeWorkers: {
    name: 'Node.js: Worker threads',
    url: 'https://nodejs.org/api/worker_threads.html',
  },
  nodeCluster: { name: 'Node.js: Cluster', url: 'https://nodejs.org/api/cluster.html' },
  nodeCrypto: { name: 'Node.js: Crypto', url: 'https://nodejs.org/api/crypto.html' },
  nodeAsyncContext: {
    name: 'Node.js: AsyncLocalStorage',
    url: 'https://nodejs.org/api/async_context.html',
  },
  libuvPool: { name: 'libuv: Thread pool', url: 'https://docs.libuv.org/en/v1.x/threadpool.html' },
  libuvDesign: {
    name: 'libuv: Design overview',
    url: 'https://docs.libuv.org/en/v1.x/design.html',
  },
  eventLoopTalk: {
    name: 'Philip Roberts: What the heck is the event loop anyway?',
    url: 'https://www.youtube.com/watch?v=8aGhZQkoFbQ',
  },
  inTheLoop: {
    name: 'Jake Archibald: In the loop',
    url: 'https://www.youtube.com/watch?v=cCOL7MC4Pl0',
  },
  v8Ignition: {
    name: 'V8: The Ignition interpreter',
    url: 'https://v8.dev/blog/ignition-interpreter',
  },
  v8Maglev: { name: 'V8: Maglev, the fastest optimizing JIT', url: 'https://v8.dev/blog/maglev' },
  v8Garbage: {
    name: 'V8: Trash talk, the garbage collector',
    url: 'https://v8.dev/blog/trash-talk',
  },
  v8Classes: { name: 'V8: Hidden classes', url: 'https://v8.dev/docs/hidden-classes' },
  tsBasics: {
    name: 'TypeScript Handbook: The basics',
    url: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html',
  },
  tsCompatibility: {
    name: 'TypeScript Handbook: Type compatibility',
    url: 'https://www.typescriptlang.org/docs/handbook/type-compatibility.html',
  },
  tsDecorators: {
    name: 'TypeScript Handbook: Decorators',
    url: 'https://www.typescriptlang.org/docs/handbook/decorators.html',
  },
  nestProviders: { name: 'NestJS: Providers', url: 'https://docs.nestjs.com/providers' },
  nestCustomProviders: {
    name: 'NestJS: Custom providers',
    url: 'https://docs.nestjs.com/fundamentals/custom-providers',
  },
  nestModules: { name: 'NestJS: Modules', url: 'https://docs.nestjs.com/modules' },
  nestControllers: { name: 'NestJS: Controllers', url: 'https://docs.nestjs.com/controllers' },
  nestLifecycle: {
    name: 'NestJS: Lifecycle events',
    url: 'https://docs.nestjs.com/fundamentals/lifecycle-events',
  },
  nestScopes: {
    name: 'NestJS: Injection scopes',
    url: 'https://docs.nestjs.com/fundamentals/injection-scopes',
  },
  nestRequest: {
    name: 'NestJS: Request lifecycle',
    url: 'https://docs.nestjs.com/faq/request-lifecycle',
  },
  fastifyLifecycle: {
    name: 'Fastify: Lifecycle',
    url: 'https://fastify.dev/docs/latest/Reference/Lifecycle/',
  },
  zod: { name: 'Zod', url: 'https://zod.dev/' },
  prisma: { name: 'Prisma ORM', url: 'https://www.prisma.io/docs/orm' },
  prismaTransactions: {
    name: 'Prisma: Transactions',
    url: 'https://www.prisma.io/docs/orm/prisma-client/queries/transactions',
  },
  drizzle: { name: 'Drizzle ORM', url: 'https://orm.drizzle.team/docs/overview' },
  drizzleRelations: {
    name: 'Drizzle: Relational queries',
    url: 'https://orm.drizzle.team/docs/rqb',
  },
  drizzleTransactions: {
    name: 'Drizzle: Transactions',
    url: 'https://orm.drizzle.team/docs/transactions',
  },
  drizzleMigrations: {
    name: 'Drizzle: Migrations',
    url: 'https://orm.drizzle.team/docs/migrations',
  },
  mikroUnitOfWork: {
    name: 'MikroORM: Unit of work',
    url: 'https://mikro-orm.io/docs/unit-of-work',
  },
  mikroIdentityMap: {
    name: 'MikroORM: Identity map',
    url: 'https://mikro-orm.io/docs/identity-map',
  },
  mikroLoading: {
    name: 'MikroORM: Loading strategies',
    url: 'https://mikro-orm.io/docs/loading-strategies',
  },
  mikroDataloaders: { name: 'MikroORM: Dataloaders', url: 'https://mikro-orm.io/docs/dataloaders' },
  pgPool: { name: 'node-postgres: Pooling', url: 'https://node-postgres.com/features/pooling' },
  postgresTransactions: {
    name: 'PostgreSQL: Transactions',
    url: 'https://www.postgresql.org/docs/current/tutorial-transactions.html',
  },
  postgresIsolation: {
    name: 'PostgreSQL: Transaction isolation',
    url: 'https://www.postgresql.org/docs/current/transaction-iso.html',
  },
  postgresMvcc: {
    name: 'PostgreSQL: Concurrency control',
    url: 'https://www.postgresql.org/docs/current/mvcc.html',
  },
  postgresLocks: {
    name: 'PostgreSQL: Explicit locking',
    url: 'https://www.postgresql.org/docs/current/explicit-locking.html',
  },
  postgresExplain: {
    name: 'PostgreSQL: Using EXPLAIN',
    url: 'https://www.postgresql.org/docs/current/using-explain.html',
  },
  postgresReplication: {
    name: 'PostgreSQL: High availability and replication',
    url: 'https://www.postgresql.org/docs/current/high-availability.html',
  },
  owaspPasswords: {
    name: 'OWASP: Password storage',
    url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
  },
  owaspInjection: {
    name: 'OWASP: SQL injection prevention',
    url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
  },
  owaspAuthentication: {
    name: 'OWASP: Authentication',
    url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
  },
  owaspAuthorization: {
    name: 'OWASP: Authorization',
    url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
  },
  owaspSessions: {
    name: 'OWASP: Session management',
    url: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html',
  },
  jwt: { name: 'JWT introduction', url: 'https://www.jwt.io/introduction' },
  stripeIdempotency: {
    name: 'Stripe: Idempotent requests',
    url: 'https://docs.stripe.com/api/idempotent_requests',
  },
  pino: { name: 'Pino', url: 'https://getpino.io/' },
  otelJs: {
    name: 'OpenTelemetry for JavaScript',
    url: 'https://opentelemetry.io/docs/languages/js/',
  },
  otelPrimer: {
    name: 'OpenTelemetry: Observability primer',
    url: 'https://opentelemetry.io/docs/concepts/observability-primer/',
  },
  sreMonitoring: {
    name: 'Google SRE: Monitoring distributed systems',
    url: 'https://sre.google/sre-book/monitoring-distributed-systems/',
  },
  sreSlo: {
    name: 'Google SRE: Service level objectives',
    url: 'https://sre.google/sre-book/service-level-objectives/',
  },
  githubActions: { name: 'GitHub Actions', url: 'https://docs.github.com/en/actions' },
  kubernetesDeployments: {
    name: 'Kubernetes: Deployments',
    url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/',
  },
  kubernetesProbes: {
    name: 'Kubernetes: Probes',
    url: 'https://kubernetes.io/docs/concepts/workloads/pods/probes/',
  },
  fowlerBlueGreen: {
    name: 'Martin Fowler: Blue-green deployment',
    url: 'https://martinfowler.com/bliki/BlueGreenDeployment.html',
  },
  fowlerCanary: {
    name: 'Martin Fowler: Canary release',
    url: 'https://martinfowler.com/bliki/CanaryRelease.html',
  },
  fowlerBreaker: {
    name: 'Martin Fowler: Circuit breaker',
    url: 'https://martinfowler.com/bliki/CircuitBreaker.html',
  },
  awsRetries: {
    name: 'AWS: Timeouts, retries and backoff with jitter',
    url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/',
  },
  awsLibrary: { name: "Amazon Builders' Library", url: 'https://aws.amazon.com/builders-library/' },
  sagaPattern: {
    name: 'microservices.io: Saga',
    url: 'https://microservices.io/patterns/data/saga.html',
  },
  outboxPattern: {
    name: 'microservices.io: Transactional outbox',
    url: 'https://microservices.io/patterns/data/transactional-outbox.html',
  },
  raft: { name: 'Raft', url: 'https://raft.github.io/' },
} satisfies Record<string, Source>;
