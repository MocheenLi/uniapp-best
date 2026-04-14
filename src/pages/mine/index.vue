<template>
  <view class="content">
    <image class="logo" src="/static/logo.png" />
    <view class="text-area">
      <text class="title">{{ title }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { getCurrentInstance, ref } from 'vue';

definePage({
  layout: 'layout',
  pageConfig: {
    pageTitle: '个人中心',
    showBack: true,
    showTabBar: true,
  } as Partial<PageConfig>,
});

const { proxy } = getCurrentInstance() as any;

function handleBackBefore() {
  console.log('handleBackBefore...');
}
function handleBackAfter() {
  console.log('handleBackAfter...');
}
// proxy.onBackBefore = handleBackBefore;
proxy.onBackAfter = handleBackAfter;

const title = ref('Hello');

onMounted(() => {
});
</script>

<style>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}
</style>
