#!/bin/sh
# Runs after Claude edits a file: formats it, lints it, and reports what is left to fix.
# Exit code 2 sends the output back to Claude.
file=$(jq -r '.tool_input.file_path // empty')
case "$file" in
  "$CLAUDE_PROJECT_DIR"/*) cd "$CLAUDE_PROJECT_DIR" || exit 0 ;;
  *) exit 0 ;;
esac
[ -f "$file" ] || exit 0
[ -f "$HOME/.cargo/env" ] && . "$HOME/.cargo/env"

{
  case "$file" in
    *.rs)
      cargo fmt --manifest-path server/Cargo.toml &&
        cargo clippy --quiet --manifest-path server/Cargo.toml --all-targets -- -D warnings
      ;;
    *.ts | *.svelte)
      npx prettier --log-level warn --write "$file" && npx oxlint "$file"
      ;;
    *)
      npx prettier --log-level warn --write --ignore-unknown "$file"
      ;;
  esac
} >&2 || exit 2
