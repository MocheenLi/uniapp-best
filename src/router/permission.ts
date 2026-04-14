import config from '@/config';

export function setupRouterGuard() {
  const methods = ['navigateTo', 'redirectTo', 'reLaunch', 'switchTab'];

  methods.forEach((method) => {
    uni.addInterceptor(method, {
      async invoke(to) {
        const { url } = to;
        if (!url) return true;

        // 路径处理（去掉参数）
        const fullPath = `/${url.split('?')[0]}`;

        // 获取页面 meta（支持 definePage）
        const meta = await getPageMeta(fullPath);
        if (!meta) return true;

        // ==========================================
        // 页面自定义拦截器（优先级最高）
        // ==========================================
        if (typeof meta.interceptor === 'function') {
          const result = await meta.interceptor();
          // 如果返回 false，直接中断跳转
          if (result === false) return false;
        }

        // ==========================================
        // 白名单放行
        // ==========================================
        const isWhite = config.whiteList.some(item => fullPath.includes(item));
        if (isWhite) return true;

        // ==========================================
        // 登录校验
        // ==========================================
        const needAuth = meta.requireAuth ?? true;
        if (!needAuth) return true;

        const token = uni.getStorageSync('token');
        if (!token) {
          uni.redirectTo({ url: '/pages/login/login' });
          return false;
        }

        return true;
      },
    });
  });
}

/**
 * 稳定获取页面 meta（支持所有端、所有跳转时机）
 */
function getPageMeta(fullPath: string) {
  try {
    // 所有页面
    const pages = getCurrentPages();
    if (!pages.length) return {};

    // 查找路径匹配的页面
    const page = pages.find((p: any) => {
      const pagePath = `/${p.route}`;
      return pagePath === fullPath;
    });

    return (page as any)?.$page?.meta || {};
  }
  catch (e) {
    return {};
  }
}
