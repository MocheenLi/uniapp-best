import type { Preset } from 'unocss';

// uni-app 专属适配预设
import { presetUni } from '@uni-helper/unocss-preset-uni';
import { presetLegacyCompat } from '@unocss/preset-legacy-compat';

import {
  defineConfig,
  presetIcons,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss';

export default defineConfig({
  warn: false,
  // 预设项
  presets: [
    // uni-app 专属适配预设
    presetUni({
      attributify: false,
      remRpx: true,
    }),

    // 图标预设
    presetIcons({}),

    // 兼容预设
    presetLegacyCompat({
      commaStyleColorFunction: true,
      legacyColorSpace: true,
    }) as Preset,
  ],

  // 增强语法支持
  transformers: [
    transformerDirectives(), // 支持 @apply
    transformerVariantGroup(), // 支持 hover:(bg-red text-white)
  ],

  // 自定义快捷类名
  shortcuts: {
    'wh-full': 'w-full h-full',
    'flex-center': 'flex justify-center items-center',
    'flex-between': 'flex justify-between items-center',
    'page': 'bg-[#f7f8fa] min-h-screen p-4',
  },

  // 主题样式变量
  theme: {
    colors: {
      primary: 'var(--color-primary)',
      success: 'var(--color-success)',
      warning: 'var(--color-warning)',
      error: 'var(--color-error)',
    },
    fontSize: {
      xs: 'var(--font-size-xs)',
      sm: 'var(--font-size-sm)',
      base: 'var(--font-size-base)',
      md: 'var(--font-size-md)',
      lg: 'var(--font-size-lg)',
      xl: 'var(--font-size-xl)',
    },
    spacing: {
      xs: 'var(--spacing-xs)',
      sm: 'var(--spacing-sm)',
      md: 'var(--spacing-md)',
      lg: 'var(--spacing-lg)',
    },
  },
});
