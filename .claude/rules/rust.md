---
paths:
  - 'server/**'
---

# Rust server

- The server listens on `127.0.0.1` only. There is no login, so opening it to a network would let anyone change the data. Adding a login comes first.
- Validate input with types: a request that parses is a valid request. `Choice` in `api.rs` shows how.
- Every error answer is JSON with an `error` text. Write the details of a storage error to the log, never to the answer.
- No `unsafe`, and no `unwrap` or `expect` outside tests. Return the error with `?`.
- Pass values to SQL as parameters. Never build a query from text.
- A changed table must keep reading the owner's existing database.
- Test through the router, as the tests in `api.rs` do, with an in-memory database.
