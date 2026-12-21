---
paths:
  - 'topics/**'
  - 'tests/**'
---

# Topics

## Simulations

- Everything in `topics/` is plain logic. No page, no timers, no `Date` and no `Math.random`: use `random()` from `engine.ts`, so a run can be repeated.
- A simulation may be simple, but it must not teach something false. Let the behaviour come out of the model instead of scripting it.
- The default settings show a healthy system. One or two moves by the reader should break it.
- Every sentence in `tryThis` must come true when followed. Try it.
- `uses` lists the controls that a sentence talks about, and an action by its position. The page shows only those, so check that nothing is missing.
- Name the numbers that matter as constants at the top of the file.
- A box's `load` is the share of its limit in use. The meter in the box shows it, and at 100% the box turns red.

## Texts

- Write every text in English and Brazilian Portuguese with `p('...', '...')`. Use `same('...')` only when both are identical.
- In Portuguese keep the usual English terms: cache, sharding, load balancer, hash. Explain a term the first time it appears.
- Write for somebody who is meeting the subject for the first time. Short sentences, plain verbs, concrete numbers.
- This site is for learning. Do not mention interviews.

## Questionnaires

- Exactly 20 questions per topic, from easy to hard: about 6 on concepts, 6 on the simulation, 4 with numbers to work out and 4 on choosing between options.
- One right option and three wrong ones that a learner could believe. No jokes, no "all of the above".
- Keep the options about the same length, so the right one does not stand out.
- `why` explains the reason. It does not repeat the answer.
- The page mixes the options, so never refer to their position.
