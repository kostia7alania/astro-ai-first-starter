# Agent guide

Build the smallest complete user-facing change. Read this contract, relevant source, and docs/architecture.md before editing. Define acceptance criteria using docs/spec-template.md for nontrivial changes.

- Check branch/status/diff first; preserve unrelated changes.
- Use Node and pnpm pinned in the project. Install with `pnpm install --frozen-lockfile --ignore-scripts`. Do not loosen dependency security for convenience.
- Keep HTML static wherever possible. pages own reserved Astro routes; layouts own document shell; page-modules own app-specific components/<name>/{ui,test,index.ts,lib.ts}; shared holds reusable primitives. Promote code outside its page only after demonstrated reuse or a real domain boundary; no empty speculative layers. Use kebab-case file names. Keep tests in their owning module, never inside the reserved src/pages route tree. Use semantic HTML and native interaction before adding island runtimes.
- Keep public configuration and secrets separate. Nothing private belongs in a static site or repository.
- Browser behavior must be keyboard-accessible, adaptive and usable without runtime JS when practical.
- Run `pnpm verify` for behavior changes. Structure checks prevent tests escaping their owning test/ directories or becoming Astro routes. Report exact outcomes and unverified items. Build success is not browser verification.
- Review the diff independently against acceptance criteria. Do not publish without authorization.

- Dark-first presentation: use the shared semantic palette and Tailwind utilities, no forced runtime theme switch. Prefer Nuxt UI for Vue-app controls; keep Astro static and hydrate Vue/Nuxt UI only where real interaction justifies it. Names: kebab-case source filenames, PascalCase component imports/tags, camelCase props, kebab-case template events/slots. Keep filesystem Git case behavior unchanged; rename through an intermediate path when changing only casing.
