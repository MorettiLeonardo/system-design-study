@AGENTS.md

## Claude Code

- Style rules load by themselves from `.claude/rules/` when you open a file they cover.
- After every edit, `.claude/hooks/format-and-lint.sh` formats and lints that file. If it reports a problem, fix the cause; do not silence the rule.
- The hook does not check types or run tests. Run `npm run check` before you say the work is done.
