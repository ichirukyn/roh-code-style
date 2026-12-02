import perfectionist from 'eslint-plugin-perfectionist'

export const PerfectionsSortImports
  = {
    type: 'line-length',
    order: 'asc',
    groups: [
      'builtin', // fs, path
      ['react-group', 'next-group'],
      'roh-group',
      'external', // iconify
      ['type-parent', 'type-sibling', 'type-index'], // import type
      'internal', // @/components
      'side-effect', // import 'any.js'
      ['parent', 'sibling', 'index'], // `../` , `./`
      ['value-side-effect-style', 'style'], // import 'style.css'
    ],
    newlinesBetween: 1,
    internalPattern: ['^@/.+'],
    customGroups: [
      { groupName: 'react-group', elementNamePattern: ['^react$', '^react-.+'] },
      { groupName: 'next-group', elementNamePattern: ['^next$', '^next\/.+'] },
      { groupName: 'roh-group', elementNamePattern: ['^roh$', '^@roh/.+'] },
    ],
  }

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    name: 'roh-perfectionist',
    plugins: {
      perfectionist: perfectionist,
    },
    rules: {
      'perfectionist/sort-imports': [
        'warn',
        PerfectionsSortImports,
      ],

      'perfectionist/sort-modules': [
        'warn',
        {
          type: 'unsorted',
          newlinesBetween: 1,
          groups: [
            ['type', 'interface', 'enum'],
            ['export-type', 'export-interface', 'export-enum'],
            ['declare-function', 'arrow-function', 'function'],
            ['export-arrow-function', 'export-function', 'export-default-function'],
          ],
        },
      ],
      'perfectionist/sort-object-types': [
        'warn',
        {
          type: 'line-length',
          order: 'asc',
          customGroups: [{ groupName: 'callbacks', elementNamePattern: '^on[A-Z].*' }],
          groups: ['required-property', 'optional-property', 'callbacks'],
        },
      ],
      'perfectionist/sort-interfaces': [
        'warn',
        {
          type: 'line-length',
          order: 'asc',
          customGroups: [{ groupName: 'callbacks', elementNamePattern: '^on[A-Z].*' }],
          groups: ['required-property', 'optional-property', 'callbacks'],
        },
      ],
      'perfectionist/sort-jsx-props': [
        'warn',
        {
          type: 'line-length',
          order: 'asc',
          customGroups: [
            { groupName: 'reserved', elementNamePattern: '^(key|ref)$' },
            { groupName: 'callbacks', elementNamePattern: '^on[A-Z].*' },
          ],
          groups: ['reserved', 'unknown', 'shorthand-prop', 'multiline-prop', 'callbacks'],
        },
      ],
    },
  },
]
