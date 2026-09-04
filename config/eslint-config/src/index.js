import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import eslintPluginImport from 'eslint-plugin-import';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

const prettierOptions = {
  semi: true,
  singleQuote: true,
  printWidth: 100,
  tabWidth: 2,
  trailingComma: 'es5',
  endOfLine: 'lf',
};

const sharedIgnores = {
  ignores: [
    '**/dist/**',
    '**/node_modules/**',
    '**/.turbo/**',
    '**/coverage/**',
    '**/doc_build/**',
    '**/.rush/**',
    'docs/.vitepress/cache/**',
    'docs/.vitepress/dist/**',
    '**/*.tsbuildinfo',
  ],
};

const styleRules = {
  indent: ['error', 2, { SwitchCase: 1 }],
  semi: ['error', 'always'],
  quotes: ['error', 'single', { avoidEscape: true }],
  'prettier/prettier': ['warn', prettierOptions],
  'vue/multi-word-component-names': 'off',
  'vue/max-attributes-per-line': 'off',
  'vue/singleline-html-element-content-newline': 'off',
  'vue/html-self-closing': 'off',
  'vue/require-default-prop': 'off',
  '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
  'import/order': [
    'warn',
    {
      groups: ['builtin', 'external', ['internal', 'parent', 'sibling', 'index'], 'unknown'],
      alphabetize: { order: 'asc', caseInsensitive: true },
      'newlines-between': 'always',
    },
  ],
};

export function defineFlatConfig(config = {}) {
  const { ignore = [], rules = {}, files } = config;
  const extraIgnores = Array.isArray(ignore) ? ignore : ignore ? [ignore] : [];

  return [
    {
      ignores: [...sharedIgnores.ignores, ...extraIgnores],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    ...pluginVue.configs['flat/recommended'],
    eslintConfigPrettier,
    {
      files: files || ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
      languageOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        parser: vueParser,
        parserOptions: {
          parser: tseslint.parser,
          extraFileExtensions: ['.vue'],
          ecmaVersion: 'latest',
          sourceType: 'module',
        },
        globals: {
          ...globals.browser,
          ...globals.node,
        },
      },
      plugins: {
        import: eslintPluginImport,
        prettier: eslintPluginPrettier,
      },
      rules: {
        ...styleRules,
        ...rules,
      },
    },
  ];
}

const config = defineFlatConfig();

export default config;
