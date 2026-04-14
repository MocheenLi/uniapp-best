import { defineUniPages } from '@uni-helper/vite-plugin-uni-pages';

export default defineUniPages({
  // 配置启动页（需要配置 type: 'home' 标识）
  homePage: 'pages/launch/index',
  // 全局配置
  globalStyle: {
    navigationStyle: 'custom',
    navigationBarTitleText: 'uniapp best',
    navigationBarTextStyle: 'black',
    navigationBarBackgroundColor: '#ffffff',
    backgroundColor: '#f7f8fa',
    backgroundTextStyle: 'dark',
    enablePullDownRefresh: true,
    onReachBottomDistance: 50,
  },
  // 组件自动引入配置
  easycom: {
    autoscan: true,
    custom: {
      // uview-pro
      '^u-(.*)': 'uview-pro/components/u-$1/u-$1.vue',
      // app 前缀组件（仅支持固定目录结构）
      '^app-(.*)': '@/components/app-$1/index.vue',
    },
  },
  // 微信小程序特别配置
  tabBar: {
    custom: true,
    color: '#666666',
    selectedColor: '#018fff',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/home/index',
        iconPath: 'static/tabbar/home.png',
        selectedIconPath: 'static/tabbar/home-active.png',
        text: '首页',
      },
      {
        pagePath: 'pages/mine/index',
        iconPath: 'static/tabbar/mine.png',
        selectedIconPath: 'static/tabbar/mine-active.png',
        text: '我的',
      },
    ],
  },
  // 分包
  subPackages: [
    {
      root: 'pages/subPackages/xxx',
      pages: [],
    },
  ],
});
