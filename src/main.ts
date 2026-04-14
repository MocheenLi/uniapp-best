import { createSSRApp } from 'vue';

import { setupInterceptors } from '@/interceptors';

import { setupMockServer } from '@/mock';

import { setupPlugins } from '@/plugins';


import { setupStore } from '@/store';

import { setupUniAppConfig } from '@/utils/uniapp-config';

import App from './App.vue';

import '@/styles/index.scss';


export function createApp() {
  const app = createSSRApp(App);
  // 状态管理
  setupStore(app);
  // 第三方插件
  setupPlugins(app);
  // 拦截器
  setupInterceptors(app);
  // uni 配置
  setupUniAppConfig(app);
  // 数据模拟服务
  setupMockServer();

  // 其他配置

  return {
    app,
  };
}
