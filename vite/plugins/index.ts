
import type { PluginOption } from 'vite';

import process from 'node:process';
// @uni-helper 全家桶
import uni from '@uni-helper/plugin-uni';
import UniComponents from '@uni-helper/vite-plugin-uni-components';
import { uViewProResolver } from '@uni-helper/vite-plugin-uni-components/resolvers';
import UniLayouts from '@uni-helper/vite-plugin-uni-layouts';
import UniManifest from '@uni-helper/vite-plugin-uni-manifest';
import UniPages from '@uni-helper/vite-plugin-uni-pages';
import UniPlatform from '@uni-helper/vite-plugin-uni-platform';
import UniOptimization from '@uni-ku/bundle-optimizer';

import UnoCSS from 'unocss/vite';

import AutoImport from 'unplugin-auto-import/vite';
import ViteRestart from 'vite-plugin-restart';
import { openDevTools } from './modules/open-dev-tool';

// 配置 Vite 插件
function setupVitePlugins(command: string, mode: string, envs: Partial<ImportMetaEnv>) {
  const { UNI_PLATFORM, SKIP_OPEN_DEVTOOLS } = process.env;
  console.log('UNI_PLATFORM -> ', UNI_PLATFORM); // 得到 mp-weixin, h5, app 等

  const plugins: PluginOption[] = [];

  // #region @uni-helper 全家桶
  plugins.push(
    // 1. 自动路由（自动生成 pages.json）
    UniPages({
      dts: 'src/types/uni-pages.d.ts',
      subPackages: ['src/pages/sub'],
    }),
    // 2. manifest.config.ts 支持
    UniManifest(),
    // 3. 全局布局系统
    UniLayouts({
      layoutDir: 'src/layouts',
    }),
    // 4. 组件自动引入（uView Pro 免 import）
    UniComponents({
      resolvers: [uViewProResolver()],
      dts: 'src/types/components.d.ts',
    }),
    // 5. 多平台文件区分（index.mp-weixin.vue）
    UniPlatform(),
  );
  // #endregion

  // 分包优化
  plugins.push(
    UniOptimization({
      enable: {
        'optimization': true,
        'async-import': true,
        'async-component': true,
      },
      logger: false,
    }),
  );

  // 临时解决 dcloudio 官方的 @dcloudio/uni-mp-compiler 出现的编译 BUG
  plugins.push({
    name: 'fix-vite-plugin-vue',
    configResolved(config) {
      const plugin = config.plugins.find(p => p.name === 'vite:vue');
      if (plugin && plugin.api && plugin.api.options) {
        plugin.api.options.devToolsEnabled = false;
      }
    },
  });


  // 自动引入
  plugins.push(AutoImport({
    imports: ['vue', 'uni-app'],
    dts: 'src/types/auto-import.d.ts',
    dirs: ['src/hooks'], // 自动导入 hooks
    vueTemplate: true,
  }));

  // vite重启
  plugins.push(
    ViteRestart({
      restart: [
        'src/**/*',
        'vite/**/*',
        'vite.config.ts',
        // 排除你不需要监听的文件
        '!src/**/pages.json',
        '!src/**/manifest.json',
      ],
    }),
  );

  // 原子 css
  plugins.push(
    UnoCSS({
      mode: 'vue-scoped',
    }),
  );

  // uniapp
  plugins.push(uni());

  // 打开开发者工具
  if (SKIP_OPEN_DEVTOOLS !== 'true' || !SKIP_OPEN_DEVTOOLS) {
    envs.VITE_OPEN_DEVTOOL === 'Y' && plugins.push(
      openDevTools({ mode }),
    );
  }

  return plugins.flat().filter(p => !!p) as PluginOption[];
}

export { setupVitePlugins };
