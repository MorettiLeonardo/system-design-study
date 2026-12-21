---
paths:
  - 'src/**/*.svelte'
  - 'src/**/*.svelte.ts'
---

# Svelte

- Runes only: `$state`, `$derived`, `$props`. No stores, no `export let`, no `$:`.
- Compute with `$derived`. Use `$effect` only to reach something outside Svelte, such as a canvas.
- Inside markup, declare values with `{const x = $derived(...)}`, not `{@const}`.
- For conditional classes use `class={{ name: condition }}`, not `class:name`.
- A simulation run changes many times per frame. Keep it in `$state.raw` and read snapshots of it, as `Simulation.svelte` does.
- State shared by several components lives in a `lib/*.svelte.ts` file, as a class or an object.
- Every visible text goes through `t()`. Interface texts live in `lib/ui.ts`, topic texts in the topic.
- Use the native element first: `button`, `a`, `input`, `fieldset`. Every control needs a visible or `sr-only` label.
- Treat accessibility warnings from `svelte-check` as errors. The check does too.
- Keep styles in the component. `app.css` holds tokens, element defaults, `.button`, `.segmented` and switches.
