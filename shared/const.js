export const ignores = [{
  name: 'roh-ignore',
  ignores: ['dist', 'dist_static', '.idea', 'public'],
}]

export const files = [{
  name: 'roh-files',
  files: ['./src/**/*.{js,jsx,ts,tsx}'],
}]

export const default_ = [...ignores, ...files]
