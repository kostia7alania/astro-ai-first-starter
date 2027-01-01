# Astro AI-first starter

A static product site + multi-page help center with a real public landing/demo, a small progressively enhanced control, strict types, repeatable browser tests and an agent-ready engineering contract. No AI service, server, database or credentials.

[Live demo](https://kostia7alania.ru/astro-ai-first-starter/) · [Help center](https://kostia7alania.ru/astro-ai-first-starter/guide/) · [Companion Vue starter](https://github.com/kostia7alania/vue-ai-first-starter) · [Vue demo](https://kostia7alania.ru/vue-ai-first-starter/)

| Pick                | Best for                                               |
| ------------------- | ------------------------------------------------------ |
| Astro (this repo)   | Landing pages, docs, blogs, catalogues, content/SEO    |
| Vue + Vite          | Admin panels, product apps, stateful workflows         |
| Astro + Vue islands | Content-first pages with complex localized interaction |

Separate templates keep dependencies and runtime assumptions clear. The AI-first discipline is shared: short AGENTS.md, acceptance criteria, explicit boundaries, deterministic evidence and independent review.

[![Quality gates](https://github.com/kostia7alania/astro-ai-first-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/kostia7alania/astro-ai-first-starter/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/license-MIT-70e4ae)](LICENSE)

![Live starter preview](docs/preview.png)

## Quick start

Use **Use this template** or clone. Node 26 and pnpm are pinned.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
pnpm exec playwright install chromium
pnpm verify
```

`pnpm check`: Biome, page-first structure checks, Astro/TypeScript strict checks, model tests, build and a gzip deployment budget (all generated HTML, CSS and JS files, including unused framework assets). A separate browser test checks a 25 KiB gzip landing network budget and zero external JavaScript requests. Only the tiny native inline demo script runs. `pnpm verify` adds Chromium browser tests on the built output.

Astro 7, Vue 3, Nuxt UI 4, Tailwind 4, TypeScript 6, pnpm, Biome, Playwright. Astro's checker presently supports TS5/6, not TS7; Vue SFCs use official vue-tsc against the same TS6; upgrade only when compatibility is proven. Static layout renders without JS. The Nuxt UI CTA renders at build time with no Vue runtime sent to the browser. The interactive stack selector uses a small native script. Use Astro links or UButton with href and external for navigation, not router to; appEntrypoint installs Nuxt UI. Add client:visible/load only to a genuine stateful island. Avoid wrapping all content in UApp or hydrating the global shell.

## AI-first docs

- [AGENTS.md](AGENTS.md)
- [Architecture](docs/architecture.md)
- [Feature spec](docs/spec-template.md)
- [Practices and sources](docs/practices.md)

## GitHub Pages

For the source template, CI validates then publishes on main. For a new repo, enable GitHub Pages under Settings / Pages / GitHub Actions and set repository Actions variable `PUBLISH_PAGES=true`. To serve a project subpath set `PAGES_BASE=/repo/` and `SITE_URL=https://user.github.io`; test with the same environment for build and preview. For root/custom deployment use `PAGES_BASE=/`.

MIT.

## Shared front-end conventions

Tailwind 4 and the same dark semantic palette (`src/shared/styles/theme.css`) across both starters. Vue apps use Nuxt UI; Astro renders static HTML by default. Biome enforces kebab-case source filenames, including component files, and TypeScript enforces consistent import casing. Linux CI remains the final gate. For a case-only rename, use two `git mv` operations via a temporary name. Never force `core.ignoreCase`. Linux CI runs the standard [pre-commit check-case-conflict hook](https://github.com/pre-commit/pre-commit-hooks#check-case-conflict) pinned to 6.0.0 through pipx. It detects collisions in file and folder names independently of import checking. No local Python, pipx or Git hook installation is required for the project. Optional if pipx is already present: `git ls-files -z | xargs -0 pipx run --spec pre-commit-hooks==6.0.0 check-case-conflict`. Use `pnpm lint` before committing; the CI gate cannot be bypassed by skipping local hooks.

Dark UI motion is progressive enhancement: native smooth anchor scrolling, subtle sticky glass navigation, short page transitions, no scroll hijacking or animation dependency. Reduced-motion users get instant navigation/scroll behavior. Vue Router restores saved back/forward scroll; Astro uses browser-native same-origin view transitions where supported and standard page navigation otherwise.

## VS Code

Open the repository after the frozen install. Accept the recommended extensions as needed: Biome, Tailwind CSS IntelliSense and Vue Official plus Astro. Biome owns formatting; no competing ESLint/Prettier or automatic semantic fixes. Tailwind IntelliSense points to the actual CSS entry. Tasks: dev, check (default build), verify (test). Astro uses the workspace TS6 language server; Vue components are checked by vue-tsc. The CLI and CI, not editor status, are the source of truth.

## Maintenance and release

GitHub Actions audits both production and development dependencies. Dependabot opens bounded weekly update PRs, grouping routine patches and keeping core toolchain changes independent; review lockfile changes and run the full gates. No automatic merges or deploys from PRs. For a production project, enable a default-branch ruleset requiring reviewed PRs and a successful verify job (choose a deliberate owner recovery policy). This template does not silently change repository protection.

## AI-first workflow

| Start                              | Build                                              | Verify                                                |
| ---------------------------------- | -------------------------------------------------- | ----------------------------------------------------- |
| [New project](docs/start.md)       | [Feature spec](docs/spec-template.md)              | [Review skill](.agents/skills/verify-change/SKILL.md) |
| [Idea canvas](docs/idea.md)        | [Design system](docs/design-system.md)             | [CI workflow](.github/workflows/ci.yml)               |
| [Backlog / board](docs/backlog.md) | [Architecture decisions](docs/decisions/README.md) | [Contributing](CONTRIBUTING.md)                       |

Portable skills: [start-project](.agents/skills/start-project/SKILL.md), [design-ui](.agents/skills/design-ui/SKILL.md), [verify-change](.agents/skills/verify-change/SKILL.md). They are loaded on demand; no proprietary AI runtime is required.
