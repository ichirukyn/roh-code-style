/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    name: 'roh-fsd',
    rules: {
      // aliases
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/app/*/*', '@/features/*/*', '@/entities/*/*', '@/shared/*/*', '@/widgets/*/*', '@/processes/*/*', '@/pages/*/*'],
              message: 'example: @/widget/module',
            },
            {
              group: ['../../*'],
              message: 'example: @/widget/module',
            },
            {
              regex: '^\\./(?!.*\\.(style|module)\\.css$).*\\.css$',
              message: 'example: ./kebab-case.module.css or ./kebab-case.style.css',
            },
          ],
        },
      ],
    },
  },
]
