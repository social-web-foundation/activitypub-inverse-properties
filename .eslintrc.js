import globals from 'globals'

const config = {
  files: ['**/*.{js,mjs,cjs}'],
  extends: ['standard'],
  globals: globals.browser
}

export default config
