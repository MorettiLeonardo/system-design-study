---
paths:
  - '**/*.ts'
  - '**/*.svelte'
---

# TypeScript

- Write the file extension in imports: `./engine.ts`. Node runs these files as they are, without a build.
- For the same reason, use only syntax that disappears when types are removed: no enums, namespaces or constructor parameter properties. Use a union of strings instead of an enum.
- No `any` and no `!`. Handle the missing case or change the type so it cannot happen.
- Avoid `as`. Write a type guard, or build the value so that its type is already right. `as const` is fine.
- Use `type`, not `interface`.
- Give exported functions a return type. Let the compiler infer the rest.
- Export only what another file uses.
- Do not leave a promise without `await` or a handler.
- Comments explain why, in one or two lines. If a comment explains what the code does, rename things until it is not needed.
