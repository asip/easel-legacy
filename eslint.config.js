import { defineConfig } from 'eslint/config'

import js from '@eslint/js'
import tsParser from '@typescript-eslint/parser'
import tseslint from 'typescript-eslint'
import vuePlugin from 'eslint-plugin-vue'
// import oxlint from 'eslint-plugin-oxlint'
import globals from 'globals'

export default defineConfig([
  {
    ignores: [
      './app/assets/builds/**/*', // Ignore built files.
    ],
  },
  {
    files: ['**/*.{js,ts}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
  ...vuePlugin.configs['flat/strongly-recommended'],
  {
    files: ['**/*.vue'],
    languageOptions: {
      sourceType: 'module',
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        parser: tsParser,
        extraFileExtensions: ['.vue'],
      },
    },
    rules: {
      'no-useless-assignment': 0,
      'vue/no-v-html': 0,
      'vue/multi-word-component-names': 0,
    },
  },
  // ...oxlint.buildFromOxlintConfigFile('./.oxlintrc.json'),
])
