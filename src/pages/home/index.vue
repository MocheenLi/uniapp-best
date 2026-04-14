

<template>
  <template #customTopBar>
    <view class="custom-top-bar h-full w-full flex items-center">
      自定义顶部
    </view>
  </template>
  <view class="content">
    <image class="logo" src="/static/logo.png" />
    <view class="text-area">
      <text class="title">{{ title }}</text>
      <u-button type="primary">
        按钮
      </u-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

definePage({
  layout: 'layout',
  pageConfig: {
    pageTitle: '首页',
    showBack: false,
    showTabBar: true,
  } as Partial<PageConfig>,
});
const title = ref('Hello');
</script>

<style lang="scss">
</style>
