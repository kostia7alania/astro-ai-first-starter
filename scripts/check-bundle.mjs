import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

async function getFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? getFiles(join(dir, entry.name))
          : join(dir, entry.name),
      ),
    )
  ).flat();
}

const files = await getFiles('dist');
const assets = files.filter((file) => /\.(js|css|html)$/.test(file));
const html = files.filter((file) => file.endsWith('.html'));
if (!html.length) throw new Error('No rendered HTML found');
let total = 0;
for (const file of assets) total += gzipSync(await readFile(file)).length;
const budget = 100 * 1024;
console.log(
  `Full deployed HTML/CSS/JS gzip: ${total} bytes (budget ${budget})`,
);
if (total > budget) process.exitCode = 1;
