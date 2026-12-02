// ignores
export const ignores = [{
  name: 'roh-ignore',
  ignores: ['dist', 'dist_static', '.idea', 'public'],
}]

// files
export const filesJs = 'src/**/*.{js,jsx}'
export const filesTs = 'src/**/*.{ts,tsx}'

export const files = [{
  name: 'roh-files',
  files: [filesJs, filesTs],
}]

// export
export const default_ = [...ignores, ...files]
