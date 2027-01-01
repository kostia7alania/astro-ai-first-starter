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

`pnpm check`: Biome, page-first structure checks, Astro/TypeScript strict checks, model tests, build and a gzip budget (all generated HTML, CSS and JS files). `pnpm verify` adds Chromium browser tests on the built output.

Astro 7, TypeScript 6, pnpm, Biome, Playwright. Astro's checker presently supports TS5/6, not TS7; upgrade only when compatibility is proven. Static layout renders without JS. The interactive stack selector uses a small native script, no framework runtime.

## AI-first docs

- [AGENTS.md](AGENTS.md)
- [Architecture](docs/architecture.md)
- [Feature spec](docs/spec-template.md)
- [Practices and sources](docs/practices.md)

## GitHub Pages

For the source template, CI validates then publishes on main. For a new repo, enable GitHub Pages under Settings / Pages / GitHub Actions and set repository Actions variable `PUBLISH_PAGES=true`. To serve a project subpath set `PAGES_BASE=/repo/` and `SITE_URL=https://user.github.io`; test with the same environment for build and preview. For root/custom deployment use `PAGES_BASE=/`.

MIT.
