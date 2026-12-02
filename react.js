import { default as typescript } from './typescript.js'

// external plugins
import fsd from './plugin/fsd.js'
import sonar from './plugin/sonar.js'
import stylistic from './plugin/stylistic.js'
import checkFile from './plugin/check-file.js'

// external const
import { default_ } from './shared/const.js'

import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

/** @type {import('eslint').Linter.Config[]} */
const react = [
  {
    name: 'roh-react',
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs['recommended-latest'].rules,
      ...reactRefresh.configs.recommended.rules,

      // Hooks
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'BlockStatement > VariableDeclaration:has(CallExpression[callee.name=/^use[A-Z]/][arguments.length>0]) ~ VariableDeclaration:has(CallExpression[callee.name=/^(useNavigate|useLocation|useParams|useTranslation|useQueryClient)$/])',
          message: 'top level',
        },
      ],
    },
  },
]

export default {
  react: [...default_, ...typescript, ...react, ...fsd, ...sonar, ...checkFile, ...stylistic],
  react_flat: [...default_, ...typescript, ...react],
}
