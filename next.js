// external plugins
import fsd from './plugin/fsd.js'
import sonar from './plugin/sonar.js'
import stylistic from './plugin/stylistic.js'

// external const
import { default_ } from './shared/const.js'

import nextVitals from 'eslint-config-next/core-web-vitals'

/** @type {import('eslint').Linter.Config[]} */
const next = [
  ...nextVitals,
  {
    name: 'roh-next',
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
  },
]

export default {
  next: [...default_, ...next, ...fsd, ...sonar, ...stylistic],
  next_flat: [...default_, ...next],
}
