import vue from '@astrojs/vue';
import ui from '@nuxt/ui/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  integrations: [vue({ appEntrypoint: '/src/vue-entry.ts' })],
  vite: {
    plugins: [
      ui({
        components: false,
        autoImport: false,
        dts: false,
        colorMode: false,
        experimental: { componentDetection: true },
        ui: { colors: { primary: 'emerald', neutral: 'slate' } },
      }),
    ],
  },
  base: process.env.PAGES_BASE || '/',
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'always',
});
