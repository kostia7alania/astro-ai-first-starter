# Practices

- [AGENTS.md](https://agents.md/): agent-neutral repository contract.
- [Astro TypeScript](https://docs.astro.build/en/guides/typescript/): build alone doesn't typecheck. Use astro check and a compatible TypeScript version.
- [Astro GitHub Pages](https://docs.astro.build/en/guides/deploy/github/): static site, base-aware internal paths.
- [Playwright best practices](https://playwright.dev/docs/best-practices): user-facing behavior and independent tests.
- [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages): artifact + deployment, scoped permissions.
- [GitHub secure use](https://docs.github.com/en/actions/reference/security/secure-use): pin actions to full commit SHA.
- [pnpm supply chain](https://pnpm.io/supply-chain-security): frozen dependency inputs, minimum release age, no untrusted lifecycle scripts.

Static-first: default to no hydration, progressively enhance, enforce a small artifact budget. Independent review and actual browser verification are separate from a successful build.

The pinned Astro release pulls SVGO 4.1.0, whose selector dependencies have published domutils and css-what advisories. Scoped temporary overrides update that chain to patched versions (css-select 7.0.0, css-what 8.1.0, domutils 4.1.2). Since these cross upstream major ranges, a regression smoke exercises the actual SVG optimizer. Remove overrides after upstream compatibility and audit are verified. Static builds should never optimize arbitrary remote user-uploaded SVGs.
