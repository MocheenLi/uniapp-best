/// <reference types="vite/client" />

// 定义环境变量类型
interface ImportMetaEnv {
  // 应用名称
  readonly VITE_APP_NAME: string
  // 应用标题
  readonly VITE_APP_TITLE: string
  // 后端接口访问地址
  readonly VITE_APP_BASE_URL: string

  // 微信小程序 AppID
  readonly VITE_WX_APPID: string

  // 是否删除日志
  readonly VITE_DELETE_CONSOLE: 'Y' | 'N'

  // 是否打开开发者工具
  readonly VITE_OPEN_DEVTOOL: 'Y' | 'N'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
