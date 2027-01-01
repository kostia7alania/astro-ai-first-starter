import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

async function inspect(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (file.startsWith('src/pages/') && entry.name === 'test') {
        throw new Error(
          `Astro routes cannot contain test directories: ${file}`,
        );
      }
      await inspect(file);
    } else if (/\.(test|spec)\.[cm]?[jt]sx?$/.test(entry.name)) {
      if (!dir.endsWith('/test') || dir.startsWith('src/pages')) {
        throw new Error(
          `Test must live in an owning module test/ directory: ${file}`,
        );
      }
    }
  }
}
await inspect('src');
console.log('Page-first test placement: OK');
