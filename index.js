import { default as typescript } from './typescript.js'

// plugins
import fsd from './plugin/fsd.js'
import sonar from './plugin/sonar.js'
import stylistic from './plugin/stylistic.js'
import checkFile from './plugin/check-file.js'
import perfectionist from './plugin/perfectionist.js'

// const
import { default_, files, ignores } from './shared/const.js'

export default {
  typescript: [...default_, ...typescript, ...fsd, ...sonar, ...checkFile, ...stylistic],
  typescript_flat: [...default_, ...typescript],
  plugins: {
    all: [...fsd, ...sonar, ...checkFile, ...stylistic, ...perfectionist],
    fsd,
    sonar,
    checkFile,
    stylistic,
    perfectionist,
  },
  default: {
    all: default_,
    ignores,
    files,
  },
}
