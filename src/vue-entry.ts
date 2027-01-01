import ui from '@nuxt/ui/vue-plugin';
import type { App } from 'vue';

export default function setup(app: App) {
  app.use(ui);
}
