import path from 'node:path';
import process from 'node:process';
import { defineManifestConfig } from '@uni-helper/vite-plugin-uni-manifest';
import { loadEnv } from 'vite';

// 启动命令参数
function getMode() {
  const args = process.argv.slice(2);
  const modeFlagIndex = args.findIndex(arg => arg === '--mode');
  return modeFlagIndex !== -1 ? args[modeFlagIndex + 1] : args[0] === 'build' ? 'production' : 'development'; // 默认 development
}

// 环境变量
const envs = loadEnv(getMode(), path.resolve(process.cwd(), 'vite/env'), 'VITE_');
const {
  VITE_APP_NAME,
  VITE_UNI_APPID,
  VITE_WX_APPID,
} = envs;

export default defineManifestConfig({
  // 应用名称
  'name': VITE_APP_NAME,
  // 应用标识
  'appid': VITE_UNI_APPID,
  // 应用描述
  'description': 'uni app 终极优化模版',
  'versionName': '1.0.0',
  'versionCode': '100',
  /* 5+App特有相关 */
  'app-plus': {
    usingComponents: true,
    nvueStyleCompiler: 'uni-app',
    compilerVersion: 3,
    compatible: {
      ignoreVersion: true,
    },
    splashscreen: {
      alwaysShowBeforeRender: true,
      waiting: true,
      autoclose: true,
      delay: 0,
    },
    /* 模块配置 */
    modules: {},
    /* 应用发布信息 */
    distribute: {
      /* android打包配置 */
      android: {
        // Android平台最低支持版本
        minSdkVersion: 21,
        // Android平台目标版本
        targetSdkVersion: 30,
        // Android平台App支持的cpu类型
        abiFilters: ['armeabi-v7a', 'arm64-v8a'],
        // Android平台App使用的权限
        permissions: [
          '<uses-permission android:name="android.permission.CHANGE_NETWORK_STATE"/>',
          '<uses-permission android:name="android.permission.MOUNT_UNMOUNT_FILESYSTEMS"/>',
          '<uses-permission android:name="android.permission.VIBRATE"/>',
          '<uses-permission android:name="android.permission.READ_LOGS"/>',
          '<uses-permission android:name="android.permission.ACCESS_WIFI_STATE"/>',
          '<uses-feature android:name="android.hardware.camera.autofocus"/>',
          '<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE"/>',
          '<uses-permission android:name="android.permission.CAMERA"/>',
          '<uses-permission android:name="android.permission.GET_ACCOUNTS"/>',
          '<uses-permission android:name="android.permission.READ_PHONE_STATE"/>',
          '<uses-permission android:name="android.permission.CHANGE_WIFI_STATE"/>',
          '<uses-permission android:name="android.permission.WAKE_LOCK"/>',
          '<uses-permission android:name="android.permission.FLASHLIGHT"/>',
          '<uses-feature android:name="android.hardware.camera"/>',
          '<uses-permission android:name="android.permission.WRITE_SETTINGS"/>',
        ],
      },
      /* ios打包配置 */
      ios: {},
      /* SDK配置 */
      sdkConfigs: {},
      /* 图标配置 */
      icons: {
        android: {
          hdpi: 'static/app/icons/72x72.png',
          xhdpi: 'static/app/icons/96x96.png',
          xxhdpi: 'static/app/icons/144x144.png',
          xxxhdpi: 'static/app/icons/192x192.png',
        },
        ios: {
          appstore: 'static/app/icons/1024x1024.png',
          ipad: {
            'app': 'static/app/icons/76x76.png',
            'app@2x': 'static/app/icons/152x152.png',
            'notification': 'static/app/icons/20x20.png',
            'notification@2x': 'static/app/icons/40x40.png',
            'proapp@2x': 'static/app/icons/167x167.png',
            'settings': 'static/app/icons/29x29.png',
            'settings@2x': 'static/app/icons/58x58.png',
            'spotlight': 'static/app/icons/40x40.png',
            'spotlight@2x': 'static/app/icons/80x80.png',
          },
          iphone: {
            'app@2x': 'static/app/icons/120x120.png',
            'app@3x': 'static/app/icons/180x180.png',
            'notification@2x': 'static/app/icons/40x40.png',
            'notification@3x': 'static/app/icons/60x60.png',
            'settings@2x': 'static/app/icons/58x58.png',
            'settings@3x': 'static/app/icons/87x87.png',
            'spotlight@2x': 'static/app/icons/80x80.png',
            'spotlight@3x': 'static/app/icons/120x120.png',
          },
        },
      },
    },
  },
  /* 快应用特有相关 */
  'quickapp': {},
  /* 微信小程序相关 */
  'mp-weixin': {
    appid: VITE_WX_APPID,
    projectname: VITE_APP_NAME,
    setting: {
      urlCheck: false, // 检查安全域名
      es6: true, // 是否启用 ES6 转 ES5
      minified: true, // 上传代码时自动压缩
      postcss: true, // 上传代码时样式自动补全
    },
    lazyCodeLoading: 'requiredComponents',
    optimization: {
      subPackages: true,
    },
    // 地理位置相关接口
    requiredPrivateInfos: ['getLocation', 'chooseLocation'],
    // 接口权限相关
    permission: {
      // 授权获取位置信息（经/纬度）
      'scope.userLocation': {
        desc: '您的位置信息将用于获取附近服务以及活动专属',
      },
    },
    plugins: {},
    // 开启分包优化
    optimization: {
      subPackages: true,
    },
    // 合并由 Vue 组件编译而成的小程序组件虚拟节点外层属性
    mergeVirtualHostAttributes: true,
  },
  /* 支付宝小程序相关 */
  'mp-alipay': {
    usingComponents: true,
    styleIsolation: 'shared',
    optimization: {
      subPackages: true,
    },
    // 解决支付宝小程序开发工具报错 【globalThis is not defined】
    compileOptions: {
      globalObjectMode: 'enable',
      transpile: {
        script: {
          ignore: ['node_modules/**'],
        },
      },
    },
  },
  /* 百度小程序相关 */
  'mp-baidu': {
    usingComponents: true,
  },
  /* 抖音小程序相关 */
  'mp-toutiao': {
    usingComponents: true,
  },
  /* 开启 uni 统计 */
  'uniStatistics': {
    enable: false,
  },
  /* vue版本 */
  'vueVersion': '3',
});
