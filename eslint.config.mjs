import uniHelper from '@uni-helper/eslint-config';
import eslintPluginUnocss from '@unocss/eslint-plugin';

export default uniHelper({
  unocss: true,
  vue: true,
  markdown: false,
  ignores: [
    'node_modules',
    '**/uni_modules/',
    'dist',
    'unpackage',
    'auto-import.d.ts',
    'components.d.ts',
    'uni-pages.d.ts',
  ],
  plugins: {
    unocss: eslintPluginUnocss,
  },
  rules: {
    // 代码格式化规则
    'style/semi': ['error', 'always'],
    'style/no-multiple-empty-lines': ['error', { max: 2 }],
    'antfu/if-newline': 'off',

    // 代码校验规则
    'no-useless-return': 'off',
    'no-console': 'off',
    'no-unused-vars': 'off',
    'unused-imports/no-unused-vars': 'off',
    'eslint-comments/no-unlimited-disable': 'off',
    'jsdoc/check-param-names': 'off',
    'jsdoc/require-returns-description': 'off',
    'ts/no-empty-object-type': 'off',
    'no-extend-native': 'off',

    // vue相关规则
    'vue/singleline-html-element-content-newline': [
      'error',
      {
        externalIgnores: ['text'],
      },
    ],
    'vue/no-unused-refs': 'off',
    'vue/valid-v-slot': 'off',
    'vue/block-order': ['error', {
      // vue SFC 调换顺序改这里
      order: [['script', 'template'], 'style'],
    }],
  },
  formatters: {
    css: true,
    html: true,
    js: true,
    ts: true,
    json: true,
    vue: true,
    mjs: true,
    // 代码格式化规则
    options: {
      semi: true,
      singleQuote: true,
      printWidth: 100,
      trailingComma: 'none',
    },
  },
});
