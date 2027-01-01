# 📦 Setup & deployment

## Local

- Use the exact Node version in .node-version and packageManager in package.json; install with `pnpm install --frozen-lockfile --ignore-scripts`.
- `pnpm dev` starts the localhost server. `pnpm check` includes lint, architecture, types, tests, build and artifact budget. `pnpm exec playwright install chromium`, then `pnpm verify`, includes E2E.
- No credentials or external service needed for the starter. Keep secrets server-side; static/browser variables are public.

Astro: use static output by default. The checker uses TS6 until TS7 is supported; vue-tsc verifies SFCs. Vue/Nuxt UI can render static markup at build time; add client:visible/load only when justified. Use Astro links or external href for navigation, not Vue Router to. Avoid hydrating the document shell. The browser test enforces a 25 KiB gzip landing budget with no external JS requests.

## GitHub Pages

The source repository publishes on main after verification. For a newly created repository, select GitHub Actions as the Pages source and set the Actions repository variable `PUBLISH_PAGES=true` explicitly. For a project subpath use `PAGES_BASE=/repo/` and the Actions variable `PAGES_ORIGIN=https://user.github.io`; for a root/custom deployment use `PAGES_BASE=/`. For local verification, use `PAGES_BASE` and `SITE_URL` environment variables. Verify with the same base used on the target. The static build is in dist/.

## Editor

Use the recommended VS Code extensions for the workspace and its TypeScript toolchain. Biome owns formatting; Tailwind IntelliSense uses the actual CSS entry. Tasks: dev, check, verify. Approve only trusted tooling; do not bypass workspace trust. CLI and CI are authoritative.

## Naming, Git and updates

- Kebab-case filenames, PascalCase component tags/imports, camelCase props, kebab-case template events/slots.
- Keep Git's filesystem-detected core.ignoreCase; a case-only rename can use two git mv operations through a temporary path. Linux CI checks case collisions via pinned pre-commit check-case-conflict. No local Python or hook installation required.
- Review weekly Dependabot PRs and lockfile changes; no automatic merge or PR deploy. Dependency audits cover production and dev. For production, configure a default-branch ruleset requiring reviewed PRs and a successful verify job, with deliberate recovery policy.
- Read [architecture](architecture.md), [design](design-system.md) and [practices](practices.md) for tradeoffs.
