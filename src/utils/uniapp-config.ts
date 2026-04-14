import type { App } from 'vue';

import type { DeviceInfo, MenuButtonInfo, NavBarInfo, SystemInfo } from '@/types/app-device.ts';

export function setupUniAppConfig(app: App) {
  const systemInfo = uni.getSystemInfoSync() as SystemInfo;

  // 胶囊按钮（仅微信小程序）
  let menuButtonInfo: MenuButtonInfo | null = null;
  // #ifdef MP-WEIXIN
  menuButtonInfo = uni.getMenuButtonBoundingClientRect();
  // #endif

  // 设备信息
  const os = (systemInfo.osName || '').toLowerCase();
  const platform = systemInfo.platform;

  const deviceInfo: DeviceInfo = {
    model: systemInfo.model,
    deviceType: systemInfo.deviceType,
    os,
    osVersion: systemInfo.osVersion,
    platform,
    isIOS: os === 'ios',
    isAndroid: os === 'android',
    isMpWeixin: platform === 'mp-weixin',
    isH5: platform === 'h5',
    isApp: platform === 'app',
    isFullScreen: !!(systemInfo.safeArea && systemInfo.safeArea.bottom > systemInfo.screenHeight - 40),
  };

  // 导航栏高度
  const statusBarHeight = systemInfo.statusBarHeight || 0;
  const menuHeight = menuButtonInfo?.height || 0;
  const menuTop = menuButtonInfo?.top || 0;

  const navBarInfo: NavBarInfo = {
    statusBarHeight,
    menuHeight,
    menuTop,
    navBarHeight: menuButtonInfo
      ? menuHeight + (menuTop - statusBarHeight) * 2
      : 44,
    totalTopHeight: menuButtonInfo
      ? statusBarHeight + menuHeight + (menuTop - statusBarHeight) * 2
      : statusBarHeight + 44,
  };

  // 挂载全局
  app.config.globalProperties.$window = systemInfo;
  app.config.globalProperties.$menuButton = menuButtonInfo;
  app.config.globalProperties.$device = deviceInfo;
  app.config.globalProperties.$navBar = navBarInfo;

  // 动态注入 CSS 变量（适配实时屏幕尺寸）
  const setCssVars = () => {
    const vars = {
      '--status-bar-height': `${statusBarHeight}px`,
      '--nav-bar-height': `${navBarInfo.navBarHeight}px`,
      '--nav-total-height': `${navBarInfo.totalTopHeight}px`,
      '--safe-area-bottom': `${systemInfo.safeArea?.bottom || 0}px`,
      ...(menuButtonInfo && {
        '--menu-button-right': `${menuButtonInfo.right}px`,
        '--menu-button-width': `${menuButtonInfo.width}px`,
      }),
    };

    // H5
    // #ifdef H5
    const root = document.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    // #endif

    // 小程序 / APP
    // #ifdef MP-WEIXIN || APP-PLUS
    const page = getCurrentPages().pop() as any;
    if (page?.$page) {
      const style = Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(';');
      page.$page.setStyle({ style });
    }
    // #endif
  };

  setCssVars();
}
