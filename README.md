# 🚀 Astro AI-first Starter

**Landing pages • docs • multi-page help**

[![CI](https://github.com/kostia7alania/astro-ai-first-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/kostia7alania/astro-ai-first-starter/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/license-MIT-70e4ae)](LICENSE)

[🌐 Live demo](https://kostia7alania.ru/astro-ai-first-starter/) · [📚 Help center](https://kostia7alania.ru/astro-ai-first-starter/guide/) · [🔀 Vue starter](https://kostia7alania.ru/vue-ai-first-starter/)

[![Starter preview](docs/preview.png)](https://kostia7alania.ru/astro-ai-first-starter/)

## ⚡ Start

Use **Use this template**. Node and pnpm versions are pinned in the repo.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

## 🧪 Verify

```sh
pnpm exec playwright install chromium
pnpm verify
```

| Command       | Checks                                           |
| ------------- | ------------------------------------------------ |
| `pnpm check`  | Lint · types · structure · unit · build · budget |
| `pnpm verify` | Check + browser E2E                              |

## 🧩 Stack

**Astro 7 · TypeScript 6 · Vue 3 · Nuxt UI 4 · Tailwind 4**

Static HTML first; Vue islands only when needed. Zero external JavaScript requests on the default landing.

- 🎨 Dark UI · Lucide · accessible motion
- 🗂️ Page-first FSD Lite · colocated tests
- 🤖 Agent skills · VS Code · CI · no AI API key

## 🧭 Docs

| Start                         | Build                                   | Ship                                               |
| ----------------------------- | --------------------------------------- | -------------------------------------------------- |
| [💡 Idea](docs/idea.md)       | [📐 Architecture](docs/architecture.md) | [✅ Verify](.agents/skills/verify-change/SKILL.md) |
| [🚀 Workflow](docs/start.md)  | [🎨 Design](docs/design-system.md)      | [📦 Setup & deploy](docs/setup.md)                 |
| [📋 Backlog](docs/backlog.md) | [📝 Spec](docs/spec-template.md)        | [🔌 Optional integrations](docs/integrations.md)   |

Coding agents: [AGENTS.md](AGENTS.md) · [Skills](.agents/skills/) · [Practices & sources](docs/practices.md)
