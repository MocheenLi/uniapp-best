<template>
  <view class="h-full w-full flex items-center">
    <!-- 返回按钮 -->
    <view
      v-if="showBack"
      class="flex items-center gap-[5rpx]"
      @click="handleNavigateBack"
    >
      <u-icon name="arrow-left" size="30" />
      <text class="text-[--font-size-md]">返回</text>
    </view>
    <slot />
    <!-- 标题 -->
    <view class="flex-1 text-center text-[--font-size-xxl] font-800">
      {{ title }}
    </view>
  </view>
</template>

<script setup lang="ts">
interface Props {
  title: string
  showBack: boolean
  onBackBefore?: () => void
}
// 组件属性
const props = withDefaults(defineProps<Props>(), {});

// 组件事件
const emit = defineEmits<{ (e: 'back'): void }>();

// 返回处理
async function handleNavigateBack() {
  console.log(props);
  try {
    // 返回前处理函数
    if (props.onBackBefore && typeof props.onBackBefore === 'function') {
      return props.onBackBefore();
    }
    // 默认返回上一页
    const { errorMsg } = await uni.navigateBack();
    if (errorMsg) {
      // navigateBack:fail cannot navigate back at first page.
      //
      throw new Error(errorMsg);
    }
  }
  catch (error) {
    console.log(error, '');
    // 返回报错，默认跳转首页
    uni.switchTab({
      url: '/pages/home/index',
    });
  }
  finally {
    console.log('handleNavigateBack complete ...');
    emit('back');
  }
}
</script>

<style lang='scss' scoped>
</style>
