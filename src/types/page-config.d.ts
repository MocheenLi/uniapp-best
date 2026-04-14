
// 页面配置参数
interface PageConfig {
  // 页面标题
  pageTitle: string
  // 是否显示返回按钮
  showBack: boolean
  // 是否显示 底部 TabBar
  showTabBar: boolean
  // 返回成功前回调（通过页面实例进行传递）
  onBackBefore?: () => void
  // 返回成功后的回调（通过页面实例进行传递）
  onBackAfter?: () => void
}

