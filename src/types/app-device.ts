// src/types/device.ts

export interface SystemInfo {
  windowWidth: number
  windowHeight: number
  screenWidth: number
  screenHeight: number
  statusBarHeight?: number
  safeArea?: {
    top: number
    left: number
    right: number
    bottom: number
  }
  osName?: string
  osVersion?: string
  deviceType?: 'mobile' | 'tablet' | 'pc' | 'tv'
  platform: string
  model?: string
  pixelRatio?: number
}

export interface MenuButtonInfo {
  top: number
  left: number
  right: number
  bottom: number
  width: number
  height: number
}

export interface DeviceInfo {
  model?: string
  deviceType?: 'mobile' | 'tablet' | 'pc' | 'tv'
  os: string
  osVersion?: string
  platform: string
  isIOS: boolean
  isAndroid: boolean
  isMpWeixin: boolean
  isH5: boolean
  isApp: boolean
  isFullScreen: boolean
}

export interface NavBarInfo {
  statusBarHeight: number
  menuHeight: number
  menuTop: number
  navBarHeight: number
  totalTopHeight: number
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $window: SystemInfo
    $menuButton: MenuButtonInfo | null
    $device: DeviceInfo
    $navBar: NavBarInfo
  }
}


