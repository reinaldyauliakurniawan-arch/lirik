# Project Agent Instructions

This repo uses the **ECC** agent harness layer (v2.2.3, profile `full`, target `antigravity`).
Everything ECC brings is installed under `.agents/`:

| Path | Content |
| --- | --- |
| `.agents/rules/` | 122 always-follow standards (common + per-language) |
| `.agents/skills/` | 315 on-demand workflows, each with a `SKILL.md` |
| `.agents/agents/` | 72 scoped subagent roles |
| `.agents/workflows/` | 99 slash-command style entry points |
| `.agents/hooks.json`, `.agents/scripts/` | Hook runtime (only executes in a hook-capable harness) |
| `.agents/mcp_config.json` | MCP server reference config |

Do not edit files under `.agents/` by hand: it is a managed install
(`.agents/ecc-install-state.json`). Re-run the installer in `.ecc-src` instead.

## How to apply ECC

1. **Rules** — before writing code, read the relevant `common/` files and the files for
   the stack in use (e.g. `rule` files matching `typescript`, `python`, `go`, `react`, ...).
   Always-on baseline: `coding-style`, `testing`, `security`, `git-workflow`.
2. **Skills** — pick skills by reading `.agents/skills/<name>/SKILL.md` frontmatter
   (`description`, `when_to_use`). Load only the 1-2 skills the task needs.
   Default flow: `search-first` → `plan-orchestrate`/`orch-*` → `tdd-workflow` →
   `verification-loop` → `security-review`.
3. **Agents** — delegate read-only exploration to `code-explorer`, architecture questions to
   `architect`/`code-architect`, review to `code-reviewer`, build breakage to
   `build-error-resolver`.
4. **Memory / instincts** — persist learned patterns under `.agents/` conventions
   (see `skills/continuous-learning-v2`, `skills/unified-memory`) rather than inline notes.

## Working agreement

- Research before coding; no invented APIs — verify against docs or the installed packages.
- TDD where practical: failing test first, then implementation, then refactor.
- Verify with the narrowest real check (typecheck/build/test). Never report a check as
  passing unless it actually ran.
- Security review any change touching auth, input handling, secrets, or network calls.

## Project skills (vendored)

- `.agents/skills/apple-design/SKILL.md` — Apple interface/motion principles, copied from
  `https://github.com/emilkowalski/skills` (`skills/apple-design`). Use it for any UI work here.

## Source

ECC upstream: https://github.com/affaan-m/ECC — the pristine clone used by the installer
lives in `.ecc-src/` (git-ignored). Update with:

```bash
cd .ecc-src && git pull
cd .. && node .ecc-src/scripts/install-apply.js --target antigravity --profile full --enable-hooks
```

## Lirik: Rei's Key

Untuk memasukkan atau mengubah kunci gitar Rei (`mykey.js`), ikuti bagian
"Cara memasukkan kunci dari Rei" di `KUNCI-REI.md`.
