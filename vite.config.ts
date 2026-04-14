import path from 'node:path';
import process from 'node:process';

import { defineConfig, loadEnv } from 'vite';
import { setupVitePlugins } from './vite/plugins';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  console.log('command, mode -> ', command, mode);

  const envs = loadEnv(mode, path.resolve(process.cwd(), 'vite/env'), 'VITE_');

  const { VITE_DELETE_CONSOLE } = envs;
  const plugins = setupVitePlugins(command, mode, envs);

  return {
    envDir: './vite/env',
    envPrefix: 'VITE_',
    plugins,
    define: {
      'process.env': process.env,
    },
    resolve: {
      alias: {
        '@': './src',
      },
    },
    esbuild: {
      drop: VITE_DELETE_CONSOLE === 'Y' ? ['console', 'debugger'] : [],
    },
    build: {
      target: 'es6',
      sourcemap: false,
      minify: mode === 'development' ? false : 'esbuild',
    },
  };
});
