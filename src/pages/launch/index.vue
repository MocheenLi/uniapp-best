

<template>
  <view class="content">
    <image class="logo" src="/static/logo.png" />
  </view>
</template>

<script setup lang="ts">
definePage({
  type: 'home',
  layout: 'default',
});

setTimeout(() => {
  uni.switchTab({
    url: '/pages/home/index',
  });
}, 1000);
</script>

<style lang="scss">
</style>
