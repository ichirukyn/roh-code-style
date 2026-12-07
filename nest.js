import { default as typescript } from './typescript.js'

// external plugins
import sonar from './plugin/sonar.js'
import stylistic from './plugin/stylistic.js'
import checkFile from './plugin/check-file.js'

// external const
import { default_ } from './shared/const.js'

/** @type {import('eslint').Linter.Config[]} */
const nest = [
  {
    name: 'roh-react',
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['../../*'], message: 'example: @/modules/any/any.service' },
          ],
        },
      ],
    },
  },
]

export default {
  nest: [...default_, ...typescript, ...nest, ...sonar, ...checkFile, ...stylistic],
  nest_flat: [...default_, ...typescript, ...nest],
}
