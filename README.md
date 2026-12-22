# Under Load

Learn system design by running live simulations and breaking them.

Each topic is a small system you can play with: send it more traffic, crash a server, empty the cache, and watch what gives in first. Everything is in English and Portuguese, and runs on your own computer with no account.

## Topics

| Topic             | What you do                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------- |
| Capacity planning | Turn a number of users into servers, storage and bandwidth, then see if the plan survives the busiest hour |
| Networking        | Load one web page in slow motion and count how often the browser waits                                     |
| Load balancing    | Share traffic between servers, slow one down, crash another, and see who notices                           |
| Caching           | Keep hot answers in memory, then empty the cache and see who was protecting the database                   |
| Sharding          | Split the data over several databases, then add one more and count how much has to move                    |
| Replication       | Keep several copies of the data, and choose how many must agree before you believe an answer               |
| Queues            | Let work wait in line, and find out what a queue can absorb and what it only hides                         |
| Rate limiting     | Set a limit per client, then find the traffic pattern that slips twice as much through                     |
| A URL shortener   | Find which part of a tiny product with huge reads gives in first, and what to add next                     |
| A chat app        | Keep hundreds of thousands of connections open, crash a server, and watch everybody come back at once      |
| A news feed       | Choose between preparing every feed in advance and building it when somebody looks                         |

Every topic has four parts: the experiments, a narrated video, a short summary and a questionnaire with 20 questions. A topic is done when 16 answers are right.

## Roadmaps

Two longer study plans say what to learn, in which order, and where to read about it. Where a subject has a simulation here, the plan links to it.

| Roadmap            | What it covers                                                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript backend | 24 steps: computer fundamentals, algorithms, databases and APIs, TypeScript and Node.js, distributed systems and system design      |
| Applied AI         | 7 steps: how language models work, RAG, agents, evals, cost, security and production, with a project at the end of almost every one |

## Run it

You need [Node](https://nodejs.org) 24 or later and [Rust](https://rustup.rs).

```sh
git clone https://github.com/MorettiLeonardo/system-design-study.git
cd system-design-study
npm install
npm run build
npm start
```

Then open http://127.0.0.1:4310.

The videos are in Portuguese and are not in this repository, so in a fresh copy the video tab says that they are missing. Everything else works without them.

## Work on it

| Command          | Does                                                                          |
| ---------------- | ----------------------------------------------------------------------------- |
| `npm run dev`    | Starts the API and the site with live reload, at http://localhost:5173        |
| `npm run check`  | Checks formatting, linting, types and tests. It also runs before every commit |
| `npm run format` | Formats everything                                                            |

The site is Svelte and TypeScript. A small Rust server stores your progress in `data/progress.db`, which stays on your computer.

- `topics/`: the simulations, texts and questionnaires
- `src/`: the site
- `server/`: the API
- `tests/`: checks every topic, including that each lesson is true in its own simulation

[AGENTS.md](AGENTS.md) explains the code in more detail and how to add a topic.
