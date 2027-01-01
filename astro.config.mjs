import vue from '@astrojs/vue';
import ui from '@nuxt/ui/vite';
import { defineConfig } from 'astro/config';

const base = process.env.PAGES_BASE || '/';
if (
  !/^\/(?:[A-Za-z0-9._-]+\/)*$/.test(base) ||
  base.split('/').some((part) => part === '.' || part === '..')
) {
  throw new Error('PAGES_BASE must be / or a normalized project subpath.');
}

export default defineConfig({
  output: 'static',
  integrations: [vue({ appEntrypoint: '/src/vue-entry.ts' })],
  vite: {
    preview: { strictPort: true },
    plugins: [
      ui({
        components: false,
        autoImport: false,
        dts: false,
        colorMode: false,
        icon: {
          clientBundle: {
            icons: [
              'lucide:arrow-up-right',
              'lucide:clipboard-check',
              'lucide:code-xml',
              'lucide:shield-check',
              'lucide:calendar-clock',
              'lucide:book-open',
            ],
          },
        },
        experimental: { componentDetection: true },
        ui: { colors: { primary: 'emerald', neutral: 'slate' } },
      }),
    ],
  },
  base,
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'always',
});
