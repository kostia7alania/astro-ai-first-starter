# Architecture

Static Astro application, `output: static`. No SSR adapter, remote API, framework island runtime, analytics, or backend by default. A small native client script is used only for the stack decision widget. HTML remains readable without JS.

```
src/pages/       # file-based static routes
src/layouts/     # document shell and metadata
src/page-modules/home/
  ui/            # page composition
  index.ts       # page public boundary
  components/stack-choice/
    ui/          # page-owned Astro component
    lib.ts       # pure component behavior
    test/        # colocated unit and browser tests
    index.ts     # component public boundary
src/shared/lib/  # reusable pure helpers
src/shared/styles/ # shared styles
public/          # static files
```

Astro reserves src/pages for file-based routes; do not place tests or private files there. This FSD-lite structure follows thin pages → page-modules → shared, with colocated tests at test/ and kebab-case file names. Start page-owned; promote only with demonstrated cross-page reuse or a real domain boundary. Use an Astro component for static composition. Add a Vue island with a deliberate hydration directive only when a complex client interaction warrants it; don't hydrate the page shell. For primarily stateful apps, use the separate [Vue starter](https://github.com/kostia7alania/vue-ai-first-starter).

Astro checker currently declares TypeScript 5/6 compatibility, so native TS7 is not claimed. Strictest Astro config checks source and templates. Biome covers supported source/config syntax; .astro syntax and types are checked by astro check.

Build paths: root by default; set PAGES_BASE and SITE_URL when publishing to a project subpath, then test real navigation with the same base. GitHub Pages deployment is static only.
