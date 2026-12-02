import stylistic from '@stylistic/eslint-plugin'

const stylisticConfig = stylistic.configs.customize({
  tabWidth: 2,
  printWidth: 150,
  bracketSameLine: false,
  jsxSingleQuote: false,
  jsxBracketSameLine: false,
})

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    name: 'roh-stylistic',
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      ...stylisticConfig.rules,

      // off
      '@stylistic/quote-props': 'off',
      '@stylistic/jsx-one-expression-per-line': 'off',

      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: 'return' },

        { blankLine: 'always', prev: ['const', 'let'], next: ['if', 'try', 'switch', 'for', 'while'] },
        { blankLine: 'always', prev: ['if', 'try', 'switch', 'for', 'while'], next: '*' },

        { blankLine: 'always', prev: '*', next: 'multiline-const' },
        { blankLine: 'always', prev: 'multiline-const', next: '*' },
      ],
    },
  },
]
