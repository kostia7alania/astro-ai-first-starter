# Architecture

Static Astro application, `output: static`. No SSR adapter, remote API, hydrated framework runtime, analytics, or backend by default. Vue/Nuxt UI support renders the local external CTA to HTML at build time. The Vue plugin is installed per Astro renderer, not as a global client app. A small native client script is used only for the stack decision widget. HTML remains readable without JS.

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

Astro checker currently declares TypeScript 5/6 compatibility, so native TS7 is not claimed. Strictest Astro config checks source and templates. Biome covers source/config and Astro templates using its experimental full HTML support; Astro check independently verifies Astro template types; vue-tsc covers Vue SFC types. The Nuxt UI Vite plugin compiles Tailwind 4 at build time (do not register a second Tailwind plugin); the shared dark palette matches the Vue starter. No theme hydration is required. The build may contain unused Vue framework chunks; the actual browser budget tests requested HTML/CSS/JS, with zero external scripts and no hydrated islands on the landing. Deliberate interactive islands require corresponding budget changes.

Build paths: root by default; set PAGES_BASE and SITE_URL when publishing to a project subpath, then test real navigation with the same base. GitHub Pages deployment is static only.
