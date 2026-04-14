<template>
  <view class="app-layout-wrapper h-full w-full flex flex-col justify-between gap-10">
    <!-- 页面顶部：返回 + 标题 -->
    <view class="layout-top-box" :style="layoutTopBoxStyle">
      <view class="layout-top" :style="layoutTopStyle">
        <view class="h-full w-auto" :style="{ padding: `0 ${window?.windowWidth - menuButton!.right}px`, paddingRight: `${window?.windowWidth - menuButton!?.right + menuButton!?.width}px` }">
          <!-- 自定义顶部 -->
          <template v-if="$slots.customTopBar">
            <slot name="customTopBar" />
          </template>
          <!-- 默认顶部 -->
          <layout-top v-else :title="pageConf.pageTitle" :show-back="pageConf.showBack" :on-back-before="pageConf.showBack ? pageConf.onBackBefore : undefined" @back="handleBackEvent()" />
        </view>
      </view>
    </view>
    <!-- 页面中部：自定义内容 -->
    <view class="layout-content flex-1">
      <slot />
    </view>
    <!-- 页面底部：导航栏 tabbar -->
    <view class="layout-footer h-auto w-full">
      <layout-tabbar v-if="pageConf.showTabBar" />
    </view>
  </view>
</template>

<script setup lang="ts">
import type { StyleValue } from 'vue';

import { pages } from 'virtual:uni-pages';
/// <reference types="@uni-helper/vite-plugin-uni-pages/client" />
import { useDevice } from '@/hooks/use-device';

// 布局组件
import LayoutTop from '@/layouts/components/layout-top/index.vue';

const { menuButton, window } = useDevice();
// 顶部部盒子样式
const layoutTopBoxStyle = computed<StyleValue>(() => {
  if (!menuButton?.height) return {};

  return {
    height: `${menuButton?.top + menuButton?.height + 12}px`,
  };
});
// 顶部编辑区样式: 和右上角按钮处于同一水平线上
const layoutTopStyle = computed<StyleValue>(() => {
  if (!menuButton?.height) return {};

  return {
    width: '100%',
    height: `${menuButton?.height + 6}px`,
    marginTop: `${menuButton?.top - 3}px`,
  };
});

// 页面配置信息
const pageConf = reactive<PageConfig>({
  pageTitle: import.meta.env.VITE_APP_TITLE,
  showBack: true,
  showTabBar: false,
});

// 初始化页面参数
function handleInitPageConfig() {
  const currentPages = getCurrentPages();
  const currentPage = currentPages.at(-1) as any;
  const route = currentPage.route;
  const page = pages.find(p => p.path === route);
  if (page?.pageConfig) {
    Object.assign(pageConf, page.pageConfig);
  }
  const instance = currentPage.$vm;
  if (instance.onBackBefore) {
    pageConf.onBackBefore = instance.onBackBefore;
  }
  if (instance.onBackAfter) {
    pageConf.onBackAfter = instance.onBackAfter;
  }
  console.log('✅ 布局拿到页面配置：', pageConf);
}

// 返回事件处理
function handleBackEvent() {
  console.log('handleBackEvent...');
  if (pageConf.onBackAfter && typeof pageConf.onBackAfter == 'function') {
    return pageConf.onBackAfter();
  }
}

onMounted(() => {
  handleInitPageConfig();
});
</script>

<style lang="scss">
.app-layout-wrapper {
  min-height: 100vh;
}
</style>
