// @ts-check

import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import nextPlugin from '@next/eslint-plugin-next';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';

/** @type {import('eslint').Linter.Config[]} */
const config = [
  js.configs.recommended,
  ...tsPlugin.configs['flat/recommended'].map((entry) => ({
    ...entry,
    files: ['**/*.ts', '**/*.tsx'],
  })),
  {
    plugins: {
      '@next/next': nextPlugin,
      'react-hooks': reactHooksPlugin,
      prettier: prettierPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
      ...reactHooksPlugin.configs.recommended.rules,
      'no-console': 'error',
      'prettier/prettier': 'warn',
      'react-hooks/exhaustive-deps': 'off',
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      // Every command shares the (args) signature, used or not
      '@typescript-eslint/no-unused-vars': ['error', { args: 'none' }],
      // The ASCII drawings contain special spaces
      'no-irregular-whitespace': ['error', { skipTemplates: true }],
      // Off until the existing files are formatted with Prettier once
      'prettier/prettier': 'off',
    },
  },
  {
    files: ['*.config.js'],
    languageOptions: { sourceType: 'commonjs' },
  },
  prettierConfig,
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'out/**',
      'public/**',
      'next-env.d.ts',
    ],
  },
];

export default config;
