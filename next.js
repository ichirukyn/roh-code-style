import { default as typescript } from './typescript.js'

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
]

export default {
  next: [...default_, ...typescript, ...next, ...fsd, ...sonar, ...stylistic],
  next_flat: [...default_, ...typescript, ...next],
}
