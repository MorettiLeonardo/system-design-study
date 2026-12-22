# Under Load

A site for learning system design by running live simulations and breaking them. It is for one person, runs on their own computer and has no login. It is for learning only: nothing in it is about job interviews.

## Commands

| Command                           | Does                                                                                   |
| --------------------------------- | -------------------------------------------------------------------------------------- |
| `npm install`                     | Installs the tools and turns on the git hook                                           |
| `npm run dev`                     | Starts the API and the site with live reload. Restart it after changing Rust code      |
| `npm run build`, then `npm start` | Builds everything, then serves the site and the API at http://127.0.0.1:4310           |
| `npm run check`                   | Formatting, linting, types and tests for both languages. Work is done when this passes |
| `npm run format`                  | Formats everything                                                                     |

Needs Node 24 or later and Rust. `rust-toolchain.toml` pins the Rust version.

## Where things are

- `topics/`: the content and the simulations, in plain TypeScript with no access to the page
  - `types.ts` is the topic format and `engine.ts` runs it
  - `format.ts` writes numbers with their units in both languages
  - `ids.json` lists the topic ids in learning order. The Rust server compiles it in
  - `roadmaps/` holds the two study plans: texts and links only, with no simulation and no saved progress. `sources.ts` lists every outside page they link to
- `src/`: the Svelte app. `components/` is what you see, `lib/` is everything else
  - `lib/board.ts` draws every diagram from the `Scene` a topic returns
  - `lib/route.svelte.ts` reads the address: `#/caching/2` is the second experiment, `#/caching/video` the video, `#/caching/quiz` the questionnaire, `#/backend-roadmap/3` the third step of a roadmap
  - `lib/scoring.ts` holds the rule for when a topic is done
- `server/`: the Rust API that stores progress in `data/progress.db`
- `lessons/`: one narrated video per topic, in Portuguese, made with the `video-lesson` skill. Not in git. `lessons/README.md` says how to make them again
- `tests/`: checks every topic, including that each lesson is true in its own simulation

## Adding a topic

1. Create `topics/<id>/index.ts` and `topics/<id>/quiz.ts`. `topics/caching/` is the model to follow.
2. Add the id to `topics/ids.json` and the import to `topics/index.ts`, at the same position.
3. In `tests/lessons.test.ts`, prove the main lesson of the topic with numbers from the simulation.
4. Run `npm run check`, then open the page in both languages, both themes and at phone width.

## Style guide

Read the file that covers what you are changing:

- `.claude/rules/typescript.md`: all TypeScript
- `.claude/rules/svelte.md`: components
- `.claude/rules/rust.md`: the server
- `.claude/rules/topics.md`: simulations, texts and questionnaires
- `.claude/rules/design.md`: how the site looks

## Always

- Prefer the platform and what is already here over a new dependency.
- Do not turn off a lint rule, a type check or a test to make a change pass.
- Do not commit `data/`. It holds the owner's progress.
