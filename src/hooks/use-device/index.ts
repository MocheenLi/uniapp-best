// src/hooks/useDevice.ts
import { getCurrentInstance } from 'vue';

export function useDevice() {
  const instance = getCurrentInstance();
  if (!instance) {
    throw new Error('useDevice 只能在 setup 或 生命周期内使用');
  }

  const proxy = instance.proxy!;

  return {
    // 窗口信息
    window: proxy.$window,
    // 胶囊按钮
    menuButton: proxy.$menuButton,
    // 设备信息
    device: proxy.$device,
    // 导航栏
    navBar: proxy.$navBar,

    // 常用快捷访问
    statusBarHeight: proxy.$navBar.statusBarHeight,
    navBarHeight: proxy.$navBar.navBarHeight,
    totalTopHeight: proxy.$navBar.totalTopHeight,

    isIOS: proxy.$device.isIOS,
    isAndroid: proxy.$device.isAndroid,
    isMpWeixin: proxy.$device.isMpWeixin,
    isH5: proxy.$device.isH5,
    isApp: proxy.$device.isApp,
  };
}
