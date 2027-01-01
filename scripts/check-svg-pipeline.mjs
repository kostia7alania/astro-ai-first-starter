import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const resolveAstro = createRequire(require.resolve('astro/package.json'));
const { optimize } = await import(resolveAstro.resolve('svgo'));

// Exercise the actual Astro transitive optimizer and selector adapter.
// Remove the temporary selector overrides once upstream SVGO supports patched versions.
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><style>.dot{fill:red}</style><g><circle class="dot" cx="8" cy="8" r="3"/></g></svg>';
const result = optimize(svg, { multipass: true });
if (
  !result.data.includes('svg') ||
  !result.data.includes('fill:red') ||
  result.data.includes('<style>')
) {
  throw new Error('SVG selector optimization regression');
}
console.log('SVG optimizer selector smoke: OK');
