import type { App } from 'vue';

import uViewPro from 'uview-pro';

function setupPlugins(app: App) {
  app.use(uViewPro);
}

export { setupPlugins };
