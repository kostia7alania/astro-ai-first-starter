# Astro AI-first starter

A static content-first template with a real public landing/demo, a small progressively enhanced control, strict types, repeatable browser tests and an agent-ready engineering contract. No AI service, server, database or credentials.

[Live demo](https://kostia7alania.ru/astro-ai-first-starter/) · [Companion Vue starter](https://github.com/kostia7alania/vue-ai-first-starter) · [Vue demo](https://kostia7alania.ru/vue-ai-first-starter/)

| Pick                | Best for                                               |
| ------------------- | ------------------------------------------------------ |
| Astro (this repo)   | Landing pages, docs, blogs, catalogues, content/SEO    |
| Vue + Vite          | Admin panels, product apps, stateful workflows         |
| Astro + Vue islands | Content-first pages with complex localized interaction |

Separate templates keep dependencies and runtime assumptions clear. The AI-first discipline is shared: short AGENTS.md, acceptance criteria, explicit boundaries, deterministic evidence and independent review.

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
