# Toolchain

`mise.toml` pins the Node and pnpm versions, with checksums in `mise.lock`; read the current pins there, since dependency update pull requests move them (on 2026-10-30 `mise.toml` pins Node `26.12.1`, set by #73, and pnpm `12.14.0`, set by #51). `package.json` repeats the pnpm version in `packageManager` and asks for Node 22 or newer in `engines`.

```bash
mise install
pnpm install --frozen-lockfile
pnpm tsc && pnpm check && pnpm test
pnpm generate --filter=<package>
```

## Commands (`package.json`)

| Command | Runs |
| --- | --- |
| `pnpm tsc` | `tsc --noEmit` in every workspace through Turborepo, after building dependencies; the website runs `next typegen` first so route types are checked too (#40); then `tsc -p .github/workflows/scripts` for the spec pipeline scripts (#44) |
| `pnpm check` | `biome check .`, `knip --config configs/knip.json`, then `is-tree-shakable` on every package |
| `pnpm check:fix` | `biome check . --write` |
| `pnpm test` | `vitest run` in workspaces that define `test`, then `vitest run --dir .github/workflows/scripts` (#27) |
| `pnpm build` | `bunchee` per package, `next build` for the website |
| `pnpm generate` | kubb per client, see [[architecture/pipeline]] |

Biome checks only `.ts`, `.tsx`, `.js`, `.jsx` and `.json` files (`biome.json`), so Markdown is not linted. It skips `packages/cloudflare-api-js/src/generated/types.ts`, which is larger than `files.maxSize` and takes minutes to check, and turns off `noTemplateCurlyInString` under `generated/` directories because upstream spec descriptions contain `${...}` text. `pnpm check` is expected to print no warnings.

Knip analyses generated code like any other file: entry files re-export it, so an `ignore` pattern for `generated/**` is redundant and knip reports it as a hint. The website's `project` glob includes `.css` so knip sees the Tailwind imports in `globals.css`. Configuration hints are treated as noise to fix, not to tolerate.

## Dependencies

`pnpm-workspace.yaml` uses a strict catalog with exact versions: every workspace dependency is `catalog:`. Catalog entries that must not move freely carry a comment with the reason:

- The `typescript` 7 and `@typescript/typescript6` pair, which bunchee needs to emit declarations.
- `bunchee` stays at 7.1.1 because 7.2.0 overflows the stack in `createChunkSourcemap` when building `litellm-api` (#747).

The comments do not hold a version against HQ's weekly update: `pnpm update --latest` ignores them, and only a `scripts/config/manual-catalog-pins.yaml` (none in this repo) or `updateConfig.ignoreDependencies` keeps an entry off the bump (sferarc/hq `.github/workflows/update-dependencies.yml`).

`overrides` pins patched versions of transitive dependencies, and `minimumReleaseAgeExclude` is kept empty on purpose (comment above it).

## Hooks

`lefthook.yml` runs `biome check --write` on staged files before a commit and rejects commit messages that carry Claude Code attribution. `pnpm install` installs the hooks.
