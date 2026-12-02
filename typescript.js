import globals from 'globals'
import tsEslint from 'typescript-eslint'
import { filesTs } from './shared/const.js'

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...tsEslint.config({
    name: 'roh-typescript',
    files: [filesTs],
    extends: [tsEslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 2025,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],

      // off
      '@typescript-eslint/triple-slash-reference': 'off',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',

      // warn
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',

      // func
      'func-style': ['error', 'expression', { allowArrowFunctions: true }],

      // aliases
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['../../*'], message: 'example: @/widget/module' },
          ],
        },
      ],
    },
  }),
]
